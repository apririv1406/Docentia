const V='docentia-v20',SHELL=['./','index.html','manifest.webmanifest','icons/icon.svg','suite.js?v=11'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 // No guardar respuestas privadas de autenticación ni datos de docentes en Cache Storage.
 if(u.origin===location.origin&&u.pathname.startsWith('/api/'))return;
 if(u.origin===location.origin){
  // Primero red (para recibir actualizaciones) y, si no hay conexión, la copia guardada
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))));
 }else if(/fonts\.(googleapis|gstatic)\.com/.test(u.host)){
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n}).catch(()=>r)));
 }
});
