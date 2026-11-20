import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { listGalleryCategories } from "@/lib/server/content";
import { PageShell } from "../PageShell";
import { GalleryView } from "./GalleryView";

export const metadata: Metadata = { title: "ग्यालरी | जनसागर सहकारी" };

// Photos are managed in the admin panel, so they're read on every request.
async function Gallery() {
  await connection();
  return <GalleryView categories={await listGalleryCategories()} />;
}

export default function Page() {
  return (
    <PageShell pageId="gallery" hidePlaceholder>
      <Suspense
        fallback={
          <section className="content-section gallery-section" aria-hidden="true">
            <div className="content-section__inner">
              <div className="content-skeleton gallery-skeleton" />
            </div>
          </section>
        }
      >
        <Gallery />
      </Suspense>
    </PageShell>
  );
}
