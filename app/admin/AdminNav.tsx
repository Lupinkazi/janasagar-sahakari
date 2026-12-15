"use client";

import { GalleryHorizontal, Percent, Images, LayoutDashboard, Megaphone, MessageSquareQuote, RectangleHorizontal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/rates", label: "Interest rates", icon: Percent },
  { href: "/admin/notices", label: "Notices & slideshow", icon: Megaphone },
  { href: "/admin/ads", label: "Ads", icon: RectangleHorizontal },
  { href: "/admin/slideshow", label: "Hero slideshow", icon: GalleryHorizontal },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
] as const;

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin navigation" className="admin-nav">
      <ul>
        {links.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link aria-current={pathname === href ? "page" : undefined} className="admin-nav__link" href={href}>
              <Icon aria-hidden size={20} />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
