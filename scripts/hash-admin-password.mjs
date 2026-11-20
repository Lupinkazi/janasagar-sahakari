// Prints a PBKDF2 hash of the admin password for the ADMIN_PASSWORD_HASH secret.
// The password itself is never stored anywhere; only this hash is.
// Usage: npm run admin:hash   (you'll be asked for the password; typing is hidden)
import { webcrypto as crypto } from "node:crypto";
import readline from "node:readline";

const ITERATIONS = 100_000; // must match lib/server/password.ts (Workers' maximum)
const MIN_LENGTH = 12;

function askHidden(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => {
      if (s.startsWith(question)) process.stdout.write(question);
    };
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write("\n");
      resolve(answer);
    });
  });
}

const b64url = (bytes) => Buffer.from(bytes).toString("base64url");

const password = await askHidden("Admin password: ");
if (password.length < MIN_LENGTH) {
  console.error(`Use at least ${MIN_LENGTH} characters.`);
  process.exit(1);
}
const again = await askHidden("Repeat password: ");
if (again !== password) {
  console.error("The passwords don't match.");
  process.exit(1);
}

const salt = crypto.getRandomValues(new Uint8Array(16));
const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS }, key, 256);

console.log(`\npbkdf2-sha256$${ITERATIONS}$${b64url(salt)}$${b64url(new Uint8Array(bits))}`);
