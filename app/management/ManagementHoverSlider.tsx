"use client";
import {
  HoverSlider,
  TextStaggerHover,
  useHoverSliderContext,
} from "@/components/ui/hover-slider";
import { getPage } from "../site-data";
import { committeeMembers } from "./members";

function SliderLink({
  index,
  slug,
  label,
}: {
  index: number;
  slug: string;
  label: string;
}) {
  const { changeSlide } = useHoverSliderContext();
  return (
    <span
      className="management-slider__link"
      tabIndex={0}
      data-slug={slug}
      onFocus={() => changeSlide(index)}
      // Touch screens have no hover, and not every mobile browser focuses on tap.
      onClick={() => changeSlide(index)}
    >
      <TextStaggerHover index={index} text={label} />
    </span>
  );
}

function MemberPanels({
  items,
}: {
  items: readonly { slug: string; label: string }[];
}) {
  const { activeSlide } = useHoverSliderContext();
  return (
    <div className="management-members">
      {items.map((sub, index) => {
        const members = committeeMembers[sub.slug] ?? [];
        const active = activeSlide === index;
        return (
          <ul
            key={sub.slug}
            className="management-members__grid"
            data-active={active}
            data-count={members.length}
            aria-label={sub.label}
            aria-hidden={!active}
          >
            {members.map((m, i) => (
              <li
                key={`${m.src}`}
                className="member-card"
                style={{ ["--i" as string]: i }}
              >
                <div className="member-card__photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.src}
                    alt={m.name}
                    width={420}
                    height={540}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <p className="member-card__name">{m.name}</p>
                {m.position && (
                  <p className="member-card__role">{m.position}</p>
                )}
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}

export function ManagementHoverSlider() {
  const subItems = getPage("management").subItems ?? [];
  return (
    <section className="content-section management-section" aria-label="समितिहरू">
      <HoverSlider className="content-section__inner management-slider">
        <ul className="management-slider__list">
          {subItems.map((sub, index) => (
            <li key={sub.slug}>
              <SliderLink index={index} slug={sub.slug} label={sub.label} />
            </li>
          ))}
        </ul>
        <MemberPanels items={subItems} />
      </HoverSlider>
    </section>
  );
}
