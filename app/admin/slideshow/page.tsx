import type { Metadata } from "next";
import { Pagination } from "@/app/Pagination";
import { requireAdmin } from "@/lib/server/auth";
import { pageWindow, type PageQuery } from "@/lib/server/content";
import { getSlides } from "@/lib/server/slides";
import { SlidesManager } from "./SlidesManager";

export const metadata: Metadata = { title: "Hero slideshow" };

export default async function SlideshowPage({ searchParams }: PageQuery) {
  await requireAdmin();
  const query = await searchParams;
  const first = await getSlides(0);
  if (!first) return <p role="alert">Apply database migration 0008 to enable the hero slideshow.</p>;
  const window = await pageWindow("hero_slides", query);
  const slides = window.offset ? await getSlides(window.offset) : first;
  return (
    <>
      <header className="admin-page-header">
        <div>
          <h1>Hero slideshow</h1>
          <p>Images appear in this order on the homepage, changing every three seconds.</p>
        </div>
        <a className="btn btn--outline" href="/" target="_blank" rel="noopener">View homepage</a>
      </header>
      <SlidesManager slides={slides?.items ?? []} offset={window.offset} hasMore={window.page < window.pages} />
      <Pagination english {...window} />
    </>
  );
}
