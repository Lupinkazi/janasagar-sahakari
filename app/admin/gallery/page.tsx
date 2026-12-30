import { GallerySync } from "@/app/gallery/GallerySync";
import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { Pagination } from "@/app/Pagination";
import { galleryRevision, pageWindow, type PageQuery, listGalleryPhotos } from "@/lib/server/content";
import { isGallerySlug } from "@/lib/content/gallery-categories";
import { getEnv } from "@/lib/server/env";
import { GalleryManager } from "./GalleryManager";

export const metadata: Metadata = { title: "Gallery" };

async function Gallery({ searchParams }: PageQuery) {
  await requireAdmin();
  const query = await searchParams;
  const category = isGallerySlug(query.category) ? query.category : undefined;
  const { DB } = await getEnv();
  const [revision, window, totals] = await Promise.all([
    galleryRevision(),
    pageWindow("gallery_photos", query, category),
    DB.prepare("SELECT category, COUNT(*) AS n FROM gallery_photos GROUP BY category").all<{ category: string; n: number }>(),
  ]);
  const counts = Object.fromEntries(totals.results.map(row => [row.category, row.n]));
  return <>
    <GallerySync revision={revision} />
    <GalleryManager filter={category ?? "all"} counts={counts} photos={await listGalleryPhotos(window.offset, category)} />
    <Pagination english {...window} category={category} />
  </>;
}

export default function AdminGalleryPage(props: PageQuery) {
  return (
    <Suspense fallback={<div className="admin-card content-skeleton admin-skeleton admin-skeleton--tall" />}>
      <Gallery {...props} />
    </Suspense>
  );
}
