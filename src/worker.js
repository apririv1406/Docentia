import { onRequest as auth } from "../functions/api/auth.js";
import { onRequest as data } from "../functions/api/data.js";

const routes = new Map([
  ["/api/auth", auth],
  ["/api/data", data]
]);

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

    return env.ASSETS.fetch(request);
  }
};
