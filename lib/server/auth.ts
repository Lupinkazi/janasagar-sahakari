import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getEnv, type D1Database } from "./env";
import { constantTimeEqual, sha256, toHex, verifyPassword } from "./password";

const SECURE = process.env.NODE_ENV === "production";
// __Host- binds the cookie to this exact host over HTTPS (Secure, Path=/, no Domain).
// Plain HTTP dev servers can't always store Secure cookies, so dev uses a plain name.
export const SESSION_COOKIE = SECURE ? "__Host-jss_admin" : "jss_admin";
const SESSION_TTL_S = 8 * 60 * 60;

// Failed attempts allowed per IP, and across all IPs, inside one window.
const WINDOW_S = 15 * 60;
const MAX_PER_IP = 5;
const MAX_GLOBAL = 50;

const now = () => Math.floor(Date.now() / 1000);

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/**
 * Fetch Metadata check: rejects requests started by another site (CSRF and
 * cross-site probing). Next.js also checks Origin against Host for Server Actions.
 */
export async function isSameOriginRequest() {
  const h = await headers();
  const site = h.get("sec-fetch-site");
  if (site && site !== "same-origin") return false;
  // Next.js lets Server Action calls without an Origin header through, so require one here.
  const origin = h.get("origin");
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

async function clientIp() {
  const h = await headers();
  return (
    h.get("cf-connecting-ip") ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "local"
  );
}

// ---------------------------------------------------------------------------
// Sign-in rate limiting (stored in D1 so it holds across Worker isolates)
// ---------------------------------------------------------------------------

async function isLockedOut(db: D1Database, keys: [string, number][]) {
  const since = now() - WINDOW_S;
  for (const [key, max] of keys) {
    const row = await db
      .prepare("SELECT failures FROM login_attempts WHERE key = ?1 AND window_start >= ?2")
      .bind(key, since)
      .first<{ failures: number }>();
    if (row && row.failures >= max) return true;
  }
  return false;
}

async function recordFailure(db: D1Database, keys: string[]) {
  const t = now();
  const since = t - WINDOW_S;
  const stmt = db.prepare(
    `INSERT INTO login_attempts (key, failures, window_start) VALUES (?1, 1, ?2)
     ON CONFLICT (key) DO UPDATE SET
       failures = CASE WHEN window_start < ?3 THEN 1 ELSE failures + 1 END,
       window_start = CASE WHEN window_start < ?3 THEN ?2 ELSE window_start END`,
  );
  await db.batch(keys.map((k) => stmt.bind(k, t, since)));
}

// ---------------------------------------------------------------------------
// Sign in / sessions
// ---------------------------------------------------------------------------

export type SignInResult = "ok" | "invalid" | "locked" | "misconfigured";

export async function signIn(email: string, password: string): Promise<SignInResult> {
  const env = await getEnv();
  const db = env.DB;
  const ipKey = `ip:${await clientIp()}`;

  if (await isLockedOut(db, [[ipKey, MAX_PER_IP], ["global", MAX_GLOBAL]])) return "locked";

  // Both checks always run, so the response time doesn't reveal which one failed.
  const [emailOk, passwordOk] = await Promise.all([
    sha256(email.trim().toLowerCase()).then(async (given) =>
      constantTimeEqual(given, await sha256((env.ADMIN_EMAIL ?? "").trim().toLowerCase())),
    ),
    verifyPassword(password, env.ADMIN_PASSWORD_HASH),
  ]);

  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD_HASH) {
    console.error("Admin sign-in: ADMIN_EMAIL or ADMIN_PASSWORD_HASH is not set");
    return "misconfigured";
  }

  if (!(emailOk && passwordOk)) {
    await recordFailure(db, [ipKey, "global"]);
    return "invalid";
  }

  await db.prepare("DELETE FROM login_attempts WHERE key = ?1").bind(ipKey).run();

  const token = randomToken();
  const t = now();
  await db.batch([
    db.prepare("DELETE FROM admin_sessions WHERE expires_at <= ?1").bind(t),
    db
      .prepare("INSERT INTO admin_sessions (token_hash, expires_at) VALUES (?1, ?2)")
      .bind(toHex(await sha256(token)), t + SESSION_TTL_S),
  ]);

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: SECURE,
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL_S,
  });
  return "ok";
}

/** The current admin session, or null. Cached for the rest of the request. */
export const getAdminSession = cache(async () => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 128) return null;
  const { DB } = await getEnv();
  const row = await DB.prepare(
    "SELECT expires_at FROM admin_sessions WHERE token_hash = ?1 AND expires_at > ?2",
  )
    .bind(toHex(await sha256(token)), now())
    .first<{ expires_at: number }>();
  return row ? { expiresAt: row.expires_at } : null;
});

/** For admin pages: sends anyone without a valid session to /login. */
export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/login");
  return session;
}

/** For admin Server Actions: same-origin request and a valid session, or it throws/redirects. */
export async function requireAdminAction() {
  if (!(await isSameOriginRequest())) throw new Error("Cross-site request rejected");
  return requireAdmin();
}

export async function signOut() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token && token.length <= 128) {
    const { DB } = await getEnv();
    await DB.prepare("DELETE FROM admin_sessions WHERE token_hash = ?1")
      .bind(toHex(await sha256(token)))
      .run();
  }
  store.delete({ name: SESSION_COOKIE, path: "/", secure: SECURE, httpOnly: true, sameSite: "strict" });
}
