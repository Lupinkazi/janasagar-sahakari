import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { Pagination } from "@/app/Pagination";
import { pageWindow, type PageQuery, listNotices } from "@/lib/server/content";
import { NoticesManager } from "./NoticesManager";

export const metadata: Metadata = { title: "Notices & slideshow" };

async function Notices({ searchParams }: PageQuery) {
  await requireAdmin();
  const window = await pageWindow("notices", await searchParams);
  return <>
    <NoticesManager notices={await listNotices(window.offset)} {...window} />
    <Pagination english {...window} />
  </>;
}

export default function AdminNoticesPage(props: PageQuery) {
  return (
    <Suspense fallback={<div className="admin-card content-skeleton admin-skeleton admin-skeleton--tall" />}>
      <Notices {...props} />
    </Suspense>
  );
}
