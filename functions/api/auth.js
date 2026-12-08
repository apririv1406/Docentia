import { json, corsSafe, passwordHash, randomToken, createSession, sessionCookie, readJson } from "../_lib/auth.js";

export async function onRequest({ request, env }) {
  if (!env.DOCENTIA_DB) return json({ error: "DATABASE_NOT_CONFIGURED" }, 503);
  if (!corsSafe(request)) return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);

  if (request.method === "GET") {
    const { currentUser } = await import("../_lib/auth.js");
    const user = await currentUser(request, env);
    return user ? json({ authenticated: true, user: { id: user.id, email: user.email } }) : json({ authenticated: false }, 401);
  }
  if (request.method !== "POST") return json({ error: "METHOD_NOT_ALLOWED" }, 405, { Allow: "GET, POST" });

  let body;
  try { body = await readJson(request); }
  catch (error) {
    return json({ error: error.message === "REQUEST_TOO_LARGE" ? "REQUEST_TOO_LARGE" : "INVALID_JSON" }, 400);
  }

  const action = body?.action;
  if (action === "register") {
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return json({ error: "INVALID_EMAIL" }, 400);
    if (password.length < 10 || password.length > 128)
      return json({ error: "PASSWORD_LENGTH" }, 400);

    const salt = randomToken(16);
    const hash = await passwordHash(password, salt);
    const id = crypto.randomUUID();
    try {
      await env.DOCENTIA_DB.batch([
        env.DOCENTIA_DB.prepare("INSERT INTO users (id, email, password_hash, password_salt) VALUES (?, ?, ?, ?)")
          .bind(id, email, hash, salt),
        env.DOCENTIA_DB.prepare("INSERT INTO user_data (user_id, data_json, revision) VALUES (?, ?, 1)")
          .bind(id, JSON.stringify({ groups: [] }))
      ]);
    } catch (error) {
      if (String(error).toLowerCase().includes("unique")) return json({ error: "EMAIL_ALREADY_REGISTERED" }, 409);
      throw error;
    }
    const token = await createSession(id, env);
    return json({ authenticated: true, user: { id, email }, message: "ACCOUNT_CREATED" }, 201,
      { "set-cookie": sessionCookie(token) });
  }

  if (action === "login") {
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!email || !password || email.length > 254 || password.length > 128)
      return json({ error: "INVALID_CREDENTIALS" }, 400);
    const row = await env.DOCENTIA_DB.prepare(
      "SELECT id, email, password_hash, password_salt FROM users WHERE email = ? LIMIT 1"
    ).bind(email).first();
    if (!row) return json({ error: "INVALID_CREDENTIALS" }, 401);
    const candidate = await passwordHash(password, row.password_salt);
    if (candidate !== row.password_hash) return json({ error: "INVALID_CREDENTIALS" }, 401);
    const token = await createSession(row.id, env);
    return json({ authenticated: true, user: { id: row.id, email: row.email } }, 200,
      { "set-cookie": sessionCookie(token) });
  }

  if (action === "logout") {
    const { currentUser, cookieValue, sha256 } = await import("../_lib/auth.js");
    const user = await currentUser(request, env);
    const token = cookieValue(request);
    if (user && token) {
      await env.DOCENTIA_DB.prepare("DELETE FROM sessions WHERE token_hash = ?")
        .bind(await sha256(token)).run();
    }
    return json({ authenticated: false }, 200, { "set-cookie": sessionCookie("", 0) });
  }

  return json({ error: "UNKNOWN_ACTION" }, 400);
}
