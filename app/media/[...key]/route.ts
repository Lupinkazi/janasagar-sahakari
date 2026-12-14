import { getEnv } from "@/lib/server/env";
import { MEDIA_KEY_PATTERN } from "@/lib/server/media";

// Serves media uploaded from the admin panel (stored in R2). Keys are random
// UUIDs that never change, so responses can be cached for a year.
// Byte ranges are supported so uploaded videos can stream and seek.
export async function GET(request: Request, { params }: RouteContext<"/media/[...key]">) {
  const key = (await params).key.join("/");
  if (!MEDIA_KEY_PATTERN.test(key)) return new Response("Not found", { status: 404 });

  const { MEDIA } = await getEnv();
  const rangeHeader = request.headers.get("range");
  const full = rangeHeader ? null : await MEDIA.get(key);
  const head = rangeHeader ? await MEDIA.head(key) : full;
  if (!head) return new Response("Not found", { status: 404 });

  const headers = new Headers();
  headers.set("Content-Type", head.httpMetadata?.contentType ?? "application/octet-stream");
  headers.set("etag", head.httpEtag);
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  headers.set("Accept-Ranges", "bytes");

  const range = parseRange(rangeHeader, head.size);
  if (range === "invalid") {
    headers.set("Content-Range", `bytes */${head.size}`);
    return new Response(null, { status: 416, headers });
  }
  if (range) {
    const object = await MEDIA.get(key, { range: { offset: range.start, length: range.length } });
    if (!object) return new Response("Not found", { status: 404 });
    headers.set("Content-Range", `bytes ${range.start}-${range.start + range.length - 1}/${head.size}`);
    headers.set("Content-Length", String(range.length));
    return new Response(object.body as ReadableStream, { status: 206, headers });
  }

  const object = full;
  if (!object) return new Response("Not found", { status: 404 });
  headers.set("Content-Length", String(head.size));
  return new Response(object.body as ReadableStream, { headers });
}

type Range = { start: number; length: number };

/** Parses a single `bytes=` range; null means "send the whole file". */
function parseRange(header: string | null, size: number): Range | null | "invalid" {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (!match[1] && !match[2])) return "invalid";

  const [, from, to] = match;
  let start: number;
  let end: number;
  if (!from) {
    // Suffix form: the last N bytes.
    const suffix = Number(to);
    if (suffix <= 0) return "invalid";
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(from);
    end = to ? Math.min(Number(to), size - 1) : size - 1;
  }
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || start >= size) {
    return "invalid";
  }
  return { start, length: end - start + 1 };
}
