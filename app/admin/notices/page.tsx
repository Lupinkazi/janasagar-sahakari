import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { Pagination } from "@/app/Pagination";
import { pageWindow, type PageQuery, listNotices } from "@/lib/server/content";
import { NoticesManager } from "./NoticesManager";

// Waits for the session check, so instant-navigation validation doesn't apply.
export const instant = false;

export const metadata: Metadata = { title: "सूचना / स्लाइडर" };

async function Notices({ searchParams }: PageQuery) {
  await requireAdmin();
  const window = await pageWindow("notices", await searchParams);
  return <>
    <NoticesManager notices={await listNotices(window.offset)} {...window} />
    <Pagination {...window} />
  </>;
}

export default function AdminNoticesPage(props: PageQuery) {
  return (
    <Suspense fallback={<div className="admin-card content-skeleton admin-skeleton admin-skeleton--tall" />}>
      <Notices {...props} />
    </Suspense>
  );
}
