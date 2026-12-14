import type { Metadata } from "next";
import { Pagination } from "../Pagination";
import { pageWindow, type PageQuery } from "@/lib/server/content";
import { Suspense } from "react";
import { listTestimonials } from "@/lib/server/content";
import { PageShell } from "../PageShell";
import { ScrollReelTestimonials } from "./ScrollReelTestimonials";

export const metadata: Metadata = { title: "अभिव्यक्ति | जनसागर सहकारी" };

// Testimonials are managed in the admin panel, so they're read on every request.
async function Testimonials({ searchParams }: PageQuery) {
  const window = await pageWindow("testimonials", await searchParams);
  const rows = await listTestimonials(window.offset);
  if (!rows.length) return <p className="page-placeholder">हाल कुनै अभिव्यक्ति छैन।</p>;
  return (
    <><ScrollReelTestimonials key={window.page}
      testimonials={rows.map((t) => ({
        quote: t.quote,
        author: t.role ? `${t.name} · ${t.role}` : t.name,
        image: t.image,
        alt: t.name,
      }))}
    /><Pagination {...window} /></>
  );
}

export default function Page(props: PageQuery) {
  return (
    <PageShell pageId="testimonials" background="/about_us_bg.webp" hidePlaceholder>
      <section className="content-section testimonials-section" aria-label="अभिव्यक्ति">
        <div className="content-section__inner">
          <Suspense fallback={<div className="content-skeleton testimonials-skeleton" aria-hidden="true" />}>
            <Testimonials {...props} />
          </Suspense>
        </div>
      </section>
    </PageShell>
  );
}
