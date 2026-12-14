"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { navigationPrefetch } from "./navigation-prefetch";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type DropdownNavItem = {
  id: string;
  label: string;
  href: string;
  subItems?: readonly { label: string; href: string }[];
};

const MAX_ROWS = 3;

export function DropdownNavigation({
  items,
}: {
  items: readonly DropdownNavItem[];
}) {
  const pathname = usePathname();
  const [openId, setOpenId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  // A click on a header with a submenu pins its panel open (hover-leave no longer closes it).
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLUListElement>(null);

  const openItem = items.find((item) => item.id === openId);
  // The parent page is listed first so it stays reachable now that clicking the header opens the panel.
  const subItems = openItem?.subItems
    ? [{ label: openItem.label, href: openItem.href }, ...openItem.subItems]
    : undefined;

  const closeAll = () => {
    setOpenId(null);
    setPinnedId(null);
  };

  // Close on route change (state adjusted during render, not in an effect).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    closeAll();
  }

  // Close a pinned panel on outside click.
  useEffect(() => {
    if (!pinnedId) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) closeAll();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [pinnedId]);

  // Align the panel under its trigger, but keep it inside the nav container.
  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const panel = panelRef.current;
    if (!wrapper || !panel || !openId) return;
    const trigger = wrapper.querySelector<HTMLElement>(
      `[data-nav-id="${openId}"]`,
    );
    if (!trigger) return;
    const maxOffset = Math.max(0, wrapper.clientWidth - panel.offsetWidth);
    setOffset(Math.min(trigger.offsetLeft, maxOffset));
  }, [openId]);

  const rows = subItems ? Math.min(MAX_ROWS, subItems.length) : 1;
  const columns = subItems ? Math.ceil(subItems.length / rows) : 1;

  return (
    <div
      ref={wrapperRef}
      className="dropdown-nav"
      onMouseLeave={() => {
        if (!pinnedId) setOpenId(null);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) closeAll();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") closeAll();
      }}
    >
      <ul className="navigation-links">
        {items.map((item) => {
          const hasSub = Boolean(item.subItems?.length);
          const isOpen = openId === item.id;
          const showPill = hoverId === item.id || isOpen;
          const triggerProps = {
            "data-nav-id": item.id,
            className: "navigation-link dropdown-nav__trigger",
            onMouseEnter: () => {
              setHoverId(item.id);
              if (pinnedId && pinnedId !== item.id) setPinnedId(null);
              setOpenId(hasSub ? item.id : null);
            },
            onMouseLeave: () => setHoverId(null),
          };

          return (
            <li key={item.id}>
              <Link
                {...triggerProps}
                prefetch={navigationPrefetch(item.href)} href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                aria-expanded={hasSub ? isOpen : undefined}
                aria-controls={hasSub ? `${item.id}-menu` : undefined}
                onFocus={() => setOpenId(hasSub ? item.id : null)}
                onClick={(e) => {
                  if (!hasSub) {
                    closeAll();
                    return;
                  }
                  // Headers with a submenu toggle the panel instead of navigating.
                  e.preventDefault();
                  if (pinnedId === item.id) {
                    closeAll();
                  } else {
                    setPinnedId(item.id);
                    setOpenId(item.id);
                  }
                }}
              >
                <span className="dropdown-nav__label">{item.label}</span>
                {hasSub && (
                  <ChevronDown
                    className={`dropdown-nav__chevron ${isOpen ? "is-open" : ""}`}
                    aria-hidden="true"
                  />
                )}
                {showPill && <Pill />}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* In normal flow: opening the panel grows the nav and pushes the page down. */}
      <AnimatePresence initial={false}>
        {openItem && subItems && (
          <motion.div
            key="panel"
            className="dropdown-nav__region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <ul
              ref={panelRef}
              id={`${openItem.id}-menu`}
              className="dropdown-nav__panel"
              style={{
                marginLeft: offset,
                gridTemplateRows: `repeat(${rows}, auto)`,
                gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              }}
            >
              {subItems.map((sub) => (
                <li key={sub.label}>
                  <Link
                    className="dropdown-nav__sublink"
                    prefetch={false} href={sub.href}
                    aria-current={pathname === sub.href ? "page" : undefined}
                    onClick={closeAll}
                  >
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Pill() {
  return <motion.span layoutId="nav-hover-pill" className="dropdown-nav__pill" />;
}


