"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef } from "react";
import type { NavPage } from "./site-data";

/**
 * Collapsed navigation: a native popover (light dismiss, Esc, top layer) toggled
 * by a declarative `popoverTarget` button. Links stay in the normal Tab order.
 */
export function MobileMenu({ pages }: { pages: readonly NavPage[] }) {
  const id = useId();
  const menuId = `site-menu-${id.replace(/:/g, "")}`;
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // The popover attributes are newly shipped HTML, so React's types omit them.
  const triggerProps = {
    popoverTarget: menuId,
    popoverTargetAction: "toggle",
  } as Record<string, string>;
  const menuProps = { popover: "auto" } as Record<string, string>;

  const close = () => menuRef.current?.hidePopover?.();

  return (
    <div className="mobile-navigation">
      <button
        className="mobile-navigation__toggle"
        type="button"
        aria-controls={menuId}
        aria-label="मेनु खोल्नुहोस्"
        {...triggerProps}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>
      <div
        className="mobile-navigation__menu"
        id={menuId}
        ref={menuRef}
        {...menuProps}
      >
        <nav aria-label="मुख्य नेभिगेसन">
          <ul className="navigation-links">
            {pages.map((page) => (
              <li key={page.id}>
                <Link
                  className="navigation-link"
                  href={page.path}
                  aria-current={pathname === page.path ? "page" : undefined}
                  onClick={close}
                >
                  {page.label}
                </Link>
                {page.subItems && !page.hideSubItemsInNav && (
                  <ul className="navigation-sublinks">
                    {page.subItems.map((sub) => (
                      <li key={sub.slug}>
                        <Link
                          className="navigation-sublink"
                          href={`${page.path}#${sub.slug}`}
                          onClick={close}
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
