#!/usr/bin/env node
// Minimal equivalent of opennextjs-cloudflare PR #1554 (issue #1550).
//
// Next.js's ResponseCache shares a pending render across requests through
// Batcher.batch: `let X = this.pending.get(key); if (X) return X;`. On Workers
// that pending promise belongs to the request that created it; when that request
// is cancelled/ends first, every later request for the page joins a dead promise
// and fails with "This promise was created by a request that has since ended".
//
// PR #1554 patches the bundled Next.js code at build time. This script applies
// the same transformation to the already-built `.open-next` artifact:
//   let X = this.pending.get(Y);  ->  let X = undefined;
// so each request renders the page itself (stale-while-revalidate is unchanged).
//
// Usage:
//   node scripts/patch-response-cache-batcher.mjs [artifactDir]
//     artifactDir  default ".open-next"
//
// Prints the number of replacements per file and a summary. Idempotent.

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, normalize } from "node:path";

const artifactDir = process.argv[2] ?? ".open-next";

// Matches the pending-join in both minified and unminified forms:
//   let n10=this.pending.get(r10);if(n10)return n10;
//   const pending = this.pending.get(cacheKey); if (pending) return pending;
const JOIN_RE = /\b(let|const|var)\s+(\w+)\s*=\s*this\.pending\.get\([^)]*\)(\s*;\s*if\s*\(\s*\2\s*\)\s*return\s*\2)/g;

function walk(dir, out) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const name of entries) {
    const p = join(dir, name);
    let st;
    try {
      st = statSync(p);
    } catch {
      continue;
    }
    if (st.isDirectory()) walk(p, out);
    else if (st.isFile() && /\.(mjs|js|cjs)$/.test(name) && !name.endsWith(".map")) out.push(p);
  }
}

const files = [];
walk(normalize(artifactDir), files);

let total = 0;
let changed = 0;
for (const f of files) {
  let code;
  try {
    code = readFileSync(f, "utf8");
  } catch {
    continue;
  }
  if (!code.includes("this.pending.get(")) continue;
  const before = (code.match(JOIN_RE) || []).length;
  if (before === 0) continue;
  const patched = code.replace(JOIN_RE, "$1 $2 = undefined$3");
  if (patched === code) continue;
  writeFileSync(f, patched, "utf8");
  total += before;
  changed++;
  console.log(`PATCHED ${f} (${before} replacement${before === 1 ? "" : "s"})`);
}

// ---- Fail-closed verification ----------------------------------------------
// The runtime entry must be patched: its `Batcher.batch` must no longer contain a
// pending-join (`let X = this.pending.get(Y); if (X) return X`). If the Next.js
// bundle changes shape and the rule stops matching, this MUST fail the build so a
// broken artifact is never deployed.
const entry = join(normalize(artifactDir), "server-functions", "default", "handler.mjs");
const entryCode = existsSync(entry) ? readFileSync(entry, "utf8") : "";

const remainingJoin = /\b(?:let|const|var)\s+\w+\s*=\s*this\.pending\.get\([^)]*\)\s*;\s*if\s*\(\s*\w+\s*\)\s*return\s*\w+/;
const patchedMarker = /=\s*undefined\s*;\s*if\s*\(\s*\w+\s*\)\s*return\s*\w+/;

let failed = false;
if (!entryCode) {
  console.error("FAIL: handler.mjs not found at", entry);
  failed = true;
} else if (remainingJoin.test(entryCode)) {
  console.error("FAIL: handler.mjs still contains an un-patched ResponseCache Batcher pending-join.");
  failed = true;
} else if (!patchedMarker.test(entryCode)) {
  console.error("FAIL: handler.mjs does not contain the expected patched marker (rule no longer matches?).");
  failed = true;
}

console.log(
  failed
    ? "RESULT: FAIL — ResponseCache Batcher patch did not apply cleanly."
    : `RESULT: PASS — ${total} replacement(s) in ${changed} file(s); handler.mjs verified.`,
);
process.exit(failed ? 1 : 0);
