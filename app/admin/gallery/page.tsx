import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { Pagination } from "@/app/Pagination";
import { pageWindow, type PageQuery, listGalleryPhotos } from "@/lib/server/content";
import { isGallerySlug } from "@/lib/content/gallery-categories";
import { getEnv } from "@/lib/server/env";
import { GalleryManager } from "./GalleryManager";

// Waits for the session check, so instant-navigation validation doesn't apply.
export const instant = false;

export const metadata: Metadata = { title: "ग्यालरी" };

async function Gallery({ searchParams }: PageQuery) {
  await requireAdmin();
  const query = await searchParams;
  const category = isGallerySlug(query.category) ? query.category : undefined;
  const { DB } = await getEnv();
  const [window, totals] = await Promise.all([
    pageWindow("gallery_photos", query, category),
    DB.prepare("SELECT category, COUNT(*) AS n FROM gallery_photos GROUP BY category").all<{ category: string; n: number }>(),
  ]);
  const counts = Object.fromEntries(totals.results.map(row => [row.category, row.n]));
  return <>
    <GalleryManager filter={category ?? "all"} counts={counts} photos={await listGalleryPhotos(window.offset, category)} />
    <Pagination {...window} category={category} />
  </>;
}

export default function AdminGalleryPage(props: PageQuery) {
  return (
    <Suspense fallback={<div className="admin-card content-skeleton admin-skeleton admin-skeleton--tall" />}>
      <Gallery {...props} />
    </Suspense>
  );
}
