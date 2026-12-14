import Image from "next/image";
import Link from "next/link";
import { CalendarButton } from "@/components/CalendarButton";
import { DropdownNavigation, type DropdownNavItem } from "./DropdownNavigation";
import { MobileMenu } from "./MobileMenu";
import { ScrollHideHeader } from "./ScrollHideHeader";
import { navPages, orgName } from "./site-data";

const navigationItems: readonly DropdownNavItem[] = navPages.map((page) => ({
  id: page.id,
  label: page.label,
  href: page.path,
  subItems: page.hideSubItemsInNav
    ? undefined
    : page.subItems?.map((sub) => ({
    label: sub.label,
    href: `${page.path}#${sub.slug}`,
  })),
}));

export function SiteHeader() {
  return (
    <>
      {/* One compact row: logo, navigation, menu button. Hides while scrolling down. */}
      <header className="site-header" id="top">
        <div className="site-header__inner">
          <Link prefetch={false} className="site-logo" href="/" aria-label={orgName}>
            <Image
              src="/janasagar_logo.webp"
              alt="जनसागर सहकारीको लोगो"
              width={1600}
              height={1524}
              sizes="(max-width: 640px) 40px, 56px"
              priority
            />
            <span className="site-logo__name">
              <span>जनसागर</span>
              <span>बचत तथा ऋण सहकारी संस्था लि.</span>
            </span>
          </Link>
          <nav className="desktop-navigation" aria-label="मुख्य नेभिगेसन">
            <DropdownNavigation items={navigationItems} />
          </nav>
          <CalendarButton />
          <MobileMenu pages={navPages} />
        </div>
      </header>
      <ScrollHideHeader />
    </>
  );
}
