import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/auth";
import { listGalleryPhotos } from "@/lib/server/content";
import { GalleryManager } from "./GalleryManager";

// Waits for the session check, so instant-navigation validation doesn't apply.
export const instant = false;

export const metadata: Metadata = { title: "ग्यालरी" };

async function Gallery() {
  await requireAdmin();
  return <GalleryManager photos={await listGalleryPhotos()} />;
}

export default function AdminGalleryPage() {
  return (
    <Suspense fallback={<div className="admin-card content-skeleton admin-skeleton admin-skeleton--tall" />}>
      <Gallery />
    </Suspense>
  );
}
