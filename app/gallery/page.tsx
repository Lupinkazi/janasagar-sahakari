import { GallerySync } from "./GallerySync";
import { isGallerySlug } from "@/lib/content/gallery-categories";
import type { Metadata } from "next";
import { Pagination } from "../Pagination";
import { galleryRevision, galleryPage, type PageQuery } from "@/lib/server/content";
import { Suspense } from "react";
import { PageShell } from "../PageShell";
import { GalleryView } from "./GalleryView";

export const metadata: Metadata = { title: "ग्यालरी | जनसागर सहकारी" };

// Photos are managed in the admin panel, so they're read on every request.
async function Gallery({ searchParams }: PageQuery) {
  const query = await searchParams;
  const category = isGallerySlug(query.category) ? query.category : undefined;
  const revision = await galleryRevision();
  const { page, pages, photos } = await galleryPage(query, category);
  return (
    <>
      <GallerySync revision={revision} />
      <GalleryView key={JSON.stringify([page, category, revision])} activeSlug={category ?? "all"} records={photos} />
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
