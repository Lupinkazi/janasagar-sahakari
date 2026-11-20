import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Images, Megaphone, MessageSquareQuote } from "lucide-react";
import { Suspense } from "react";
import { GALLERY_CATEGORIES } from "@/lib/content/gallery-categories";
import { requireAdmin } from "@/lib/server/auth";
import { listGalleryPhotos, listNotices, listTestimonials } from "@/lib/server/content";
import { toNepaliDigits } from "./limits";

// Waits for the session check, so instant-navigation validation doesn't apply.
export const instant = false;

export const metadata: Metadata = { title: "ड्यासबोर्ड" };

async function Overview() {
  await requireAdmin();
  const [notices, photos, testimonials] = await Promise.all([listNotices(), listGalleryPhotos(), listTestimonials()]);
  return (
    <>
      <header className="admin-page-header">
        <div>
          <p className="eyebrow">प्रशासक प्यानल</p>
          <h1>स्वागत छ</h1>
          <p>यहाँबाट गरिएका परिवर्तनहरू वेबसाइटमा तुरुन्तै देखिन्छन्।</p>
        </div>
      </header>
      <div className="admin-stats">
        <section className="admin-card admin-stat" aria-labelledby="stat-notices">
          <span className="admin-stat__icon">
            <Megaphone aria-hidden size={22} />
          </span>
          <h2 id="stat-notices">सूचना / स्लाइडर</h2>
          <p className="admin-stat__value">{toNepaliDigits(notices.length)}</p>
          <p className="admin-hint">गृहपृष्ठको स्लाइडर र सूचना पृष्ठमा देखिन्छ।</p>
          <Link className="btn btn--tint" href="/admin/notices">
            व्यवस्थापन गर्नुहोस् <ArrowRight aria-hidden size={18} />
          </Link>
        </section>
        <section className="admin-card admin-stat" aria-labelledby="stat-gallery">
          <span className="admin-stat__icon admin-stat__icon--orange">
            <Images aria-hidden size={22} />
          </span>
          <h2 id="stat-gallery">ग्यालरी फोटो</h2>
          <p className="admin-stat__value">{toNepaliDigits(photos.length)}</p>
          <ul className="admin-stat__list">
            {GALLERY_CATEGORIES.map((c) => (
              <li key={c.slug}>
                <span>{c.label}</span>
                <b>{toNepaliDigits(photos.filter((p) => p.category === c.slug).length)}</b>
              </li>
            ))}
          </ul>
          <Link className="btn btn--tint" href="/admin/gallery">
            व्यवस्थापन गर्नुहोस् <ArrowRight aria-hidden size={18} />
          </Link>
        </section>
        <section className="admin-card admin-stat" aria-labelledby="stat-testimonials">
          <span className="admin-stat__icon">
            <MessageSquareQuote aria-hidden size={22} />
          </span>
          <h2 id="stat-testimonials">अभिव्यक्ति</h2>
          <p className="admin-stat__value">{toNepaliDigits(testimonials.length)}</p>
          <p className="admin-hint">अभिव्यक्ति पृष्ठमा देखिन्छ।</p>
          <Link className="btn btn--tint" href="/admin/testimonials">
            व्यवस्थापन गर्नुहोस् <ArrowRight aria-hidden size={18} />
          </Link>
        </section>
      </div>
    </>
  );
}

export default function AdminHome() {
  return (
    <>
      <Suspense fallback={<div className="admin-stats"><div className="admin-card content-skeleton admin-skeleton" /><div className="admin-card content-skeleton admin-skeleton" /></div>}>
        <Overview />
      </Suspense>
    </>
  );
}
