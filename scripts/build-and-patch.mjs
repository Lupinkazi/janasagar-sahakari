#!/usr/bin/env node
// Canonical production build entry point: OpenNext Cloudflare build + the
// ResponseCache/Batcher runtime repair (upstream #1550 / PR #1554).
//
// This is the single build path used by BOTH `npm run deploy` and the Cloudflare
// dashboard "Build command". It runs the OpenNext build, then applies and verifies
// the fail-closed patch, so an unpatched Worker artifact can never be produced no
// matter how the build is triggered (the patch cannot be bypassed by invoking the
// raw `opennextjs-cloudflare build` CLI).
//
// Usage: node scripts/build-and-patch.mjs
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

console.log("== OpenNext Cloudflare build ==");
const build = spawnSync("npx --no-install opennextjs-cloudflare build", {
  stdio: "inherit",
  cwd: root,
  shell: true,
});
if ((build.status ?? 1) !== 0) {
  console.error("OpenNext build failed.");
  process.exit(build.status ?? 1);
}

console.log("== ResponseCache Batcher repair (#1554) ==");
const patch = spawnSync(
  process.execPath,
  [join(root, "scripts", "patch-response-cache-batcher.mjs"), ".open-next"],
  { stdio: "inherit", cwd: root },
);
if ((patch.status ?? 1) !== 0) {
  console.error("ResponseCache Batcher patch failed; refusing to produce an unpatched artifact.");
  process.exit(patch.status ?? 1);
}

console.log("Build + patch complete.");
