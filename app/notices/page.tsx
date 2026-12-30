import type { Metadata } from "next";
import "./notices.css";
import { Suspense } from "react";
import { Pagination } from "../Pagination";
import { pageWindow, listNotices, toNoticeItem } from "@/lib/server/content";
import { Carousel } from "../Carousel";
import { PageShell } from "../PageShell";

export const metadata: Metadata = { title: "सहकारी ज्ञान | जनसागर सहकारी" };

async function renderNotice({
  searchParams,
}: {
  searchParams: Promise<{ item?: string | string[]; page?: string }>;
}) {
  const query = await searchParams;
  const { item } = query;
  const window = await pageWindow("notices", query);
  const notices = await listNotices(window.offset);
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
    <><Carousel
      // Remount when the requested notice changes, because the carousel only
      // reads `initialId` on first render.
      key={initialId ?? `page-${window.page}`}
      items={items}
      variant="vertical"
      label="सहकारी ज्ञान"
      autoPlay={false}
      initialId={initialId}
    /><Pagination {...window} /></>
  );
}

type NoticesProps = { searchParams: Promise<{ item?: string | string[]; page?: string }> };

async function NoticesContent({ searchParams }: NoticesProps) {
  // Resolve the carousel before mounting deep links below it; replacing the
  // shorter loading skeleton afterwards would move the selected paragraph.
  const notice = await renderNotice({ searchParams });
  return (
    <PageShell pageId="knowledge" background="/about_us_bg.webp">
      {notice}
      <section className="kym-invite" aria-label="सहकारी निकायहरू">
        <div className="content-section__inner kym-invite__list">
          <div className="kym-invite__row">
            <h2 id="ncra-heading">राष्ट्रिय सहकारी नियमन प्राधिकरण</h2>
            <a className="kym-invite__link btn--slow-transition" href="https://ncra.gov.np/category/1450/">
              प्राधिकरणका सूचनाहरू हेर्नुहोस्
            </a>
          </div>
          <div className="kym-invite__row">
            <h2 id="ocor-heading">सहकारी रजिष्ट्रारको कार्यालय</h2>
            <a className="kym-invite__link btn--slow-transition" href="https://ocor.gov.np" target="_blank" rel="noopener noreferrer">
              कार्यालयका सूचनाहरू हेर्नुहोस्
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export default function Page(props: NoticesProps) {
  return (
    <Suspense
      fallback={
        <PageShell pageId="knowledge" background="/about_us_bg.webp" hideSubSections>
          <section className="carousel-section carousel-section--vertical" aria-hidden="true">
            <div className="carousel-container">
              <div className="carousel-card__image content-skeleton" />
            </div>
          </section>
        </PageShell>
      }
    >
      <NoticesContent {...props} />
    </Suspense>
  );
}
