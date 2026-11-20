import "server-only";

// Stored format: pbkdf2-sha256$<iterations>$<salt base64url>$<hash base64url>
// 100 000 is the highest PBKDF2 iteration count Cloudflare Workers allow.
export const PBKDF2_ITERATIONS = 100_000;

const enc = new TextEncoder();

const fromB64url = (s: string) => {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=");
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
};

async function pbkdf2(password: string, salt: Uint8Array, iterations: number, bytes: number) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: salt as BufferSource, iterations },
    key,
    bytes * 8,
  );
  return new Uint8Array(bits);
}

/** Compares in time that depends only on the length, not on where the bytes differ. */
export function constantTimeEqual(a: Uint8Array, b: Uint8Array) {
  let diff = a.length ^ b.length;
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  return diff === 0;
}

// Used when the secret is missing or malformed, so a failed sign-in still costs
// one full PBKDF2 run and takes as long as a real check.
const DUMMY = { iterations: PBKDF2_ITERATIONS, salt: new Uint8Array(16), hash: new Uint8Array(32) };

function parse(stored: string | undefined) {
  const parts = (stored ?? "").trim().split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2-sha256") return null;
  const iterations = Number(parts[1]);
  if (!Number.isInteger(iterations) || iterations < 10_000 || iterations > PBKDF2_ITERATIONS) return null;
  try {
    const salt = fromB64url(parts[2]);
    const hash = fromB64url(parts[3]);
    if (salt.length < 16 || hash.length < 32) return null;
    return { iterations, salt, hash };
  } catch {
    return null;
  }
}

export async function verifyPassword(password: string, stored: string | undefined) {
  const parsed = parse(stored);
  const { iterations, salt, hash } = parsed ?? DUMMY;
  const derived = await pbkdf2(password, salt, iterations, hash.length);
  return parsed !== null && constantTimeEqual(derived, hash);
}

export async function sha256(value: string) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(value)));
}

export const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
