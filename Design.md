---
version: alpha
name: janasagar-cooperative
description: "A light-first, green-led and blue-supported design system for Janasagar Savings and Credit Cooperative — fresh mint, soft sky blue, calm fintech clarity, Nepali-first bilingual typography, responsive layout from small mobile to ultra-wide screens, and accessible member-focused interfaces."

colors:
  primary: "#27834F"  # Medium green for primary buttons and links; never use as a large section fill
  on-primary: "#FFFFFF"
  primary-strong: "#216B43"
  primary-active: "#195B38"
  green: "#79C995"  # Light leaf green for decorative details only
  green-soft: "#E1F4E7"
  green-mist: "#F1FAF4"
  secondary: "#3275B3"  # Accessible blue for informational emphasis and supporting links
  secondary-strong: "#245D91"
  on-secondary: "#FFFFFF"
  blue: "#78B8E7"  # Soft sky blue for decorative details only
  blue-soft: "#E8F3FC"
  blue-mist: "#F3F8FD"
  canvas: "#F8FBFA"
  surface: "#FFFFFF"
  surface-tint: "#F0F7F6"
  footer-surface: "#EAF5F2"  # Light mint-blue footer with ink text
  footer-raised: "#DDEEEA"
  ink: "#20352F"
  ink-secondary: "#4D6565"
  slate: "#526B73"
  border: "#DCE8E5"
  border-strong: "#B3CCC6"
  control-border: "#708A86"  # Visible interactive control boundary
  focus: "#27834F"
  overlay-dark: "#173C3A"  # Photo overlays or existing inverse surfaces only; not a default section background
  overlay-raised: "#26524F"  # Legacy inverse surface hover only
  on-dark: "#F4FBFA"
  fog: "#C1DEDA"
  link-on-dark: "#C7E9FF"
  warning: "#78530E"  # Semantic warning only; not a brand accent
  warning-soft: "#FFF5DE"
  error: "#B3261E"
  error-soft: "#FDECEA"
  success: "#216B43"
  success-soft: "#E6F4EC"
  info: "#245D91"
  info-soft: "#E8F3FC"
  disabled-surface: "#E8EFED"
  disabled-ink: "#526B73"

  # Temporary compatibility aliases; canonical tokens above are authoritative.
  cyan: "#78B8E7"  # maps to blue
  cyan-soft: "#E8F3FC"  # maps to blue-soft
  cyan-mist: "#F3F8FD"  # maps to blue-mist
  orange-soft: "#E8F3FC"  # maps to blue-soft
  sage-soft: "#E8F3FC"  # maps to blue-soft
  deep-teal: "#173C3A"  # maps to overlay-dark
  deep-teal-raised: "#26524F"  # maps to overlay-raised
  deep-forest: "#173C3A"  # maps to overlay-dark
  deep-forest-raised: "#26524F"  # maps to overlay-raised

typography:
  display:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  heading-1:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 42px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  section-heading:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  heading-2:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: 0
  card-title:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  heading-3:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  lead:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  body-lg:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0
  body:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0
  body-sm:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  ui:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  ui-sm:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  nav:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0
  brand-title:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  brand-subtitle:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  eyebrow:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  caption:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  legal:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  form-label:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: 0
  form-value:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  form-help:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  footer-heading:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  footer-link:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  principle:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: 0
  principle-title:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  stat:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 60px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0
  rate:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  table-heading:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.55
    letterSpacing: 0
  table-value:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  badge:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: 0
  announcement:
    fontFamily: "Noto Sans Devanagari, Inter, sans-serif"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  pill: 40px
  full: 9999px

spacing:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 32px
  huge: 40px
  section: 80px
  section-lg: 128px

components:
  nav-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
    padding: "12px 32px"
    height: 72px
    borderBottom: "1px solid {colors.border}"

  nav-link:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.nav}"
    rounded: "{rounded.pill}"
    padding: "0px 16px"
    height: 44px

  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 44px

  button-primary-hover:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.on-primary}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 44px

  button-secondary:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.secondary-strong}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 44px

  button-tint-green:
    backgroundColor: "{colors.green-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 44px

  button-tint-blue:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.secondary-strong}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 44px

  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 44px
    border: "1px solid {colors.control-border}"

  button-small:
    backgroundColor: "{colors.green-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-sm}"
    rounded: "{rounded.pill}"
    padding: "0px 16px"
    height: 32px

  button-icon-round:
    backgroundColor: "{colors.green-soft}"
    textColor: "{colors.primary-strong}"
    rounded: "{rounded.full}"

  text-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.form-value}"
    rounded: "{rounded.md}"
    padding: "0px 16px"
    height: 48px
    border: "1px solid {colors.control-border}"

  email-capture:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.form-value}"
    rounded: "{rounded.full}"
    border: "1px solid {colors.control-border}"

  feature-card-green:
    backgroundColor: "{colors.green-mist}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: "{spacing.xxl}"

  feature-card-blue:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: "{spacing.xxl}"

  feature-card-white:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: "{spacing.xxl}"
    border: "1px solid {colors.border}"

  financial-summary-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xxl}"
    border: "1px solid {colors.border}"

  pricing-card:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    border: "1px solid {colors.border}"

  pricing-tier-column:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"

  toggle-switch:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"

  accordion-row:
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.none}"
    padding: "12px 0px"
    borderBottom: "1px solid {colors.border}"

  eyebrow-label:
    textColor: "{colors.primary-strong}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.none}"

  stat-block:
    textColor: "{colors.ink}"
    typography: "{typography.stat}"
    rounded: "{rounded.none}"

  quote-block:
    textColor: "{colors.ink}"
    typography: "{typography.lead}"
    rounded: "{rounded.none}"

  notice-card:
    backgroundColor: "{colors.green-mist}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"

  logo-strip:
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.none}"

  site-footer:
    backgroundColor: "{colors.footer-surface}"
    textColor: "{colors.ink}"
    borderTop: "1px solid {colors.border}"
    typography: "{typography.footer-link}"
    rounded: "{rounded.none}"

  nav-link-active:
    backgroundColor: "{colors.green-soft}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.nav}"
    rounded: "{rounded.pill}"
    padding: "0px 16px"
    height: 44px

  button-primary-active:
    backgroundColor: "{colors.primary-active}"
    textColor: "{colors.on-primary}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 44px

  notice-card-important:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"

  hero-surface:
    backgroundColor: "{colors.green-mist}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    rounded: "{rounded.none}"

  principle-list-item:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.principle}"
    rounded: "{rounded.md}"
    border: "1px solid {colors.border}"

  table-header:
    backgroundColor: "{colors.green-soft}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.table-heading}"
    rounded: "{rounded.none}"

  # Compatibility component IDs: same visuals as canonical variants.
  button-tint-cyan:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.secondary-strong}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 44px

  button-tint-orange:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.secondary-strong}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 44px

  feature-card-cyan:
    backgroundColor: "{colors.blue-mist}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: "{spacing.xxl}"

  feature-card-orange:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: "{spacing.xxl}"
  button-tint-sage:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.secondary-strong}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 44px

  feature-card-sage:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"
    rounded: "{rounded.md}"
    padding: "{spacing.xxl}"

  principle-list-item-hover:
    backgroundColor: "{colors.green-soft}"
    textColor: "{colors.primary-strong}"
    rounded: "{rounded.md}"
    border: "1px solid {colors.control-border}"
    typography: "{typography.principle}"

  notice-card-info:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.info}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"

  # Semantic text components: apply only where the existing UI has that role.
  brand-wordmark:
    textColor: "{colors.ink}"
    typography: "{typography.brand-title}"

  brand-tagline:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.brand-subtitle}"

  hero-title:
    textColor: "{colors.ink}"
    typography: "{typography.display}"

  hero-description:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body-lg}"

  page-title:
    textColor: "{colors.ink}"
    typography: "{typography.heading-1}"

  section-title:
    textColor: "{colors.ink}"
    typography: "{typography.section-heading}"

  section-description:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body-lg}"

  card-title:
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"

  card-description:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body}"

  notice-title:
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"

  notice-date:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.caption}"

  principle-detail-title:
    textColor: "{colors.ink}"
    typography: "{typography.principle-title}"

  principle-detail-body:
    textColor: "{colors.ink}"
    typography: "{typography.body}"

  financial-rate:
    textColor: "{colors.primary-strong}"
    typography: "{typography.rate}"

  table-cell:
    textColor: "{colors.ink}"
    typography: "{typography.table-value}"

  form-label:
    textColor: "{colors.ink}"
    typography: "{typography.form-label}"

  form-help:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.form-help}"

  form-error:
    textColor: "{colors.error}"
    typography: "{typography.form-help}"

  footer-heading:
    textColor: "{colors.ink}"
    typography: "{typography.footer-heading}"

  footer-link:
    textColor: "{colors.secondary-strong}"
    typography: "{typography.footer-link}"

  footer-legal:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.legal}"

  image-caption:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.caption}"

  breadcrumb:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.ui-sm}"

  status-label:
    textColor: "{colors.ink}"
    typography: "{typography.badge}"

  announcement-text:
    textColor: "{colors.primary-strong}"
    typography: "{typography.announcement}"

  dialog-title:
    textColor: "{colors.ink}"
    typography: "{typography.heading-2}"

  dropdown-link:
    textColor: "{colors.ink}"
    typography: "{typography.nav}"

  mobile-menu-link:
    textColor: "{colors.ink}"
    typography: "{typography.nav}"

  pagination-label:
    textColor: "{colors.ink}"
    typography: "{typography.ui-sm}"

  report-title:
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"

  article-body:
    textColor: "{colors.ink}"
    typography: "{typography.body}"

  empty-state-title:
    textColor: "{colors.ink}"
    typography: "{typography.card-title}"

  empty-state-description:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body}"
---

<!-- MIT licensed source reference: https://opendesignmd.com/licenses/ -->

# How janasagar-cooperative.com should be designed

## Overview

JanaSagar should feel like a dependable, member-focused savings and credit cooperative: established, welcoming, locally relevant and financially responsible. Retain the calm fintech composition of the supplied Mercury reference — generous whitespace, clear hierarchy, rounded cards and measured page rhythm — while establishing a fresh green-and-blue cooperative identity.

The direction is **light, contemporary cooperative banking**. Mint and leaf green communicate the cooperative identity; soft sky blue supports clarity and trust. White and cool neutral surfaces keep information readable. Use medium green only for primary actions and readable links. Use blue for supporting actions, informational content and secondary highlights. Avoid deep green or dark blue as large section backgrounds, including the footer. Do not use orange as an interface brand accent; amber remains reserved for real warnings.

Use roughly 70% white/neutral surfaces, 20% green treatments and 10% blue treatments as a visual composition guide, not a strict pixel quota. Green should remain the leading brand hue. Keep solid saturated fills small; use pale tints for large surfaces. The theme is light-only.

The design must support both English and Nepali content. Load Noto Sans Devanagari as the default Nepali typeface and Inter for English/Latin content; the language rules in Typography are mandatory. Do not depend on Mercury's proprietary Arcadia fonts.

**Key Characteristics:**
- White navigation, an airy near-white canvas, mint-green and sky-blue accents.
- Medium-green primary actions; blue supporting actions are usually tinted or outlined rather than filled.
- Clear hierarchy, restrained borders, consistent 12–16px card corners and ample breathing space.
- Light mint-blue footer with dark text and accessible blue links.
- Authentic cooperative imagery and approved branding; no blanket colour filters.
- Preserve existing information architecture, layout, content and functional behaviour.

## Colors

### Brand & Accent

- **primary** (`{colors.primary}` — #27834F): Main CTA, active states and key links on white.
- **primary-strong** (`{colors.primary-strong}` — #216B43): Hover and readable green text on tinted surfaces.
- **primary-active** (`{colors.primary-active}` — #195B38): Pressed primary action.
- **green** (`{colors.green}` — #79C995): Light leaf-green decorative accent; never small text or white-text button fill.
- **green-soft** (`{colors.green-soft}` — #E1F4E7): Selected items, icon tiles and supporting panels.
- **green-mist** (`{colors.green-mist}` — #F1FAF4): Airy hero or large section surface.
- **secondary** (`{colors.secondary}` — #3275B3): Blue informational accents and secondary links on white.
- **secondary-strong** (`{colors.secondary-strong}` — #245D91): Readable blue text on pale blue surfaces.
- **blue** (`{colors.blue}` — #78B8E7): Sky-blue decorative accent; not small text.
- **blue-soft** (`{colors.blue-soft}` — #E8F3FC): Secondary actions, notice panels and loan/service accents.
- **blue-mist** (`{colors.blue-mist}` — #F3F8FD): Large informational surfaces and alternate sections.
- **on-primary** (`{colors.on-primary}` — #FFFFFF): White text on solid primary.
- **on-secondary** (`{colors.on-secondary}` — #FFFFFF): White text on solid secondary when a filled secondary is justified.

### Surfaces, Text & Borders

- **canvas** (`{colors.canvas}` — #F8FBFA): Default page background.
- **surface** (`{colors.surface}` — #FFFFFF): Cards, forms and tables.
- **surface-tint** (`{colors.surface-tint}` — #F0F7F6): Subtle cool neutral section background.
- **footer-surface** (`{colors.footer-surface}` — #EAF5F2): Light mint-blue footer; use ink and secondary-strong links.
- **footer-raised** (`{colors.footer-raised}` — #DDEEEA): Footer sub-band or subtle hover surface.
- **ink** (`{colors.ink}` — #20352F): Headings and primary body text.
- **ink-secondary** (`{colors.ink-secondary}` — #4D6565): Supporting text and metadata.
- **slate** (`{colors.slate}` — #526B73): Quiet metadata on light surfaces.
- **border** (`{colors.border}` — #DCE8E5): Decorative separators.
- **border-strong** (`{colors.border-strong}` — #B3CCC6): Emphasized decorative outlines.
- **control-border** (`{colors.control-border}` — #708A86): Interactive control boundaries.
- **focus** (`{colors.focus}` — #27834F): Keyboard focus ring on light surfaces.
- **overlay-dark** (`{colors.overlay-dark}` — #173C3A): Restricted inverse treatment for photo overlays or an existing inverse control only.
- **overlay-raised** (`{colors.overlay-raised}` — #26524F): Hover surface for existing inverse controls.
- **on-dark** (`{colors.on-dark}` — #F4FBFA): Light text on tested inverse surfaces.
- **fog** (`{colors.fog}` — #C1DEDA): Secondary text on tested inverse surfaces.
- **link-on-dark** (`{colors.link-on-dark}` — #C7E9FF): Accessible links on tested inverse surfaces.
- **warning** (`{colors.warning}` — #78530E): Important warning text.
- **warning-soft** (`{colors.warning-soft}` — #FFF5DE): Warning surface.
- **error** (`{colors.error}` — #B3261E): Error labels.
- **error-soft** (`{colors.error-soft}` — #FDECEA): Error background.
- **success** (`{colors.success}` — #216B43): Success labels.
- **success-soft** (`{colors.success-soft}` — #E6F4EC): Success background.
- **info** (`{colors.info}` — #245D91): Informational labels.
- **info-soft** (`{colors.info-soft}` — #E8F3FC): Informational background.
- **disabled-surface** (`{colors.disabled-surface}` — #E8EFED): Disabled control background.
- **disabled-ink** (`{colors.disabled-ink}` — #526B73): Disabled control label.

### Colour Usage Rules
- Use green for primary actions and selected navigation; blue supports information, reports, links and secondary actions. Never make two equally prominent filled CTAs compete within a section.
- Keep large backgrounds white, green-mist or blue-mist. Use `green` and `blue` only as decorative accents, not as white-text button fills or small text foregrounds.
- Use `ink` and `ink-secondary` for reading; `primary-strong` and `secondary-strong` for readable links on tints. Never put white text on pastel backgrounds.
- A subtle optional background transition from `green-mist` to `blue-mist` is acceptable in an existing hero or callout only, with text contrast verified across both ends; otherwise prefer flat fills.
- Semantic warning, error, success and info colours are not interchangeable with brand colours. Pair status with text and/or icon.
- Use `control-border` when a visible boundary is needed to identify a control; use `border` only for decorative separation.

## Typography — Nepali-first, bilingual and responsive

### Font family and language contract

- **Nepali / Devanagari:** `Noto Sans Devanagari` is the primary typeface, not an optional fallback. Use the same family for Nepali navigation, headings, notices, financial tables, buttons, forms, footer and admin content. Use the approved logo artwork unchanged, even if its lettering differs.
- **English / Latin:** `Inter` is the primary typeface for English content, with Noto Sans Devanagari as fallback. Do not mix decorative display fonts, serif fonts, legacy non-Unicode Nepali fonts (Preeti/Kantipur), or arbitrary system font choices per page. Legacy text must be converted to approved Unicode content separately, never via a visual font swap.
- Default document language should match the page (`lang="ne"` for Nepali-first pages; `lang="en"` for English pages). Mark actual language changes in mixed content with `lang="en"` or `lang="ne"` on the appropriate element. Use Nepali fallback for Devanagari in mixed strings. Maintain direction LTR for both scripts. Never force a different language or translate approved copy as part of styling.
- Use only 400 regular (reading), 500 medium (controls, labels), 600 semibold (headings), and 700 bold only for deliberate inline emphasis or an existing approved exceptional headline. Do not use 300 or ultra-thin weights; avoid 800/900, faux bold and artificial italics. Do not make all Nepali labels bold.
- Load actual font files once at the application root. Prefer the existing Next.js font integration, or local licensed WOFF2 assets if already supported. Use `font-display: swap`, valid Devanagari/Latin subsets as needed, and variable fonts where available; ensure Nepali glyphs are actually included. Use explicit CSS font-family variables and avoid duplicate remote requests, external CSS imports in each page, or font switching on hydration. Preload only necessary critical fonts. Verify fallback layout before font load, font file errors, and final glyph shaping. No runtime dependency on a third-party font CDN is required.
- Preserve conjuncts, matras and punctuation: no letter-spacing on Nepali (use normal/0); no text-transform, per-character animation, manual character slicing or `word-break: break-all` for Nepali. Keep normal font shaping; avoid `overflow: hidden` on text wrappers that clips glyphs. Natural wrapping takes precedence over visual line counts.
- Use normal paragraph breaks and semantic headings, not `<br>` inserted to force a particular desktop line. Use `overflow-wrap: anywhere` selectively for unbroken URLs or IDs; never split ordinary Nepali words artificially. Use tabular numerals for financial values where the selected font supports them; verify glyphs for both numeral systems.

### Semantic hierarchy and baseline

The YAML typography block defines desktop reference values (1280–1535 CSS px). The responsive table below overrides **font size only** at the named widths. Font weight and line-height remain constant, unless a documented accessibility or TV exception applies. All role names are semantic, not page-specific. A section heading may be an H2 and a card an H3, but use the actual semantic heading order independently of visual styling. Prefer one clear page-level H1; do not use extra H1 elements to obtain a larger font.

| Token | Desktop reference | Weight | Line height | Purpose |
|---|---:|---:|---:|---|
| `{typography.display}` | 52px | 600 | 1.4 | Homepage hero / primary campaign title |
| `{typography.heading-1}` | 42px | 600 | 1.4 | Inner page H1 / main page title |
| `{typography.section-heading}` | 36px | 600 | 1.4 | Main content section H2 |
| `{typography.heading-2}` | 28px | 600 | 1.45 | Subsection / detailed panel H3 |
| `{typography.card-title}` | 22px | 600 | 1.5 | Service, loan, savings, notice and report cards |
| `{typography.heading-3}` | 22px | 600 | 1.5 | Small subsection / nested heading |
| `{typography.lead}` | 24px | 400 | 1.65 | Introductory statement or quotation |
| `{typography.body-lg}` | 18px | 400 | 1.7 | Hero support, section introduction, featured copy |
| `{typography.body}` | 17px | 400 | 1.7 | Default paragraphs and long-form content |
| `{typography.body-sm}` | 15px | 400 | 1.65 | Secondary card copy; not key terms or rates |
| `{typography.ui}` | 16px | 500 | 1.5 | Buttons and general interactive labels |
| `{typography.ui-sm}` | 14px | 500 | 1.5 | Compact controls and filter labels |
| `{typography.nav}` | 16px | 500 | 1.5 | Navigation and dropdown link labels |
| `{typography.brand-title}` | 19px | 600 | 1.4 | Live text beside the approved logo |
| `{typography.brand-subtitle}` | 14px | 400 | 1.5 | Existing brand tagline / secondary name |
| `{typography.eyebrow}` | 14px | 600 | 1.5 | Short section label, not a heading |
| `{typography.caption}` | 14px | 400 | 1.6 | Image captions and dates / secondary metadata |
| `{typography.legal}` | 14px | 400 | 1.65 | Copyright, legal copy; no hidden terms |
| `{typography.form-label}` | 16px | 500 | 1.55 | Visible form labels |
| `{typography.form-value}` | 16px | 400 | 1.55 | Inputs, textareas and selects |
| `{typography.form-help}` | 14px | 400 | 1.6 | Help, error and validation copy |
| `{typography.footer-heading}` | 20px | 600 | 1.5 | Footer column titles |
| `{typography.footer-link}` | 16px | 400 | 1.65 | Footer navigation, address and contact info |
| `{typography.principle}` | 16px | 500 | 1.55 | Homepage floating principles list label |
| `{typography.principle-title}` | 24px | 600 | 1.5 | Full cooperative principle title on destination page |
| `{typography.stat}` | 60px | 600 | 1.35 | Verified institutional statistics |
| `{typography.rate}` | 34px | 600 | 1.4 | Featured interest rate or monetary figure |
| `{typography.table-heading}` | 15px | 600 | 1.55 | Financial table column / row heading |
| `{typography.table-value}` | 16px | 400 | 1.6 | Financial table data and numbers |
| `{typography.badge}` | 14px | 500 | 1.45 | Short category / status label |
| `{typography.announcement}` | 15px | 500 | 1.55 | Announcement bar / marquee |

### Mandatory responsive font-size matrix

All values are reference CSS pixels at a 16px default root; implement using rem (divide by 16). Columns are CSS viewport widths, not physical display pixels, device names, or device pixel ratios. Mobile-first media queries start at the lower bound of each column. Below 320px, use the first tier and allow natural reflow. Use the last column as a cap for ordinary web browsing, including 4K and ultrawide screens. Do not scale the entire document by screen width or user-agent detection. The matrix is authoritative; use the same role at every occurrence on every page, not arbitrary local size overrides.

| Typography token | 320–359 | 360–599 | 600–767 | 768–1023 | 1024–1279 | 1280–1535 | 1536–1919 | 1920–2559 | 2560+ |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `display` | 30 | 34 | 38 | 42 | 46 | 52 | 56 | 60 | 64 |
| `heading-1` | 28 | 30 | 34 | 36 | 38 | 42 | 44 | 48 | 52 |
| `section-heading` | 24 | 26 | 28 | 30 | 32 | 36 | 38 | 40 | 44 |
| `heading-2` | 22 | 22 | 24 | 24 | 26 | 28 | 30 | 32 | 34 |
| `card-title` | 18 | 20 | 20 | 20 | 22 | 22 | 24 | 24 | 26 |
| `heading-3` | 18 | 18 | 20 | 20 | 20 | 22 | 22 | 24 | 24 |
| `lead` | 18 | 18 | 20 | 20 | 22 | 24 | 24 | 26 | 28 |
| `body-lg` | 16 | 17 | 17 | 18 | 18 | 18 | 19 | 20 | 22 |
| `body` | 16 | 16 | 16 | 16 | 17 | 17 | 18 | 18 | 20 |
| `body-sm` | 14 | 14 | 14 | 14 | 15 | 15 | 15 | 16 | 17 |
| `ui` | 16 | 16 | 16 | 16 | 16 | 16 | 17 | 18 | 18 |
| `ui-sm` | 14 | 14 | 14 | 14 | 14 | 14 | 15 | 15 | 16 |
| `nav` | 16 | 16 | 16 | 16 | 16 | 16 | 17 | 18 | 18 |
| `brand-title` | 15 | 16 | 17 | 18 | 18 | 19 | 20 | 21 | 22 |
| `brand-subtitle` | 13 | 13 | 13 | 14 | 14 | 14 | 15 | 15 | 16 |
| `eyebrow` | 13 | 13 | 13 | 13 | 14 | 14 | 14 | 15 | 16 |
| `caption` | 13 | 14 | 14 | 14 | 14 | 14 | 15 | 15 | 16 |
| `legal` | 14 | 14 | 14 | 14 | 14 | 14 | 15 | 15 | 16 |
| `form-label` | 15 | 15 | 15 | 15 | 16 | 16 | 16 | 17 | 18 |
| `form-value` | 16 | 16 | 16 | 16 | 16 | 16 | 17 | 18 | 18 |
| `form-help` | 14 | 14 | 14 | 14 | 14 | 14 | 15 | 16 | 16 |
| `footer-heading` | 18 | 18 | 18 | 20 | 20 | 20 | 22 | 22 | 24 |
| `footer-link` | 15 | 15 | 15 | 16 | 16 | 16 | 17 | 18 | 18 |
| `principle` | 15 | 16 | 16 | 16 | 16 | 16 | 17 | 18 | 18 |
| `principle-title` | 20 | 20 | 22 | 22 | 24 | 24 | 26 | 28 | 30 |
| `stat` | 36 | 40 | 44 | 48 | 52 | 60 | 64 | 68 | 72 |
| `rate` | 24 | 26 | 28 | 30 | 32 | 34 | 36 | 38 | 40 |
| `table-heading` | 14 | 14 | 14 | 14 | 15 | 15 | 16 | 16 | 17 |
| `table-value` | 15 | 15 | 15 | 15 | 16 | 16 | 17 | 18 | 18 |
| `badge` | 13 | 13 | 13 | 13 | 14 | 14 | 14 | 15 | 16 |
| `announcement` | 14 | 14 | 14 | 15 | 15 | 15 | 16 | 16 | 17 |

### Type rhythm, line-length and consistency rules

- Main reading text never below 16px reference; forms also never below 16px. Metadata, compact badges and secondary captions may be 13–14px; legal content and financial conditions are at least 14px, and use body size when substantive. Do not reduce text to squeeze it into a card, nav, table or carousel.
- Nepali headings use 1.4–1.5 line-height, paragraphs 1.7, UI 1.5–1.55. Allow descenders and matras at every weight. Never use fixed text heights, negative line-height adjustments or negative tracking. Use unitless line-height. Text must grow at browser zoom and user text settings.
- Keep paragraphs to approximately 60–75 Latin characters per line or a visually comparable Nepali measure; `max-inline-size: 68ch` is a starting point, not a requirement for Devanagari. Use a reading wrapper around 44–48rem; hero copy 38–44rem, narrower on compact screens. Avoid full-width paragraphs on large monitors.
- Heading-to-copy gap: 8–12px inside cards; 12–16px for section headings; 16–24px after a hero headline. Paragraph-to-paragraph spacing 12–16px. Section introduction-to-grid gap 24–40px according to the geometry matrix. Avoid inconsistent manual margins.
- H1/H2 should be semibold, normal case; card titles and labels follow the tokens above. Use colour or medium weight for secondary emphasis rather than increasing size. Align cards by their layout grid, not by cropping titles. Do not line-clamp financial conditions, notices, principle descriptions, or key product names. Optional teaser truncation must have a visible link to the complete content.
- Use a single locale-aware number/date formatting strategy with the existing approved Nepali/English conventions; do not silently change Bikram Sambat dates to Gregorian, convert currencies, round approved interest rates, or alter numeral scripts. Keep number, unit and label together where possible; wrap long values instead of clipping.
- Text styling precedence: user browser settings/accessibility > language shaping and safe reflow > responsive semantic role > existing component geometry. Avoid inline font sizes, `!important`, ad-hoc Tailwind `text-[...]` overrides or per-page font declarations. Use the shared role class or central utilities.

### CSS reference — generated from the matrix

Use this reference as the source for central CSS variables or equivalent Tailwind theme utilities. It is not a demand to replace the repository's existing styling framework. Load font families at the root as described above; the family names below must match the registered font names or their generated variables. Role classes deliberately do not set color, margin or font-family; those come from the component, language and theme. Use existing aliases if needed. Do not use fixed root pixel sizes or disable browser text scaling.

```css
:root {
  /* Root font size is the user agent default; 1rem is normally 16px. */
  --font-ne: "Noto Sans Devanagari", Inter, sans-serif;
  --font-en: Inter, "Noto Sans Devanagari", sans-serif;
  --fs-display: 1.875rem;
  --fs-heading-1: 1.75rem;
  --fs-section-heading: 1.5rem;
  --fs-heading-2: 1.375rem;
  --fs-card-title: 1.125rem;
  --fs-heading-3: 1.125rem;
  --fs-lead: 1.125rem;
  --fs-body-lg: 1rem;
  --fs-body: 1rem;
  --fs-body-sm: 0.875rem;
  --fs-ui: 1rem;
  --fs-ui-sm: 0.875rem;
  --fs-nav: 1rem;
  --fs-brand-title: 0.9375rem;
  --fs-brand-subtitle: 0.8125rem;
  --fs-eyebrow: 0.8125rem;
  --fs-caption: 0.8125rem;
  --fs-legal: 0.875rem;
  --fs-form-label: 0.9375rem;
  --fs-form-value: 1rem;
  --fs-form-help: 0.875rem;
  --fs-footer-heading: 1.125rem;
  --fs-footer-link: 0.9375rem;
  --fs-principle: 0.9375rem;
  --fs-principle-title: 1.25rem;
  --fs-stat: 2.25rem;
  --fs-rate: 1.5rem;
  --fs-table-heading: 0.875rem;
  --fs-table-value: 0.9375rem;
  --fs-badge: 0.8125rem;
  --fs-announcement: 0.875rem;
}
@media (min-width: 22.5rem) {
  :root {
    --fs-display: 2.125rem;
    --fs-heading-1: 1.875rem;
    --fs-section-heading: 1.625rem;
    --fs-card-title: 1.25rem;
    --fs-body-lg: 1.0625rem;
    --fs-brand-title: 1rem;
    --fs-caption: 0.875rem;
    --fs-principle: 1rem;
    --fs-stat: 2.5rem;
    --fs-rate: 1.625rem;
  }
}
@media (min-width: 37.5rem) {
  :root {
    --fs-display: 2.375rem;
    --fs-heading-1: 2.125rem;
    --fs-section-heading: 1.75rem;
    --fs-heading-2: 1.5rem;
    --fs-heading-3: 1.25rem;
    --fs-lead: 1.25rem;
    --fs-brand-title: 1.0625rem;
    --fs-principle-title: 1.375rem;
    --fs-stat: 2.75rem;
    --fs-rate: 1.75rem;
  }
}
@media (min-width: 48rem) {
  :root {
    --fs-display: 2.625rem;
    --fs-heading-1: 2.25rem;
    --fs-section-heading: 1.875rem;
    --fs-body-lg: 1.125rem;
    --fs-brand-title: 1.125rem;
    --fs-brand-subtitle: 0.875rem;
    --fs-footer-heading: 1.25rem;
    --fs-footer-link: 1rem;
    --fs-stat: 3rem;
    --fs-rate: 1.875rem;
    --fs-announcement: 0.9375rem;
  }
}
@media (min-width: 64rem) {
  :root {
    --fs-display: 2.875rem;
    --fs-heading-1: 2.375rem;
    --fs-section-heading: 2rem;
    --fs-heading-2: 1.625rem;
    --fs-card-title: 1.375rem;
    --fs-lead: 1.375rem;
    --fs-body: 1.0625rem;
    --fs-body-sm: 0.9375rem;
    --fs-eyebrow: 0.875rem;
    --fs-form-label: 1rem;
    --fs-principle-title: 1.5rem;
    --fs-stat: 3.25rem;
    --fs-rate: 2rem;
    --fs-table-heading: 0.9375rem;
    --fs-table-value: 1rem;
    --fs-badge: 0.875rem;
  }
}
@media (min-width: 80rem) {
  :root {
    --fs-display: 3.25rem;
    --fs-heading-1: 2.625rem;
    --fs-section-heading: 2.25rem;
    --fs-heading-2: 1.75rem;
    --fs-heading-3: 1.375rem;
    --fs-lead: 1.5rem;
    --fs-brand-title: 1.1875rem;
    --fs-stat: 3.75rem;
    --fs-rate: 2.125rem;
  }
}
@media (min-width: 96rem) {
  :root {
    --fs-display: 3.5rem;
    --fs-heading-1: 2.75rem;
    --fs-section-heading: 2.375rem;
    --fs-heading-2: 1.875rem;
    --fs-card-title: 1.5rem;
    --fs-body-lg: 1.1875rem;
    --fs-body: 1.125rem;
    --fs-ui: 1.0625rem;
    --fs-ui-sm: 0.9375rem;
    --fs-nav: 1.0625rem;
    --fs-brand-title: 1.25rem;
    --fs-brand-subtitle: 0.9375rem;
    --fs-caption: 0.9375rem;
    --fs-legal: 0.9375rem;
    --fs-form-value: 1.0625rem;
    --fs-form-help: 0.9375rem;
    --fs-footer-heading: 1.375rem;
    --fs-footer-link: 1.0625rem;
    --fs-principle: 1.0625rem;
    --fs-principle-title: 1.625rem;
    --fs-stat: 4rem;
    --fs-rate: 2.25rem;
    --fs-table-heading: 1rem;
    --fs-table-value: 1.0625rem;
    --fs-announcement: 1rem;
  }
}
@media (min-width: 120rem) {
  :root {
    --fs-display: 3.75rem;
    --fs-heading-1: 3rem;
    --fs-section-heading: 2.5rem;
    --fs-heading-2: 2rem;
    --fs-heading-3: 1.5rem;
    --fs-lead: 1.625rem;
    --fs-body-lg: 1.25rem;
    --fs-body-sm: 1rem;
    --fs-ui: 1.125rem;
    --fs-nav: 1.125rem;
    --fs-brand-title: 1.3125rem;
    --fs-eyebrow: 0.9375rem;
    --fs-form-label: 1.0625rem;
    --fs-form-value: 1.125rem;
    --fs-form-help: 1rem;
    --fs-footer-link: 1.125rem;
    --fs-principle: 1.125rem;
    --fs-principle-title: 1.75rem;
    --fs-stat: 4.25rem;
    --fs-rate: 2.375rem;
    --fs-table-value: 1.125rem;
    --fs-badge: 0.9375rem;
  }
}
@media (min-width: 160rem) {
  :root {
    --fs-display: 4rem;
    --fs-heading-1: 3.25rem;
    --fs-section-heading: 2.75rem;
    --fs-heading-2: 2.125rem;
    --fs-card-title: 1.625rem;
    --fs-lead: 1.75rem;
    --fs-body-lg: 1.375rem;
    --fs-body: 1.25rem;
    --fs-body-sm: 1.0625rem;
    --fs-ui-sm: 1rem;
    --fs-brand-title: 1.375rem;
    --fs-brand-subtitle: 1rem;
    --fs-eyebrow: 1rem;
    --fs-caption: 1rem;
    --fs-legal: 1rem;
    --fs-form-label: 1.125rem;
    --fs-footer-heading: 1.5rem;
    --fs-principle-title: 1.875rem;
    --fs-stat: 4.5rem;
    --fs-rate: 2.5rem;
    --fs-table-heading: 1.0625rem;
    --fs-badge: 1rem;
    --fs-announcement: 1.0625rem;
  }
}
html { font-size: 100%; color-scheme: light; }
body { font-family: var(--font-ne); font-size: var(--fs-body); font-weight: 400; line-height: 1.7; }
:lang(ne) { font-family: var(--font-ne); letter-spacing: normal; }
:lang(en) { font-family: var(--font-en); }
button, input, select, textarea { font-family: inherit; }
/* Role classes: use existing equivalents rather than introducing duplicate markup. */
.type-display { font-size: var(--fs-display); font-weight: 600; line-height: 1.4; }
.type-heading-1 { font-size: var(--fs-heading-1); font-weight: 600; line-height: 1.4; }
.type-section-heading { font-size: var(--fs-section-heading); font-weight: 600; line-height: 1.4; }
.type-heading-2 { font-size: var(--fs-heading-2); font-weight: 600; line-height: 1.45; }
.type-card-title { font-size: var(--fs-card-title); font-weight: 600; line-height: 1.5; }
.type-heading-3 { font-size: var(--fs-heading-3); font-weight: 600; line-height: 1.5; }
.type-lead { font-size: var(--fs-lead); font-weight: 400; line-height: 1.65; }
.type-body-lg { font-size: var(--fs-body-lg); font-weight: 400; line-height: 1.7; }
.type-body { font-size: var(--fs-body); font-weight: 400; line-height: 1.7; }
.type-body-sm { font-size: var(--fs-body-sm); font-weight: 400; line-height: 1.65; }
.type-ui { font-size: var(--fs-ui); font-weight: 500; line-height: 1.5; }
.type-ui-sm { font-size: var(--fs-ui-sm); font-weight: 500; line-height: 1.5; }
.type-nav { font-size: var(--fs-nav); font-weight: 500; line-height: 1.5; }
.type-brand-title { font-size: var(--fs-brand-title); font-weight: 600; line-height: 1.4; }
.type-brand-subtitle { font-size: var(--fs-brand-subtitle); font-weight: 400; line-height: 1.5; }
.type-eyebrow { font-size: var(--fs-eyebrow); font-weight: 600; line-height: 1.5; }
.type-caption { font-size: var(--fs-caption); font-weight: 400; line-height: 1.6; }
.type-legal { font-size: var(--fs-legal); font-weight: 400; line-height: 1.65; }
.type-form-label { font-size: var(--fs-form-label); font-weight: 500; line-height: 1.55; }
.type-form-value { font-size: var(--fs-form-value); font-weight: 400; line-height: 1.55; }
.type-form-help { font-size: var(--fs-form-help); font-weight: 400; line-height: 1.6; }
.type-footer-heading { font-size: var(--fs-footer-heading); font-weight: 600; line-height: 1.5; }
.type-footer-link { font-size: var(--fs-footer-link); font-weight: 400; line-height: 1.65; }
.type-principle { font-size: var(--fs-principle); font-weight: 500; line-height: 1.55; }
.type-principle-title { font-size: var(--fs-principle-title); font-weight: 600; line-height: 1.5; }
.type-stat { font-size: var(--fs-stat); font-weight: 600; line-height: 1.35; }
.type-rate { font-size: var(--fs-rate); font-weight: 600; line-height: 1.4; }
.type-table-heading { font-size: var(--fs-table-heading); font-weight: 600; line-height: 1.55; }
.type-table-value { font-size: var(--fs-table-value); font-weight: 400; line-height: 1.6; }
.type-badge { font-size: var(--fs-badge); font-weight: 500; line-height: 1.45; }
.type-announcement { font-size: var(--fs-announcement); font-weight: 500; line-height: 1.55; }
```

## Layout — responsive geometry and spacing

### Spacing and alignment

- Use an 8px rhythm with 4px subdivisions. Preserve the original spacing tokens (`xs` 8, `sm` 12, `md` 16, `lg` 20, `xl` 24, `xxl` 32, `huge` 40, `section` 80, `section-lg` 128). Component padding and section gaps follow the responsive geometry table. Implement in rem for text-related spacing.
- Align each page's header, hero copy, sections, card grids and footer content to a shared centered container. Full-bleed backgrounds and approved hero photography may extend to the viewport; the content does not. Use `box-sizing: border-box`; reserve horizontal gutters on both sides. Avoid nested duplicate gutters.
- Container maximum is the content wrapper's total border-box width including its horizontal padding. Use `width:100%; max-inline-size:var(--container-max); margin-inline:auto; padding-inline:var(--gutter)`. For article copy use a nested reading measure; for data tables use the entire available container. Maintain consistent alignment across pages.
- No device-specific sniffing; use CSS viewport and container width. Breakpoints are the same as the typography matrix (min-width 22.5, 37.5, 48, 64, 80, 96, 120, 160rem). Height, pointer capabilities, reduced motion and orientation are separate concerns. Use container queries or intrinsic grid when an embedded component is narrower than the viewport tier.

### Device and viewport strategy

| Tier | CSS viewport width | Representative use | Navigation | Standard cards | Footer |
|---|---|---|---|---|---|
| XS | 320–359 | Compact phone / 400% reflow | Menu | 1 | 1 |
| S | 360–599 | Mainstream phones | Menu | 1 | 1–2 if labels fit |
| M | 600–767 | Large phones / small tablets | Menu | 1–2 | 2 |
| T | 768–1023 | Tablets / portrait | Menu | 2 | 2 |
| L | 1024–1279 | Laptop / tablet landscape | Menu until labels fit | 2–3 | 2–3 |
| D | 1280–1535 | Standard desktop | Full if it fits | 3 | 3–4 |
| XL | 1536–1919 | Larger desktop | Full if it fits | 3 | 3–4 |
| FHD | 1920–2559 | Full HD / wide browser | Full if it fits | 3 | 3–4 |
| UHD | 2560+ | QHD / 4K / ultrawide / TV browser | Full if it fits | 3 | 3–4 |

Column counts are upper bounds for the existing section structure, not authorization to add or reorder cards. A two-column design remains two columns; use fewer when content or translated labels require it. Maintain an approximately 16rem minimum card content box (including padding if card widths are specified); avoid accidental overflow at 320px. Do not turn every grid into four or five columns on wide displays.

### Responsive geometry matrix (reference CSS px)

| Element / token | XS | S | M | T | L | D | XL | FHD | UHD |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Container max width | 100% | 100% | 100% | 100% | 1120 | 1200 | 1320 | 1440 | 1600 |
| Horizontal gutter | 12 | 16 | 24 | 28 | 32 | 32 | 40 | 48 | 64 |
| Standard section vertical padding (each edge) | 36 | 44 | 48 | 56 | 64 | 80 | 88 | 96 | 112 |
| Large feature section vertical padding | 44 | 56 | 64 | 72 | 88 | 104 | 112 | 128 | 144 |
| Grid gap | 12 | 16 | 16 | 20 | 24 | 24 | 28 | 32 | 36 |
| Card internal padding | 16 | 20 | 20 | 24 | 24 | 32 | 32 | 36 | 40 |
| Section heading to content gap | 20 | 24 | 24 | 28 | 32 | 32 | 36 | 40 | 40 |
| Nav main row min-height | 64 | 64 | 68 | 68 | 72 | 72 | 76 | 80 | 88 |
| Logo mark target height (max, excluding text) | 34 | 38 | 40 | 42 | 44 | 44 | 48 | 52 | 56 |
| Header row vertical padding (each edge) | 8 | 8 | 10 | 10 | 12 | 12 | 12 | 14 | 16 |
| Nav link min-height | 44 | 44 | 44 | 44 | 44 | 44 | 44 | 48 | 48 |
| Primary / secondary action min-height | 44 | 44 | 44 | 44 | 44 | 44 | 48 | 48 | 52 |
| Input / select min-height | 48 | 48 | 48 | 48 | 48 | 48 | 52 | 52 | 56 |
| Icon-only control target | 44 | 44 | 44 | 44 | 44 | 44 | 48 | 48 | 52 |
| Standard icon visual size | 20 | 20 | 20 | 22 | 22 | 24 | 24 | 24 | 28 |
| Icon tile outer size | 40 | 44 | 44 | 48 | 48 | 48 | 52 | 56 | 60 |
| Financial table row min-height | 48 | 48 | 48 | 48 | 48 | 52 | 52 | 56 | 60 |
| Footer column gap | 20 | 24 | 24 | 28 | 32 | 32 | 36 | 40 | 48 |

All dimensions are minimums or targets, not fixed heights for text. Where a fixed reference appears in YAML or an earlier component description, this matrix and safe content reflow take precedence. Logo target height is an upper bound, not a demand to upscale a low-resolution asset. Buttons need 12–20px inline padding on compact phones and 20–24px on desktop, with wrapping and sufficient block padding. Compact chips may be visually 32px, but ensure their actual hit targets and spacing meet the 44px product target on touch, ideally for all pointer types. Controls must grow when text wraps.

### Responsive reflow and media

- Use `min-width: 0` on flexible grid/flex children; use `minmax(0, 1fr)` tracks or intrinsic grid with a minimum clamped to available width. Do not set `overflow-x: hidden` on the whole page to conceal bugs. At 320px, all content should fit with normal page scrolling, except legitimate locally scrollable wide content such as data tables.
- Keep hero split layouts side-by-side only when both panes have room; stack in existing semantic order on narrow screens. Do not force hero to `100vh`, a fixed pixel height, or crop important content. Use intrinsic height and responsive media aspect ratio; optional `svh` only for an existing intentional viewport hero with content overflow handled. Landscape phones may have little height; keep controls reachable.
- Use responsive image `sizes`/`srcset` or existing optimized image component; set intrinsic aspect ratio to prevent layout shifts. Prefer 16:9 or existing approved hero crop, 4:3 or existing consistent card photo crops, `object-fit: cover` for photography only when no important subject is lost, `contain` for logos, documents and charts. Do not recolor official photographs or logos. Preserve current carousel image assets and control behavior. Avoid loading 4K photos on small screens; use higher-resolution sources for large screens where available.
- Respect safe-area insets where relevant for sticky header, mobile menu and fixed controls. Account for actual header height when scrolling to anchors (`scroll-margin-block-start` or `scroll-padding-block-start`); keep existing anchor IDs and link targets. Ensure focused controls are never hidden by sticky elements. Avoid overlapping the homepage floating principles list with hero copy or controls.
- Support portrait and landscape, touch, mouse, keyboard, stylus and zoom. Enable hover-only enhancements only with `(hover: hover) and (pointer: fine)`; no essential action can depend on hover. Keep existing navigation interaction. Menu collapse is driven by fit, not by a requirement to show desktop navigation at exactly 1280px.
- At ordinary desktop, 1080p, 1440p, 4K and ultrawide widths, keep content centered and capped by the table rather than expanding indefinitely. Do not infer CSS viewport size from monitor resolution or DPI. Browser zoom and OS display scaling must work without changes to layout logic.

### TV and distant-viewing conditions

A TV browser may expose 1280, 1920, 3840 or another CSS viewport depending on scaling. Resolution alone does not indicate viewing distance. The standard responsive site remains the default even on large screens. Do not automatically switch to a TV UI, change page content, introduce a route, or force fullscreen.

If the cooperative explicitly requests a lobby display / distant-viewing mode, use an opt-in presentation styling layer, not a replacement for the website. Starting reference sizes for a 1080-CSS-pixel-tall display viewed at distance: hero 64–76px, page titles 52–60px, section titles 40–48px, body and labels 24–28px, controls 56–64px high. These are product targets, not a guaranteed viewing-distance standard; test on the actual screen from the intended distance. Cap line lengths and keep essential data visible. Preserve all text and content, avoid auto-scrolling notices that cannot be paused, and provide clear directional focus if a remote-control browser is used. Do not build remote support or a new presentation mode without explicit scope approval. Standard web typography must not be enlarged globally for a hypothetical TV.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 — Flat | Canvas or surface fill; no shadow | Page background, simple content areas |
| 1 — Soft border | Fine `1px` border with a very subtle shadow if needed | Service cards, forms and summary panels |
| 2 — Lifted | Soft, low-opacity shadow and clear surface contrast | Featured service card, dropdown and important summary panel |

Depth should remain restrained. Cards are distinguished primarily by surface colour, border and spacing. Avoid heavy drop shadows, glossy effects and excessive blur.

### Decorative Depth
Use small leaf-green or sky-blue geometric details only when they support the content; prefer flat surfaces and avoid ornamental gradients. Do not recreate Mercury's glowing night-world artwork. Keep financial information and calls to action more prominent than decoration.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---:|---|
| `{rounded.none}` | 0px | Full-width section bands and simple table edges |
| `{rounded.xs}` | 4px | Tiny tags and compact status markers |
| `{rounded.sm}` | 8px | Small controls, selects and image details |
| `{rounded.md}` | 12px | Standard feature cards, panels and content blocks |
| `{rounded.lg}` | 16px | Larger cards and media frames |
| `{rounded.xl}` | 24px | Large callouts and prominent form shells |
| `{rounded.pill}` | 40px | Primary and secondary action buttons |
| `{rounded.full}` | 9999px | Circular icon buttons and switches |

### Photography Geometry
Use consistent 12–16px corners for photographs and illustrations. Avoid mixing many unrelated image shapes. Keep logos and official marks in their original proportions; do not recolour or redraw the cooperative logo without an approved brand asset.

## Components

> Document the default visual state here. Add variants as separate component entries when the implementation needs them.

### Navigation

**`nav-bar`**: a white navigation bar with 72px reference minimum row height and responsive padding from the geometry matrix and a fine bottom border. Place the cooperative logo/wordmark on the left, primary navigation in the centre and one prominent green CTA on the right. On scroll, keep the bar readable and avoid an oversized shadow.

**`nav-link`**: transparent pills with a 44px minimum interactive height using `{colors.ink-secondary}` and `{typography.nav}`. The active route may use a pale-green fill and strong-green text. Use clear dropdown indicators where required.

### Buttons

**`button-primary`**: a solid JanaSagar green capsule with white text, 44px reference minimum height and 20px desktop horizontal padding. Use for the principal action such as membership enquiry, contact or a key service action.

**`button-primary-hover`**: the darker green hover/pressed state. Provide a visible keyboard focus ring using `{colors.focus}`.

**`button-secondary`**: a pale-blue capsule with strong-blue text. Use for a secondary action or a highlighted but non-primary route.

**`button-tint-green`**: a pale-green capsule with ink text. Use for low-emphasis actions on light surfaces.

**`button-tint-blue`**: a pale-blue capsule with strong-blue text. Use sparingly for supporting actions, not alongside multiple competing primary buttons.

**`button-outline`**: a white capsule with an accessible control border and ink label. Use when a secondary action needs a clear boundary without a filled accent.

**`button-small`**: a 32px compact pale-green pill for small controls such as filters or “View details”. Maintain adequate touch area when used on mobile.

**`button-icon-round`**: a circular pale-green icon control with a strong-green icon. Always provide an accessible label for icon-only controls.

### Inputs & Forms

**`text-input`**: a white field with a 48px reference minimum height, `{typography.form-value}` and 16px horizontal padding, 12px corners and an accessible `{colors.control-border}` boundary. Use visible labels above fields rather than relying only on placeholders. Include clear focus, error and disabled states.

**`email-capture`**: a white rounded form shell containing an input and a green primary button. On narrow screens, stack the input and button with full width.

**Form guidance**: Use clear labels and concise help text. Show validation messages next to the relevant field. Use the semantic error colour, paired with text and an icon; never use brand green or blue for errors.

**`toggle-switch`**: a green active switch with a clearly visible inactive state and an associated text label. Do not use it for high-consequence financial consent without an explicit confirmation step.

### Cards & Containers

**`feature-card-green`**: pale-green fill, 12px corners and 32px padding. Use for savings and member-benefit highlights. Titles use `{typography.card-title}` in ink; standard descriptions use `{typography.body}` in secondary ink.

**`feature-card-blue`**: pale-blue fill, 12px corners and 32px padding. Use for loan highlights, reports, informational notices or secondary feature callouts. Do not use this treatment for every card.

**`feature-card-white`**: white surface with a fine border, 12px corners and 32px padding. Use for general informational cards and content that needs a neutral presentation.

**`financial-summary-card`**: white card with a fine border and 16px corners. Present one clearly labelled metric or financial summary at a time. Only display verified figures supplied by the cooperative; never invent balances, rates or performance statistics.

**`pricing-card`**: pale neutral wrapper with a fine border and rounded corners. Adapt for savings-plan or loan-product comparisons only when verified terms are available. Make fees, rates, eligibility and conditions easy to find.

**`pricing-tier-column`**: white inner panel with a clear scheme name, concise summary, verified figures, conditions and a relevant action. Avoid implying that a rate or benefit is guaranteed unless the cooperative has confirmed it.

**`notice-card`**: pale-green panel for routine cooperative announcements (use `notice-card-info` for informational blue variants). Include a heading, publication date and a direct link to the full notice. Use `notice-card-important` with a warning label and icon only for notices that genuinely need attention.

**`accordion-row`**: full-width row with a leading label, optional icon, trailing chevron, 12px vertical padding and a fine border between rows. Use for FAQs, document lists and detailed service conditions.

### Signature Components

**`eyebrow-label`**: short, sentence-case or uppercase label in strong green and `{typography.eyebrow}`. Use above section titles, not as a replacement for headings.

**`stat-block`**: a prominent `{typography.stat}` figure in ink with a concise supporting caption. Use only for verified cooperative statistics and explain the time period or source when relevant.

**`quote-block`**: a readable member or institutional statement in `{typography.lead}` with attribution below. Use real approved quotations only; do not fabricate testimonials.

**`logo-strip`**: a restrained row of verified partner or affiliation marks. Preserve each logo's approved artwork and use a consistent visual height.

**`site-footer`**: a light mint-blue footer with readable dark text, multi-column navigation, contact information and legal links. Keep the cooperative's official name and contact details accurate. Use `{colors.secondary-strong}` for interactive links and `{colors.ink-secondary}` for secondary text. Keep legal fine print separate from normal footer navigation.

## Cooperative-Specific Content Patterns

### Savings and Loan Service Cards
- Give each service a clear name, short description, simple icon or relevant image, and a “Learn more” action.
- Keep savings and loan categories visually distinct through content and labels, not colour alone.
- Explain eligibility, required documents, fees, rates and terms only from information officially approved by the cooperative.
- Avoid promotional claims such as “lowest interest” or “guaranteed approval” unless substantiated and authorized.

### Interest Rates and Financial Tables
- Use aligned columns, clear headings, sufficient row height and readable numeric formatting.
- Identify the effective date and any conditions that apply to displayed rates.
- On mobile, provide a readable stacked layout or contained horizontal scrolling.
- Do not omit footnotes, eligibility criteria or calculation conditions when simplifying a table.

### Notices and Reports
- Show title, date, category and a clear action to open or download the complete notice/report.
- Distinguish urgent notices from routine updates with text labels and modest colour accents.
- Keep annual reports and official documents easy to locate and accessible by keyboard.

### Trust and Institutional Information
- Use dedicated sections for the cooperative's introduction, governance, leadership, mission, vision, member services and official documents when those materials are provided.
- Use authentic photographs and approved names/titles. Do not generate fictitious directors, registration details, awards, statistics or testimonials.

## Page-Level Theme Application

| Area | Treatment |
|---|---|
| Header / navigation | White background, ink labels, active route in pale green with dark green text, medium-green main CTA. Preserve logo, nav positions and dropdown behaviour. |
| Homepage hero / carousel | Preserve existing slides, imagery, content and controls. Use existing layout with green actions, white or green-mist surface where available, and a contrast-tested dark overlay only where text sits on photos. |
| Homepage floating principles list | Preserve current placement, dimensions, list order, short Nepali labels and link targets. Use white rows, dark text, a pale-green hover/focus treatment and a green icon. No new layout, carousel or redundant cards. |
| Savings and loan services | White cards with green icon tiles and restrained borders; use green mist for savings and blue soft for loans or informational highlights. Do not change rates, conditions, links or images. |
| Rates and financial tables | Pale-green or pale-blue headers, ink numbers, neutral rows, thin dividers and clear labels. Keep warning and overdue statuses semantic. |
| Notices and cooperative principles | Neutral cards, blue informational links, green principle accents and visible focus. Keep every existing hash anchor, full principle text and deep-link interaction intact. Important notices may use amber with a label. |
| Contact / forms | White surfaces, dark labels, accessible control borders, medium-green submit button; retain map styling and functionality. |
| Footer | Light mint-blue surface, ink text, blue links and a subtle divider. Keep existing contact, legal and navigation information. |

For any existing page not listed, apply the same tokens to its current components rather than creating a new design or changing the content hierarchy.

## Component-level typography and responsive implementation contract

Use the following mapping throughout the existing public site. These rules refine the earlier component definitions: visual typography tokens are centralized; responsive geometry is inherited; no new UI, page, navigation item or content is implied by a row in this specification. Where a component does not exist, treat its row as a future design reference only.

| Existing UI element / text | Required typography | Layout and interaction rule |
|---|---|---|
| Header logo mark | Asset, not font | Preserve approved artwork and aspect ratio; `object-fit: contain`; use geometry target; do not crop embedded name or redraw. |
| Logo-side cooperative name / tagline | `brand-title` / `brand-subtitle` | Only if live text already exists; prevent duplication of text embedded in logo; allow wrapping; never shrink it below matrix. |
| Top utility bar, announcement or slogan | `announcement`, `ui-sm` for actions | Keep text readable and allow multiple lines at small widths; if moving, pause and offer reduced-motion static content. |
| Header navigation / dropdown / mobile drawer | `nav` | Current page indicated by more than colour; preserve dropdowns and links, keyboard and Escape support; switch to compact menu before collision. |
| Header primary CTA / all primary buttons | `ui` | One primary action per cluster; allow wrapping; no fixed width that clips Nepali. |
| Breadcrumb and back navigation | `ui-sm` | Wrap; long current page title may wrap; preserve destination and link semantics. |
| Home hero / carousel title | `display` | Existing composition and content; allow line wrap with reserved space for controls; never shrink to fit one slide. |
| Hero intro / supporting paragraph | `body-lg` | Constrain reading measure; use image overlay only when required for contrast; keep CTAs separate. |
| Inner page hero / page header | `heading-1` | Consistent H1 across all interior pages; avoid changing hero layout; subtitle `body-lg`. |
| Main section header and introduction | `section-heading` / `body-lg` | Same sizes and section rhythm across pages; optional eyebrow `eyebrow`. |
| Subsection and minor heading | `heading-2` / `heading-3` | Preserve semantic nesting; use only for the corresponding hierarchy, not arbitrary size. |
| Savings / loan / general service card | `card-title`, `body`, `ui` | Clear hierarchy; use 12–16px radius, consistent image crop and responsive card padding. Rates remain `rate` where featured. |
| Card metadata, category and status | `caption`, `badge` | Support multi-line labels; text and icon for status; warning only for actual warnings. |
| Floating homepage principles list | `principle` | Preserve original list, short Nepali labels, order, placement intent, width and links. Use intrinsic height and allow necessary safe responsive adjustments; no duplicates, redesign or carousel. |
| Full cooperative principle heading / detail | `principle-title` / `body` | Keep full content, exact anchor IDs and deep-link destinations. Do not abbreviate the long text. |
| Notice / report card and detail | `card-title`, `caption`, `body` | Title, date and open/download action remain visible. Details use article hierarchy; no clipping important content. |
| News / event / gallery titles and captions | `card-title`, `caption` | Preserve genuine images and labels; consistent thumbnails; no text baked into newly generated assets. |
| Statistics, percentages and key financial figures | `stat` or `rate`; label `body-sm` or `body` | Use verified values only; preserve approved precision, units and dates; never use display typography for every table number. |
| Financial table heading / cell / footnote | `table-heading`, `table-value`, `legal` | Align numbers on inline end; left-align Nepali labels; visible header and correct column associations. Keep footnotes visible. |
| FAQ / accordion / tabs / filters | `ui`, `ui-sm` for compact filter | Expanded body `body`; use semantic state and visible focus; tab lists wrap or scroll locally. |
| Forms, labels, placeholders and errors | `form-label`, `form-value`, `form-help` | Labels always visible; fields min 48px reference; placeholder not a label; error and help wrap. |
| Calculators or member tools, if present | `form-value`, `form-label`, `rate`, `body` | Responsive form grid; keep formula, calculation logic and approved financial terms unchanged. |
| Contact info, office cards and map controls | `card-title`, `body`, `ui` | Address and phone wrap; preserve existing map and contact behaviour; no change to API keys. |
| Dialog, dropdown, toast and empty/loading states | `heading-2` or `card-title`, `body`, `ui` | Dialog body scrolls internally when necessary; actions visible; keyboard focus returns to trigger. No changes to underlying workflows. |
| Footer brand block / headings / links / legal | `brand-title`, `footer-heading`, `footer-link`, `legal` | Light footer, same approved logo and details; no shrinking legal or contact information. |
| Existing admin dashboard, if in scope | `heading-1`, `section-heading`, `table-value`, `form-value`, `ui` | Reuse fonts and legible density without changing data, auth, forms or CRUD logic. Do not restyle admin beyond the approved migration scope. |

### Header, logo and navigation details

- Maintain the existing header architecture (utility bar, logo, nav, CTA, dropdown, mobile drawer as actually present). Align content to the shared grid. The geometry matrix governs the main row; utility bars are independent and grow with copy. Do not force a fixed overall header height or remove existing content to meet a target.
- Prefer a scalable approved SVG or properly sized raster logo. Preserve existing favicon separately; do not recolor, trace or replace either. Keep a small 8–12px visual gap between logo and live text, with sufficient clear space. If the existing lockup is a single image, scale it proportionally and allow available width; don't recreate it with arbitrary type.
- Desktop nav links should be medium weight and have consistent inline spacing (8–16px padding depending on fit), with one subtle active state. Do not use 12px type, compress letter spacing, or hide individual links just to fit. If required, collapse to the existing menu. On mobile, full-width menu rows and accessible controls; drawer/panel must scroll independently if taller than viewport. Preserve current route and focus management.

### Hero, section headers and floating list

- Homepage hero is the single primary display hierarchy; other pages use the inner H1 token. Keep the existing image composition, slides, order, overlay, CTAs and functional behavior. Only adjust text size, wrapping, spacing and contrast to avoid collision. Use the same hero role for every carousel slide, not individual slide-specific font overrides. Carousel arrows/pagination have at least the interactive targets in the matrix; preserve pause/play and keyboard controls.
- Main section titles on all pages use `section-heading`; card titles use `card-title`, not H1/display sizing. Maintain current left/center alignment pattern unless correction is necessary to avoid readability issues. A paragraph's width stays limited even on UHD screens.
- The existing homepage floating principles list must remain the existing component. Never move, reorder, shorten, duplicate, add tabs/cards or replace destinations. Keep its original positioning on layouts where it fits. On compact screens allow safe width, height and flow adjustments only where necessary to prevent overlap, clipping or overflow; if a material layout change is needed, document and seek approval. Long Nepali short-labels must wrap naturally. Destination headings use `principle-title`, body `body`; test every hash link after sticky header height changes.

### Footer and bottom-of-page areas

- Use the current footer sections, logo, links, approved addresses, phone numbers and legal information on `footer-surface`. Footer column headings use 600 weight, links 400, legal 400. No tiny 10–12px copyright or contact information. Use the shared container and responsive column counts; stack when required, with 20–48px column gaps according to the matrix.
- Keep real link destinations and contact actions intact. Use accessible blue links, clear focus and readable underlines where needed. Long email addresses can break safely; no clipped addresses or overlapping copyright. Footer padding follows standard section spacing; bottom legal row can use 16–24px vertical padding. Keep legal links reachable and use natural wrapping rather than truncation.

### Tables, forms, dialogs and state-specific UI

- Financial table header may use mint or blue tint; actual numbers stay ink and tabular where supported. Use real table markup and column headers; keep row heights as minimums. For overflow, contain horizontal scrolling in the table wrapper, provide a visible cue, preserve keyboard access and avoid clipping figures. A stacked mobile view must retain labels and all values. No change to calculation, dates, rates or business logic.
- Forms: `form-label` above fields, 6–8px gap, 16–24px field group gap; use `form-value` in selects/inputs/textareas and 16px minimum. Ensure multiline inputs expand and support IME/Unicode. Preserve validation, submission, loading and error handling. Error text has an associated label/description; do not make status depend solely on colour. Preserve accessible names for icons and use visible labels.
- Dialogs: fit within the viewport with approximately 12–24px safe gutters on small screens; max reading width typically 32–44rem for content dialogs, larger only for existing data dialogs. Use scrollable content, visible close control, keyboard focus and escape where appropriate. Do not invent dialog functionality. Toasts and alerts wrap, never cover crucial controls for long periods, and keep existing live announcements accessible.
- Existing icon assets should follow a consistent optical size and stroke family; do not replace approved iconography just for visual uniformity. Decorative icons are hidden from assistive technologies; icon-only buttons need accessible names. Use neutral loading, empty, disabled and error treatments, retaining layout space to reduce jumps. Keep existing states and logic.

## Implementation & Migration Contract

This file defines the visual target, not a request to rebuild the application. Apply the light green/blue theme and the responsive typography and geometry in small, reviewable changes. The new typography and layout rules are explicit scope; preserve the existing information architecture and workflows.

1. Inspect the existing theme configuration, global stylesheet, CSS custom properties, Tailwind configuration (if present), and reusable components. Identify hard-coded cyan, teal and orange interface colours, including hover, focus, gradients, shadows, icons and SVG fills; inventory all local font families, sizes, weights, fixed heights, width constraints, line clamps and breakpoint overrides. Do not globally replace arbitrary colours in photographs, approved logos or semantic status indicators.
2. Update central theme tokens first. Preserve existing variable names and component IDs until all consumers are migrated. Canonical replacements: `cyan → blue`, `cyan-soft → blue-soft`, `cyan-mist → blue-mist`, `orange-soft → blue-soft`, `sage-soft → blue-soft`. Legacy inverse tokens `deep-teal` and `deep-forest` map to `overlay-dark` only for compatibility; migrate section/footer backgrounds and their text colours together to light surfaces. Inspect each legacy accent use: primary actions must use green, informational accents blue, and semantic warnings stay amber. Do not blindly replace class names. The aliases are migration aids, not an additional palette.
3. Migrate shared navigation, buttons, cards, forms, tables, notices, footer and any other existing surface to the canonical semantic tokens. Use `primary-strong` on hover and `primary-active` on press; keep visible keyboard focus. Disabled controls must remain recognizable as disabled. Apply the responsive geometry and semantic role mapping without changing section order or functional structure. Allow safe reflow and sizing changes; do not redesign existing sections.
4. Preserve routes, hash anchors, navigation, carousel logic, notice links, APIs, database/schema, admin CRUD, forms, content, image assets and all existing business logic. Do not modify backend code or introduce unnecessary packages for typography/theme work. Reuse the existing font loader and styling stack; adding licensed local font files is allowed only when necessary to implement the approved font family. Do not replace the official logo or favicon without approved artwork.
5. Inspect all responsive tiers and the verification matrix below. Verify English and Nepali text, long labels, dropdowns, keyboard focus, form states, rate tables and homepage-to-principle links. Compare before/after screenshots to ensure the layout and content remain intact.
6. Run the repository's existing lint, type-check, build and relevant tests as available. Report any pre-existing failure separately; do not claim tests passed if they were not run. Do not commit unrelated changes.

### Full-stack implementation sequence and guardrails

1. Baseline: inspect routes, shared layout, actual rendered components, CSS/Tailwind config, font loading, breakpoints, existing desktop/mobile screenshots and application scripts. Record existing failing checks before changes if practical. The design document is not a substitute for inspecting the repo.
2. Central foundations: implement language-aware font loading at the root, CSS size variables, weight/leading roles, geometry tokens and palette. Keep the original YAML keys and legacy component IDs as compatibility contracts. The Markdown matrices are the authoritative responsive overrides; do not parse them at runtime. If a design-token importer supports only the original top-level schema, keep it unchanged and map roles in the stylesheet.
3. Shared components: migrate header/logo, navigation, hero, section headers, buttons, cards, forms, tables, footer, notices, modals and shared state UI. Ensure CSS works during server rendering and hydration; no `window.innerWidth` branching for first-render layout, no hydration mismatch, and no duplicate font loading. Prefer CSS and existing utility classes. Do not replace server components with client components solely for responsiveness.
4. Page pass: inspect each existing route and every template/state using the shared tokens. Remove superseded local font overrides, not business logic. Include home, about/governance, savings/loan, rates, notices/principles, reports, gallery/news, contact and any existing relevant pages. Actual route inventory must come from the repository, not this list.
5. Preserve data and deployment: leave API endpoints, validation schemas, data fetching/caching, authentication, authorization, D1 bindings/migrations, admin CRUD, form submission, environment variables, Cloudflare/Next.js configuration and build pipeline unchanged unless a separately approved requirement demands otherwise. Never expose secrets in screenshots/logs. Do not regenerate approved content or rewrite Nepali copy. No unrelated dependency upgrades or changes to the backend.
6. Verification and regression: run existing lint/type-check/build/tests using the package manager and commands actually declared in the project; test actual rendered layouts and functional links. Compare before/after screenshots and record intentional geometry changes. Do not claim passing checks or browser coverage that were not run. Report pre-existing issues separately. Do not commit unrelated files or generated artifacts.

### Acceptance Criteria
- Green leads across public pages; blue is clearly present as the supporting hue. Large surfaces and footer stay light. No obsolete orange or saturated cyan interface treatments remain unless approved in artwork or required for semantic states.
- No new navigation structure, floating list layout, hero design or content is introduced; responsive reflow and safe typography/geometry adjustments are permitted.
- No clipping, unreadable text, inaccessible controls or horizontal page overflow at narrow widths; financial tables may scroll inside their own region.
- All existing interactions and destinations behave as before. Primary and secondary buttons are visually distinct and consistent.
- The website looks like a trustworthy local financial institution, not a template with every component painted green or blue.
- All public pages use the same Nepali/English family assignment, weights, role sizes and responsive breakpoints. No arbitrary route-specific font-size overrides or accidental fallback fonts.
- No matra/conjunct clipping, mixed-language font mismatch, horizontal page overflow, collapsed controls, overlapping hero/list, illegible financial data or cropped approved logos. Test all existing interactive states and page-level content, not just the homepage.
- On FHD/UHD/ultrawide browsers the content remains centered and capped; ordinary TV browsers use standard responsive rules. A distant-viewing mode is not part of the migration unless explicitly approved.

### QA matrix — mandatory checks for implementation

| Test category | Minimum coverage / expected result |
|---|---|
| CSS viewport sizes | 320, 360, 390, 430, 600, 767, 768, 820, 1024, 1280, 1440, 1536, 1920, 2560 and 3840 widths; include just below/above major breakpoints. |
| Screen examples | 320×568, 390×844, 430×932, 844×390, 768×1024, 1024×768, 1366×768, 1440×900, 1920×1080, 2560×1440, 3840×2160 CSS test viewports; real hardware and OS scaling may expose different CSS sizes. |
| Browser coverage | Available Chromium, Firefox and Safari/WebKit; Android/iOS or responsive emulation if real devices unavailable. Explicitly distinguish emulated from physical tests. |
| Zoom / text settings | 200% text or page zoom; 400% browser zoom at a 1280px starting viewport (approximately 320 CSS px); user font size increase. Content and controls remain usable and reflow except legitimate locally scrollable tables. |
| Nepali rendering | Long approved names/headings and sample conjuncts such as “सहकारीका सिद्धान्तहरू”, “ऋण तथा बचत”, “सदस्यता”, “वित्तीय विवरण”, plus mixed Latin, digits, dates and currency symbols. Verify actual glyphs, not just computed font-family. |
| Font consistency | Inspect computed font size/weight/line-height for each role at each tier; check font loading and fallback, no duplicate requests, no synthetic weights or clipped marks. |
| Accessibility | Keyboard tab order, focus visible and not covered, touch targets, contrast, screen reader landmarks/labels, 200% zoom, text spacing overrides, reduced motion. |
| Functional regression | Existing links, all principle hashes, nav dropdown/drawer, carousel, notices, reports, contact/map, forms, admin features in scope; no backend/data changes. |
| Build | Repository's actual lint, type-check, build, tests and deployment compatibility checks, only where available. Report results and any blockers. |

Use the supplied reference screenshots/assets only if available in the repo; this file does not assert the website was visually or functionally tested.

## Accessibility & Interaction

Target WCAG 2.2 AA for the implemented website; this document is design guidance, not a conformance certification. Normal text contrast at least 4.5:1, large qualifying text at least 3:1 (prefer 4.5:1 for all reading text); essential non-text boundaries and focus indicators at least 3:1 against adjacent relevant colours. The project touch target is 44×44 CSS px where practicable, larger than the WCAG 2.2 AA minimum target-size criterion with its exceptions. Ensure text can resize to 200% without loss of content/function and reflow at 320 CSS px; test text spacing overrides (1.5× line-height, 2× paragraph spacing, 0.12em letter spacing, 0.16em word spacing) without content loss, while leaving authored Nepali tracking at normal. Do not disable pinch zoom or browser zoom. Respect reduced motion and prefer semantic native controls. Avoid accessibility overlays as a substitute for implementation.

- Maintain sufficient text/background contrast, especially for small labels and buttons.
- Provide visible keyboard focus states for links, buttons, menus, inputs and interactive cards.
- Use semantic headings in order and meaningful labels for all form controls.
- Ensure dropdowns and mobile menus work with keyboard and touch.
- Do not rely on colour alone for selected, error, success or urgent states.
- Focus: a 3px `{colors.focus}` outline with 3px offset on light surfaces (white on a tested inverse surface). Never remove it without a replacement.
- Text on `{colors.green-soft}` uses `{colors.primary-strong}` or ink; use `secondary-strong` on blue-soft. Do not use decorative green or sky blue as small-text foreground.
- Motion: provide a user-operable pause/stop mechanism for nonessential persistent auto-moving content; `prefers-reduced-motion` must also disable marquee and auto-advance. Pause on hover and keyboard focus where applicable; avoid automatic resumption after an explicit pause.
- Theme: light only. Declare `color-scheme: light` so form controls and scrollbars match.
- Respect reduced-motion preferences; animations should be brief and non-essential.


### Verified Token Contrast

Ratios below are calculated for the exact solid sRGB colours in this file. Aim for at least 4.5:1 for normal text and 3:1 for essential control boundaries and focus indicators. This is a token-level check, not a claim that the live website passes accessibility testing. Retest rendered states, overlays, photographs and adjacent surfaces.

| Foreground | Background | Contrast | Target |
|---|---|---:|---:|
| `on-primary` | `primary` | 4.72:1 | 4.5:1 |
| `on-primary` | `primary-strong` | 6.46:1 | 4.5:1 |
| `on-primary` | `primary-active` | 8.09:1 | 4.5:1 |
| `on-secondary` | `secondary` | 4.85:1 | 4.5:1 |
| `ink` | `canvas` | 12.52:1 | 4.5:1 |
| `ink-secondary` | `surface` | 6.24:1 | 4.5:1 |
| `ink-secondary` | `green-mist` | 5.86:1 | 4.5:1 |
| `ink-secondary` | `blue-mist` | 5.84:1 | 4.5:1 |
| `slate` | `canvas` | 5.44:1 | 4.5:1 |
| `primary-strong` | `green-soft` | 5.63:1 | 4.5:1 |
| `secondary-strong` | `blue-soft` | 6.12:1 | 4.5:1 |
| `secondary` | `surface` | 4.85:1 | 4.5:1 |
| `ink` | `footer-surface` | 11.69:1 | 4.5:1 |
| `ink-secondary` | `footer-surface` | 5.60:1 | 4.5:1 |
| `secondary-strong` | `footer-surface` | 6.18:1 | 4.5:1 |
| `on-dark` | `overlay-dark` | 11.48:1 | 4.5:1 |
| `fog` | `overlay-dark` | 8.45:1 | 4.5:1 |
| `link-on-dark` | `overlay-raised` | 6.88:1 | 4.5:1 |
| `warning` | `warning-soft` | 6.37:1 | 4.5:1 |
| `error` | `error-soft` | 5.72:1 | 4.5:1 |
| `success` | `success-soft` | 5.70:1 | 4.5:1 |
| `info` | `info-soft` | 6.12:1 | 4.5:1 |
| `control-border` | `surface` | 3.70:1 | 3:1 |
| `control-border` | `canvas` | 3.56:1 | 3:1 |
| `control-border` | `green-soft` | 3.23:1 | 3:1 |
| `focus` | `surface` | 4.72:1 | 3:1 |
| `focus` | `green-soft` | 4.12:1 | 3:1 |
| `focus` | `blue-soft` | 4.20:1 | 3:1 |

## Design-system maintenance and handoff

- This file is the source of truth for the light green/blue visual identity, semantic type roles, responsive font sizes and layout geometry. The YAML values describe desktop references; the Markdown responsive matrices override at other widths. Existing component names are preserved to reduce migration risk; canonical names take priority over temporary aliases. User accessibility settings and content safety override visual targets.
- Every new or existing component must select a semantic typography token, palette token, spacing/radius token and documented responsive behavior before adding local styles. If a new role is genuinely needed, add it centrally with a responsive size row, line-height, weight, purpose and QA examples. Avoid creating page-specific duplicates.
- Keep public UI and admin typography consistent for approved scope while respecting operational density and existing workflow. Do not create a second design system for Nepali pages; script-specific font selection is the only default family difference.
- When handing off implementation, report files changed, token mappings, font load method, before/after screenshots at representative widths, tested breakpoints and commands/results, and any remaining issues or exceptions. No claim that the production website was updated merely by editing this file.

## Do's and Don'ts

### Do
- Use `{colors.primary}` for the most important action on a view.
- Use `{colors.secondary}` as a measured accent for recognition and emphasis.
- Keep the default canvas light and use pale green and blue surfaces to create hierarchy.
- Use the light mint-blue footer; reserve inverse colours for tested photo overlays or existing inverse controls only.
- Keep to the spacing scale, typography hierarchy, rounded card patterns and responsive grid behaviour defined here.
- Keep cards distinct with a subtle fill or fine border rather than heavy shadows.
- Keep financial figures, interest rates and institutional claims accurate and traceable to approved source material.
- Test every layout in English and Nepali, including long Devanagari headings and labels.

### Don't
- Don't retain Mercury's indigo, periwinkle or lavender branding.
- Don't use a dark homepage as the default visual direction.
- Don't make supporting blue compete with the green primary action.
- Don't put white text on pale green or pale blue surfaces.
- Don't use pale accent colours for small body text.
- Don't use heavy shadows, excessive gradients, glassmorphism or decorative animations that reduce clarity.
- Don't invent interest rates, financial results, member counts, leadership details or testimonials.
- Don't crop, distort or replace the official JanaSagar logo.

<!-- Adapted from the supplied Mercury DESIGN.md reference. Original reference licence: https://opendesignmd.com/licenses/ -->
