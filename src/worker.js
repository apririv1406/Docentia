import { onRequest as auth } from "../functions/api/auth.js";
import { onRequest as data } from "../functions/api/data.js";

const routes = new Map([
  ["/api/auth", auth],
  ["/api/data", data]
]);

const headerEnhancements = `
<style>
.top>div{gap:10px!important}
.top .header-account{min-height:38px;padding:7px 15px;border-radius:999px;background:var(--g);border-color:var(--g);color:#fff;font-size:14px;font-weight:600}
.top .header-help{min-height:34px;padding:5px 7px;border:0;background:transparent;color:var(--mu);font-size:13px;font-weight:500}
.top .header-help:hover{color:var(--tx);text-decoration:underline}
.top .header-theme{width:40px;height:40px;min-height:40px;padding:0;display:grid;place-items:center;border-radius:50%;background:var(--sf);border:1px solid var(--bd);color:var(--tx)}
.top .header-theme svg{width:19px;height:19px;display:block}
.account-backdrop{z-index:10001}
@media(max-width:480px){.top>div{gap:5px!important}.top .header-account{padding:6px 11px;font-size:13px}.top .header-help{font-size:12px;padding:5px}}
</style>
`;

const headerScript = `
<script>
(function(){
  const actions=document.querySelector('.top>div');
  if(!actions)return;
  actions.innerHTML='<button class="header-account" data-account="open">Iniciar sesión</button><button class="header-help" data-a="tutorial" title="Abrir guía de uso">Ayuda</button><button class="header-theme" data-a="theme" type="button" aria-label="Cambiar al tema oscuro" title="Cambiar al tema oscuro"></button>';
  const themeButton=actions.querySelector('.header-theme');
  function paintThemeButton(){
    const dark=document.documentElement.dataset.theme==='dark';
    themeButton.innerHTML=dark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/></svg>';
    const label=dark?'Cambiar al tema claro':'Cambiar al tema oscuro';
    themeButton.setAttribute('aria-label',label);
    themeButton.title=label;
  }
  function paintAccountButton(){
    const logged=typeof CLOUD!=='undefined'&&!!CLOUD.user;
    const button=actions.querySelector('.header-account');
    if(button)button.textContent=logged?'Mi cuenta':'Iniciar sesión';
    document.querySelectorAll('[data-account="login"],[data-account="register"]').forEach(item=>item.style.display=logged?'none':'');
    const logout=document.querySelector('[data-account="logout"]');
    if(logout)logout.style.display=logged?'':'none';
  }
  paintThemeButton();
  const accountStatus=document.getElementById('account-status');
  if(accountStatus&&'MutationObserver' in window)new MutationObserver(paintAccountButton).observe(accountStatus,{childList:true,characterData:true,subtree:true});
  document.addEventListener('click',function(event){
    if(event.target.closest('[data-a="theme"]')){paintThemeButton()}
  });
  (async function(){
    try{if(typeof restoreCloudSession==='function')await restoreCloudSession()}catch(error){console.warn('DOCENTIA: sesión no disponible',error)}
    paintAccountButton();
    if(!(typeof CLOUD!=='undefined'&&CLOUD.user)&&typeof openAccount==='function')openAccount();
  })();
  document.addEventListener('click',function(event){
    if(event.target.closest('[data-account="login"],[data-account="register"],[data-account="logout"]')){
      setTimeout(paintAccountButton,0);
    }
  });
})();
</script>
`;

function errorResponse() {
  return new Response(JSON.stringify({ error: "INTERNAL_ERROR" }), {
    status: 500,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      const handler = routes.get(url.pathname);
      if (!handler) {
        return new Response(JSON.stringify({ error: "NOT_FOUND" }), {
          status: 404,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "no-store"
          }
        });
      }

      try {
        return await handler({
          request,
          env,
          params: {},
          data: {},
          waitUntil: promise => ctx.waitUntil(promise),
          next: () => env.ASSETS.fetch(request)
        });
      } catch (error) {
        console.error("DOCENTIA API error:", error);
        return errorResponse();
      }
    }

    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return response;

    return new HTMLRewriter()
      .on("body", {
        element(element) {
          element.prepend('<script>try{if(localStorage.getItem("docentia-onboarding-v1")===null)localStorage.setItem("docentia-onboarding-v1","done")}catch(e){}</script>', { html: true });
          element.append(headerEnhancements + headerScript, { html: true });
        }
      })
      .transform(response);
  }
};
