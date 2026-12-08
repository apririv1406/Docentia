const PROJECT_ID = "docentia-3c6f5";
const JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
let jwksCache = null;
let jwksCacheUntil = 0;

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
  });
}
export function corsSafe(request) {
  const origin = request.headers.get("Origin");
  return !origin || origin === new URL(request.url).origin;
}
export async function readJson(request, maxBytes = 12000) {
  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > maxBytes) throw new Error("REQUEST_TOO_LARGE");
  try { return JSON.parse(raw); } catch { throw new Error("INVALID_JSON"); }
}
function decodeBase64Url(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  return Uint8Array.from(atob(padded), char => char.charCodeAt(0));
}
function decodeJsonSegment(value) {
  return JSON.parse(new TextDecoder().decode(decodeBase64Url(value)));
}
async function getPublicKey(kid) {
  const now = Date.now();
  if (!jwksCache || now >= jwksCacheUntil) {
    const response = await fetch(JWKS_URL, { cf: { cacheTtl: 3600, cacheEverything: true } });
    if (!response.ok) throw new Error("FIREBASE_PUBLIC_KEYS_UNAVAILABLE");
    const body = await response.json();
    if (!Array.isArray(body.keys)) throw new Error("FIREBASE_PUBLIC_KEYS_INVALID");
    jwksCache = body.keys;
    const cacheControl = response.headers.get("cache-control") || "";
    const maxAgeMatch = cacheControl.match(/max-age=(\\d+)/i);
    const maxAge = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
    jwksCacheUntil = now + Math.max(60, Math.min(maxAge, 21600)) * 1000;
  }
  const jwk = jwksCache.find(key => key.kid === kid && key.kty === "RSA" && key.alg === "RS256");
  if (!jwk) {
    jwksCacheUntil = 0;
    throw new Error("FIREBASE_SIGNING_KEY_NOT_FOUND");
  }
  return crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
}
async function verifyFirebaseToken(token) {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  let header, claims;
  try {
    header = decodeJsonSegment(parts[0]);
    claims = decodeJsonSegment(parts[1]);
  } catch { return null; }
  if (header.alg !== "RS256" || typeof header.kid !== "string") return null;
  const now = Math.floor(Date.now() / 1000);
  if (claims.aud !== PROJECT_ID ||
      claims.iss !== "https://securetoken.google.com/" + PROJECT_ID ||
      typeof claims.sub !== "string" || !claims.sub || claims.sub.length > 128 ||
      typeof claims.exp !== "number" || claims.exp <= now ||
      typeof claims.iat !== "number" || claims.iat > now + 60 ||
      typeof claims.auth_time !== "number" || claims.auth_time > now + 60 ||
      typeof claims.email !== "string" || !claims.email ||
      claims.email_verified !== true) return null;
  let key;
  try { key = await getPublicKey(header.kid); }
  catch (error) {
    if (error.message !== "FIREBASE_SIGNING_KEY_NOT_FOUND") throw error;
    try { key = await getPublicKey(header.kid); } catch { return null; }
  }
  let valid = false;
  try {
    valid = await crypto.subtle.verify(
      { name: "RSASSA-PKCS1-v1_5" }, key, decodeBase64Url(parts[2]),
      new TextEncoder().encode(parts[0] + "." + parts[1])
    );
  } catch { return null; }
  return valid ? claims : null;
}
export async function currentUser(request, env) {
  const authorization = request.headers.get("Authorization") || "";
  const match = authorization.match(/^Bearer\s+(.+)$/i);
  if (!match || !env.DOCENTIA_DB) return null;
  const claims = await verifyFirebaseToken(match[1]);
  if (!claims) return null;
  const id = claims.sub;
  const email = claims.email.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  let row = await env.DOCENTIA_DB.prepare(
    "SELECT id, email FROM users WHERE id = ? LIMIT 1"
  ).bind(id).first();
  if (row) {
    if (row.email.toLowerCase() !== email) {
      const updatedAt = new Date().toISOString();
      try {
        await env.DOCENTIA_DB.prepare(
          "UPDATE users SET email = ?, email_verified_at = ?, updated_at = ? WHERE id = ?"
        ).bind(email, updatedAt, updatedAt, id).run();
      } catch { return null; }
      row.email = email;
    }
    return row;
  }
  const now = new Date().toISOString();
  try {
    await env.DOCENTIA_DB.batch([
      env.DOCENTIA_DB.prepare(
        "INSERT INTO users (id, email, password_hash, password_salt, email_verified_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).bind(id, email, "firebase-managed", "firebase-managed", now, now, now),
      env.DOCENTIA_DB.prepare(
        "INSERT INTO user_data (user_id, data_json, revision) VALUES (?, ?, 1)"
      ).bind(id, JSON.stringify({ groups: [] }))
    ]);
  } catch (error) {
    const existing = await env.DOCENTIA_DB.prepare(
      "SELECT id, email FROM users WHERE id = ? LIMIT 1"
    ).bind(id).first();
    if (existing) return existing;
    console.warn("DOCENTIA: no se pudo crear el registro de Firebase en D1", error?.message || error);
    return null;
  }
  return { id, email };
}
