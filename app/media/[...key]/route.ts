import { getEnv } from "@/lib/server/env";
import { MEDIA_KEY_PATTERN } from "@/lib/server/media";

// Serves images uploaded from the admin panel (stored in R2). Keys are random
// UUIDs that never change, so responses can be cached for a year.
export async function GET(_request: Request, { params }: RouteContext<"/media/[...key]">) {
  const key = (await params).key.join("/");
  if (!MEDIA_KEY_PATTERN.test(key)) return new Response("Not found", { status: 404 });

  const { MEDIA } = await getEnv();
  const object = await MEDIA.get(key);
  if (!object) return new Response("Not found", { status: 404 });

  const headers = new Headers();
  headers.set("Content-Type", object.httpMetadata?.contentType ?? "application/octet-stream");
  headers.set("etag", object.httpEtag);
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  return new Response(object.body as ReadableStream, { headers });
}
