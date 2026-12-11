"use client";

import { Images, LayoutDashboard, Megaphone, MessageSquareQuote, RectangleHorizontal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "ड्यासबोर्ड", icon: LayoutDashboard },
  { href: "/admin/notices", label: "सूचना / स्लाइडर", icon: Megaphone },
  { href: "/admin/ads", label: "विज्ञापन", icon: RectangleHorizontal },
  { href: "/admin/gallery", label: "ग्यालरी", icon: Images },
  { href: "/admin/testimonials", label: "अभिव्यक्ति", icon: MessageSquareQuote },
] as const;

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="प्रशासक मेनु" className="admin-nav">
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
