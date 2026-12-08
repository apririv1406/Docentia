import { json, corsSafe, currentUser } from "../_lib/auth.js";
export async function onRequest({ request, env }) {
  if (!env.DOCENTIA_DB) return json({ error: "DATABASE_NOT_CONFIGURED" }, 503);
  if (!corsSafe(request)) return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);
  if (request.method !== "GET") return json({ error: "METHOD_NOT_ALLOWED" }, 405, { Allow: "GET" });
  const user = await currentUser(request, env);
  if (!user) return json({ authenticated: false, error: "UNAUTHENTICATED" }, 401);
  return json({ authenticated: true, user: { id: user.id, email: user.email } });
}
