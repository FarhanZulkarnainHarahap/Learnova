/**
 * Minimal stand-in for Learnova-Api's auth endpoints, for e2e tests only.
 * It mirrors the real response and error shapes, not its security: tokens are
 * unsigned and users are fixed. Run: node tests/support/stub-api.mjs <port>
 */
import { createServer } from "node:http";

const port = Number(process.argv[2] ?? 4199);
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const tokenFor = (id) => `${b64({ alg: "none" })}.${b64({ sub: id, exp: Math.floor(Date.now() / 1000) + 3600 })}.stub`;

const users = new Map();
const passwords = new Map();
function addUser(id, name, email, role, status, password) {
  const user = { id, name, email, role, status, avatar: null, phone: null, bio: null, createdAt: "2026-12-01T00:00:00.000Z" };
  users.set(id, user);
  passwords.set(email, { id, password });
  return user;
}
addUser("u-student", "Alya Fadhila", "siswa@example.com", "STUDENT", "ACTIVE", "rahasia-siswa-1");
addUser("u-instructor", "Sarah Wijaya", "instruktur@example.com", "INSTRUCTOR", "ACTIVE", "rahasia-instruktur-1");
addUser("u-admin", "Admin Learnova", "admin@example.com", "ADMIN", "ACTIVE", "rahasia-admin-1");
addUser("u-pending", "Bima Santoso", "menunggu@example.com", "INSTRUCTOR", "PENDING", "rahasia-menunggu-1");

/** Fixed tokens so tests can set the cookie directly (`stub-token-<id>`). */
const fixedTokens = new Map([...users.keys()].map((id) => [`stub-token-${id}`, id]));
const issued = new Map();
/** Headers of the last auth request per email, so parallel tests do not collide. */
const lastAuth = new Map();

const send = (res, status, body) => {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
};
const fail = (res, status, code, message) => send(res, status, { success: false, message, error: { code, message } });

function readJson(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
    req.on("end", () => {
      try {
        resolve(JSON.parse(raw || "{}"));
      } catch {
        resolve(null);
      }
    });
  });
}

function recordAuth(req, email) {
  if (typeof email !== "string") return;
  lastAuth.set(email.toLowerCase(), { webKey: req.headers["x-learnova-web-key"] ?? null, clientIp: req.headers["x-learnova-client-ip"] ?? null });
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/__stub/last-auth") {
    return send(res, 200, lastAuth.get((url.searchParams.get("email") ?? "").toLowerCase()) ?? null);
  }

  if (req.method === "POST" && url.pathname === "/api/auth/login") {
    const body = await readJson(req);
    recordAuth(req, body?.email);
    if (!body || typeof body.email !== "string" || typeof body.password !== "string") return fail(res, 422, "VALIDATION_ERROR", "Invalid request data");
    if (body.email === "batas@example.com") return fail(res, 429, "RATE_LIMITED", "Too many authentication requests. Try again later");
    const entry = passwords.get(body.email.toLowerCase());
    if (!entry || entry.password !== body.password) return fail(res, 401, "INVALID_CREDENTIALS", "Invalid email or password");
    const user = users.get(entry.id);
    if (user.status === "PENDING") return fail(res, 403, "REQUEST_FAILED", "Your account is waiting for admin approval");
    const token = tokenFor(user.id);
    issued.set(token, user.id);
    return send(res, 200, { user, token });
  }

  if (req.method === "POST" && url.pathname === "/api/auth/register") {
    const body = await readJson(req);
    recordAuth(req, body?.email);
    if (!body || typeof body.email !== "string") return fail(res, 422, "VALIDATION_ERROR", "Invalid request data");
    const email = body.email.toLowerCase();
    if (passwords.has(email) || email === "terdaftar@example.com") return fail(res, 409, "REQUEST_FAILED", "Email is already registered");
    const status = body.role === "INSTRUCTOR" ? "PENDING" : "ACTIVE";
    const user = addUser(`u-${users.size + 1}`, body.name, email, body.role, status, body.password);
    if (status !== "ACTIVE") return send(res, 201, { user, token: null });
    const token = tokenFor(user.id);
    issued.set(token, user.id);
    return send(res, 201, { user, token });
  }

  if (req.method === "GET" && url.pathname === "/api/auth/me") {
    const token = /^Bearer (.+)$/.exec(req.headers.authorization ?? "")?.[1];
    if (token === "stub-token-api-error") return fail(res, 500, "INTERNAL_ERROR", "Internal server error");
    const id = token && (issued.get(token) ?? fixedTokens.get(token));
    if (!id) return fail(res, 401, "INVALID_SESSION", "Invalid or expired session");
    return send(res, 200, users.get(id));
  }

  return fail(res, 404, "NOT_FOUND", "Route not found");
}).listen(port, "127.0.0.1", () => console.log(`stub api on ${port}`));
