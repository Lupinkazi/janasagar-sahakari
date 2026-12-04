import { ChevronRight } from "lucide-react";
import {
  Announcement,
  AnnouncementTag,
  AnnouncementTitle,
} from "@/components/ui/announcement";
import { cooperativePrinciples } from "./site-data";
import { NoticeScroller } from "./NoticeScroller";

// This panel links to cooperative principles, independently of admin-managed notices.
const nepaliDigits = new Intl.NumberFormat("ne-NP-u-nu-deva", { minimumIntegerDigits: 2 });

export function HeroPrinciples() {
  return (
    <section className="hero-notices" aria-labelledby="hero-notices-heading">
      <div className="hero-notices__head">
        <h2 id="hero-notices-heading" className="hero-notices__heading">
          <span className="hero-notices__dot" aria-hidden="true" />
          सहकारीका सिद्धान्तहरू
        </h2>
      </div>
      <NoticeScroller label="सहकारीका सिद्धान्तहरू">
        {cooperativePrinciples.map((principle, i) => (
          <li key={principle.id}>
            <Announcement scroll={false} href={`/notices?highlight=${principle.id}#${principle.id}`}>
              <AnnouncementTag aria-hidden="true">{nepaliDigits.format(i + 1)}</AnnouncementTag>
              <AnnouncementTitle>{principle.summary}</AnnouncementTitle>
              <ChevronRight className="announcement__icon" aria-hidden="true" size={16} />
            </Announcement>
          </li>
        ))}
      </NoticeScroller>
    </section>
  );
}
