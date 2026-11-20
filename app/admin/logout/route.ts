import { isSameOriginRequest, signOut } from "@/lib/server/auth";

// Sign-out is a plain form POST (not a Server Action) so the response can carry
// Clear-Site-Data, which also wipes any cached admin pages from the browser.
export async function POST() {
  if (!(await isSameOriginRequest())) return new Response("Forbidden", { status: 403 });
  await signOut();
  return new Response(null, {
    status: 303,
    headers: {
      Location: "/login",
      "Clear-Site-Data": '"cookies", "storage", "cache"',
      "Cache-Control": "no-store",
    },
  });
}
