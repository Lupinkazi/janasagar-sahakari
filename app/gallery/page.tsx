import { GallerySync } from "./GallerySync";
import { isGallerySlug } from "@/lib/content/gallery-categories";
import type { Metadata } from "next";
import { Pagination } from "../Pagination";
import { galleryRevision, listGalleryPhotos, pageWindow, PAGE_SIZE, type PageQuery } from "@/lib/server/content";
import { Suspense } from "react";
import { PageShell } from "../PageShell";
import { GalleryView } from "./GalleryView";

export const metadata: Metadata = { title: "ग्यालरी | जनसागर सहकारी" };

// Photos are managed in the admin panel, so they're read on every request.
async function Gallery({ searchParams }: PageQuery) {
  const query = await searchParams;
  const category = isGallerySlug(query.category) ? query.category : undefined;
  const revision = await galleryRevision();
  const { page, pages, count, offset } = await pageWindow("gallery_photos", query, category);
  // Keep both sides of the All corridor populated, even with one photo over a page boundary.
  // Category tabs and admin lists retain their fixed page size.
  const start = category ? offset : Math.floor(((page - 1) * count) / pages);
  const limit = category ? PAGE_SIZE : Math.floor((page * count) / pages) - start;
  const records = await listGalleryPhotos(start, category, limit);
  return (
    <>
      <GallerySync revision={revision} />
      <GalleryView key={JSON.stringify([page, category, revision])} activeSlug={category ?? "all"} records={records} />
      <Pagination page={page} pages={pages} category={category} />
    </>
  );
}

export default function Page(props: PageQuery) {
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
        <Gallery {...props} />
      </Suspense>
    </PageShell>
  );
}
