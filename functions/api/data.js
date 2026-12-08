import { json, corsSafe, currentUser, readJson } from "../_lib/auth.js";

export async function onRequest({ request, env }) {
  if (!env.DOCENTIA_DB) return json({ error: "DATABASE_NOT_CONFIGURED" }, 503);
  if (!corsSafe(request)) return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);
  if (request.method !== "GET" && request.method !== "PUT")
    return json({ error: "METHOD_NOT_ALLOWED" }, 405, { Allow: "GET, PUT" });

  const user = await currentUser(request, env);
  if (!user) return json({ error: "UNAUTHENTICATED" }, 401);

  if (request.method === "GET") {
    const row = await env.DOCENTIA_DB.prepare(
      "SELECT data_json, revision, updated_at FROM user_data WHERE user_id = ?"
    ).bind(user.id).first();
    if (!row) return json({ error: "DATA_NOT_FOUND" }, 404);
    let data;
    try { data = JSON.parse(row.data_json); } catch { return json({ error: "DATA_CORRUPT" }, 500); }
    return json({ data, revision: row.revision, updatedAt: row.updated_at });
  }

  let body;
  try { body = await readJson(request, 5 * 1024 * 1024); }
  catch (error) {
    return json({ error: error.message === "REQUEST_TOO_LARGE" ? "REQUEST_TOO_LARGE" : "INVALID_JSON" }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body) ||
      !Array.isArray(body.data?.groups) || !Number.isInteger(body.revision) || body.revision < 1)
    return json({ error: "INVALID_DATA_OR_REVISION" }, 400);

  const updatedAt = new Date().toISOString();
  const result = await env.DOCENTIA_DB.prepare(
    "UPDATE user_data SET data_json = ?, revision = revision + 1, updated_at = ? WHERE user_id = ? AND revision = ?"
  ).bind(JSON.stringify(body.data), updatedAt, user.id, body.revision).run();

  if (!result.meta?.changes) {
    const current = await env.DOCENTIA_DB.prepare(
      "SELECT revision, data_json, updated_at FROM user_data WHERE user_id = ?"
    ).bind(user.id).first();
    return json({ error: "REVISION_CONFLICT", revision: current?.revision ?? null,
      data: current ? JSON.parse(current.data_json) : null, updatedAt: current?.updated_at ?? null }, 409);
  }
  return json({ saved: true, revision: body.revision + 1, updatedAt });
}
