import { getSlides } from "@/lib/server/slides";
import { PAGE_SIZE } from "@/lib/server/content";

export async function GET(request: Request) {
  const offset = Number(new URL(request.url).searchParams.get("offset"));
  if (!Number.isSafeInteger(offset) || offset < PAGE_SIZE || offset % PAGE_SIZE !== 0) {
    return new Response(null, { status: 400 });
  }
  return Response.json(await getSlides(offset), {
    headers: { "Cache-Control": "public, max-age=30" },
  });
}
