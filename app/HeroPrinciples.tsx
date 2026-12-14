import {
  Announcement,
  AnnouncementTag,
  AnnouncementTitle,
} from "@/components/ui/announcement";
import { cooperativePrinciples } from "./site-data";
import { NoticeScroller } from "./NoticeScroller";

// This panel links to cooperative principles, independently of admin-managed notices.
// Deterministic Devanagari digits (server + client must match; `Intl` does not).
const toNepaliDigits = (n: number) =>
  String(n).padStart(2, "0").replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);

export function HeroPrinciples() {
  return (
    <section className="hero-notices" aria-labelledby="hero-notices-heading">
      <div className="hero-notices__head">
        <h2 id="hero-notices-heading" className="hero-notices__heading">
          सहकारीका सिद्धान्तहरू
        </h2>
      </div>
      <NoticeScroller label="सहकारीका सिद्धान्तहरू">
        {cooperativePrinciples.map((principle, i) => (
          <li key={principle.id}>
            <Announcement prefetch={false} scroll={false} href={`/notices?highlight=${principle.id}#${principle.id}`}>
              <AnnouncementTag aria-hidden="true">{toNepaliDigits(i + 1)}</AnnouncementTag>
              <AnnouncementTitle>{principle.summary}</AnnouncementTitle>
            </Announcement>
          </li>
        ))}
      </NoticeScroller>
    </section>
  );
}
