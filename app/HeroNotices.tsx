import { connection } from "next/server";
import { ChevronRight } from "lucide-react";
import {
  Announcement,
  AnnouncementTag,
  AnnouncementTitle,
} from "@/components/ui/announcement";
import { listNotices } from "@/lib/server/content";
import { NoticeScroller } from "./NoticeScroller";

const nepaliDigits = new Intl.NumberFormat("ne-NP-u-nu-deva", { minimumIntegerDigits: 2 });

// Same source as /notices (edited in the admin panel), read on every request,
// so a change there shows here on the next page load. Every notice is listed;
// the list has a fixed height and scrolls, with faded edges.
export async function HeroNotices() {
  await connection();
  const notices = await listNotices();
  if (!notices.length) return null;

  return (
    <section className="hero-notices" aria-labelledby="hero-notices-heading">
      <div className="hero-notices__head">
        <h2 id="hero-notices-heading" className="hero-notices__heading">
          <span className="hero-notices__dot" aria-hidden="true" />
          सूचना
        </h2>
      </div>
      <NoticeScroller label="सूचना सूची">
        {notices.map((notice, i) => (
          <li key={notice.id}>
            <Announcement href={`/notices?item=${notice.id}`}>
              <AnnouncementTag aria-hidden="true">{nepaliDigits.format(i + 1)}</AnnouncementTag>
              <AnnouncementTitle>{notice.title}</AnnouncementTitle>
              <ChevronRight className="announcement__icon" aria-hidden="true" size={16} />
            </Announcement>
          </li>
        ))}
      </NoticeScroller>
    </section>
  );
}

export function HeroNoticesPlaceholder() {
  return (
    <div className="hero-notices" aria-hidden="true">
      <div className="hero-notices__head">
        <span className="hero-notices__heading">
          <span className="hero-notices__dot" />
          सूचना
        </span>
      </div>
      <div className="hero-notices__list">
        {[0, 1, 2].map((i) => (
          <div key={i} className="announcement announcement--skeleton content-skeleton" />
        ))}
      </div>
    </div>
  );
}
