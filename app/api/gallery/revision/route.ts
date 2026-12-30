import { galleryRevision } from "@/lib/server/content";

export async function GET() {
  return new Response(await galleryRevision(), {
    headers: { "Cache-Control": "no-store" },
  });
}
