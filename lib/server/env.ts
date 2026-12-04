import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { connection } from "next/server";
// Imported as module types: the global Workers runtime types clash with the DOM types.
import type { D1Database, R2Bucket } from "@cloudflare/workers-types";

export type { D1Database, R2Bucket };

export type AppEnv = {
  DB: D1Database;
  MEDIA: R2Bucket;
  ADMIN_EMAIL?: string;
  ADMIN_PASSWORD_HASH?: string;
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
};

/**
 * Worker bindings and secrets. In `next dev` these come from wrangler's local
 * emulation (bindings from wrangler.jsonc, secrets from .dev.vars); on Cloudflare
 * they are the deployed Worker's bindings and encrypted secrets.
 * Only call this while handling a request.
 */
export async function getEnv(): Promise<AppEnv> {
  // Bindings hold live data (D1, R2), so anything that reads them must render at
  // request time, never during the build's prerender.
  await connection();
  const { env } = await getCloudflareContext({ async: true });
  return env as unknown as AppEnv;
}
