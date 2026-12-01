import type { Metadata } from "next";
import { Suspense } from "react";
import { listNotices, toNoticeItem } from "@/lib/server/content";
import { Carousel } from "../Carousel";
import { PageShell } from "../PageShell";

export const metadata: Metadata = { title: "सूचना | जनसागर सहकारी" };

// Reads the notices (edited in the admin panel) and the `item` query value at
// request time. Kept in its own component so only this part waits, while the
// page shell is prerendered.
async function SelectedNotice({
  searchParams,
}: {
  searchParams: Promise<{ item?: string | string[] }>;
}) {
  const [{ item }, notices] = await Promise.all([searchParams, listNotices()]);
  if (!notices.length) {
    return (
      <section className="content-section">
        <div className="content-section__inner">
          <p className="page-placeholder">हाल कुनै सूचना छैन।</p>
        </div>
      </section>
    );
  }
  const items = notices.map(toNoticeItem);
  const parsed = Number(Array.isArray(item) ? item[0] : item);
  const initialId = items.some((n) => n.id === parsed) ? parsed : undefined;
  return (
    <Carousel
      // Remount when the requested notice changes, because the carousel only
      // reads `initialId` on first render.
      key={initialId ?? "none"}
      items={items}
      variant="vertical"
      label="सूचना"
      autoPlay={false}
      initialId={initialId}
    />
  );
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ item?: string | string[] }>;
}) {
  return (
    <PageShell pageId="knowledge" background="/about_us_bg.webp">
      <Suspense
        fallback={
          <section className="carousel-section carousel-section--vertical" aria-hidden="true">
            <div className="carousel-container">
              <div className="carousel-card__image content-skeleton" />
            </div>
          </section>
        }
      >
        <SelectedNotice searchParams={searchParams} />
      </Suspense>
    </PageShell>
  );
}
