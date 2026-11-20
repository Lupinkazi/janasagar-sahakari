---
version: alpha
name: janasagar-cooperative
description: "A light, approachable design system for Janasagar Savings and Credit Cooperative — inspired by Mercury's calm fintech spacing, typography hierarchy, rounded cards, clear action patterns and responsive layouts, recoloured with JanaSagar cyan and orange."

colors:
  primary: "#087F8B"          # JanaSagar cyan: primary actions and key links
  on-primary: "#FFFFFF"
  primary-strong: "#066873"    # darker cyan for hover and active states
  cyan: "#11A8B5"              # supporting cyan accent
  cyan-soft: "#DDF4F5"         # soft cyan card and badge surface
  cyan-mist: "#F0FAFA"         # very light cyan surface
  secondary: "#E97817"         # JanaSagar orange: highlights and accents
  secondary-strong: "#A94F08"  # accessible orange action/text variant
  on-secondary: "#18343B"       # dark ink: white on #E97817 is only 2.93:1
  orange-soft: "#FFF0E3"       # soft orange surface; use dark text on it
  canvas: "#F8FBFC"
  surface: "#FFFFFF"
  surface-tint: "#F2F8F9"
  deep-teal: "#12343B"         # contrast surface for navigation/footer when needed
  deep-teal-raised: "#1B454D"
  ink: "#18343B"               # primary text on light surfaces
  ink-secondary: "#526D74"     # supporting text on light surfaces
  on-dark: "#F2F8F8"
  fog: "#B8C9CC"
  slate: "#5A7077"               # 5.2:1 on white; the old #6B8085 was 4.16:1
  border: "#DCE8EA"
  border-strong: "#B9CDD1"
  focus: "#087F8B"
  error: "#B3261E"             # 6.5:1 on white; always paired with text and an icon
  error-soft: "#FDECEA"
  success: "#0F6B3A"           # 6.6:1 on white; always paired with text and an icon
  success-soft: "#E6F4EC"

typography:
  display:
    fontFamily: "Inter, 'Noto Sans Devanagari', sans-serif"
    fontSize: 52px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0
  stat:
    fontFamily: "Inter, 'Noto Sans Devanagari', sans-serif"
    fontSize: 60px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: 0
  heading-1:
    fontFamily: "Inter, 'Noto Sans Devanagari', sans-serif"
    fontSize: 42px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0
  heading-2:
    fontFamily: "Inter, 'Noto Sans Devanagari', sans-serif"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0
  lead:
    fontFamily: "Inter, 'Noto Sans Devanagari', sans-serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body-lg:
    fontFamily: "Inter, 'Noto Sans Devanagari', sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body:
    fontFamily: "Inter, 'Noto Sans Devanagari', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  ui:
    fontFamily: "Inter, 'Noto Sans Devanagari', sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0
  ui-sm:
    fontFamily: "Inter, 'Noto Sans Devanagari', sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0
  eyebrow:
    fontFamily: "Inter, 'Noto Sans Devanagari', sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.6px
  legal:
    fontFamily: "Inter, 'Noto Sans Devanagari', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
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
    typography: "{typography.ui}"
    rounded: "{rounded.none}"
    padding: "16px 32px"
    height: 72px
    borderBottom: "1px solid {colors.border}"

  nav-link:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 16px"
    height: 40px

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
    backgroundColor: "{colors.orange-soft}"
    textColor: "{colors.secondary-strong}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 44px

  button-tint-cyan:
    backgroundColor: "{colors.cyan-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 40px

  button-tint-orange:
    backgroundColor: "{colors.orange-soft}"
    textColor: "{colors.secondary-strong}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 40px

  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0px 20px"
    height: 40px
    border: "1px solid {colors.border-strong}"

  button-small:
    backgroundColor: "{colors.cyan-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-sm}"
    rounded: "{rounded.pill}"
    padding: "0px 16px"
    height: 32px

  button-icon-round:
    backgroundColor: "{colors.cyan-soft}"
    textColor: "{colors.primary-strong}"
    rounded: "{rounded.full}"

  text-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: "0px 16px"
    height: 48px
    border: "1px solid {colors.border}"

  email-capture:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"
    border: "1px solid {colors.border}"

  feature-card-cyan:
    backgroundColor: "{colors.cyan-mist}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-2}"
    rounded: "{rounded.md}"
    padding: "{spacing.xxl}"

  feature-card-orange:
    backgroundColor: "{colors.orange-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-2}"
    rounded: "{rounded.md}"
    padding: "{spacing.xxl}"

  feature-card-white:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-2}"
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
    typography: "{typography.heading-2}"
    rounded: "{rounded.md}"
    border: "1px solid {colors.border}"

  pricing-tier-column:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"

  toggle-switch:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"

  accordion-row:
    textColor: "{colors.ink}"
    typography: "{typography.ui-sm}"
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
    backgroundColor: "{colors.orange-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"

  logo-strip:
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.none}"

  site-footer:
    backgroundColor: "{colors.deep-teal}"
    textColor: "{colors.on-dark}"
    typography: "{typography.legal}"
    rounded: "{rounded.none}"
---

<!-- MIT licensed source reference: https://opendesignmd.com/licenses/ -->

# How janasagar-cooperative.com should be designed

## Overview

JanaSagar should feel like a dependable, member-focused savings and credit cooperative: clear, welcoming, locally relevant and financially responsible. The visual system borrows the calm fintech composition of Mercury — generous whitespace, deliberate typography hierarchy, rounded cards, capsule actions and a measured page rhythm — but replaces Mercury's indigo/lavender and dark-homepage identity with JanaSagar's cyan-and-orange palette.

The default experience is light. Use a near-white canvas (`{colors.canvas}`), white content surfaces (`{colors.surface}`), and subtle cyan or orange-tinted panels to organize information. Cyan (`{colors.primary}`) is the main interaction colour for primary actions, selected states and important links. Orange (`{colors.secondary}`) is a supporting brand accent for highlights, small icon details, notices and secondary actions. Deep teal (`{colors.deep-teal}`) is reserved for high-contrast areas such as the footer or an occasional compact banner; it is not the dominant page background.

The design must support both English and Nepali content. Use Inter with Noto Sans Devanagari as a fallback so Nepali labels, headings and notices remain legible. Do not depend on Mercury's proprietary Arcadia fonts.

**Key Characteristics:**
- Light-first surfaces: `{colors.canvas}` page background, `{colors.surface}` cards and restrained cyan/orange tints.
- One clear primary action colour: JanaSagar cyan (`{colors.primary}`).
- Orange (`{colors.secondary}`) used as a distinctive accent, not as a competing primary colour.
- Deep teal navigation/footer treatments only where stronger contrast is useful; avoid a dark homepage theme.
- Inter + Noto Sans Devanagari typography with a clear hierarchy and generous line-height.
- Softly rounded cards (`{rounded.md}`) with generous `{spacing.xxl}` padding and subtle borders rather than heavy shadows.
- Calm page rhythm: clean navigation → welcoming hero → service and savings cards → trust/information sections → clear CTA → deep-teal footer.

## Colors

### Brand & Accent
- **JanaSagar Cyan** (`{colors.primary}` — #087F8B): main CTA buttons, selected navigation states, key links, icons and focus indicators.
- **Strong Cyan** (`{colors.primary-strong}` — #066873): hover/pressed states and text on pale cyan surfaces.
- **Supporting Cyan** (`{colors.cyan}` — #11A8B5): decorative details, illustration accents and small visual indicators.
- **Soft Cyan** (`{colors.cyan-soft}` — #DDF4F5): feature panels, selected filters, icon backgrounds and secondary button fills.
- **JanaSagar Orange** (`{colors.secondary}` — #E97817): brand highlights, small emphasis marks, notice accents and decorative details.
- **Strong Orange** (`{colors.secondary-strong}` — #A94F08): readable orange text or orange-filled action labels when needed.
- **Soft Orange** (`{colors.orange-soft}` — #FFF0E3): secondary action backgrounds, notices and highlighted information. Use dark text on this surface.
- **On Primary / On Secondary** (`{colors.on-primary}` / `{colors.on-secondary}`): white on cyan (4.75:1); dark ink on solid orange (4.5:1). Never put white on `{colors.secondary}`.

### Surface
- **Canvas** (`{colors.canvas}` — #F8FBFC): default page background.
- **Surface** (`{colors.surface}` — #FFFFFF): cards, forms, tables and content panels.
- **Surface Tint** (`{colors.surface-tint}` — #F2F8F9): comparison wrappers, grouped content and subtle alternate sections.
- **Cyan Mist** (`{colors.cyan-mist}` — #F0FAFA): large pale-cyan panels and service highlights.
- **Deep Teal** (`{colors.deep-teal}` — #12343B): footer and limited high-contrast sections.
- **Deep Teal Raised** (`{colors.deep-teal-raised}` — #1B454D): hover or raised areas within deep-teal sections.

### Text & Borders
- **Ink** (`{colors.ink}` — #18343B): headings and primary body text on light surfaces.
- **Ink Secondary** (`{colors.ink-secondary}` — #526D74): descriptions, captions, metadata and helper text.
- **On Dark** (`{colors.on-dark}` — #F2F8F8): headings and primary text on deep-teal surfaces.
- **Fog** (`{colors.fog}` — #B8C9CC): subdued text or dividers on dark surfaces.
- **Slate** (`{colors.slate}` — #6B8085): secondary metadata and quiet separators.
- **Border** (`{colors.border}` — #DCE8EA): default card, input and table borders.
- **Border Strong** (`{colors.border-strong}` — #B9CDD1): emphasized outlines and focus-adjacent borders.

### Colour Usage Rules
- Use cyan for the one most important action in a section or view. Do not make every control a filled cyan button.
- Use orange sparingly to create recognition and guide attention; it should not compete with the main CTA.
- Prefer pale cyan/orange backgrounds with ink text for decorative and secondary treatments.
- Keep body text high contrast. Do not use pale cyan or orange as small-text foreground colours on white.
- Use colour consistently for meaning; never communicate a financial status using colour alone. Pair statuses with clear text and/or an icon.

## Typography

### Font Family
- **Inter**: primary Latin typeface for headings, body copy, navigation and interface labels.
- **Noto Sans Devanagari**: fallback for Nepali/Devanagari text. Ensure the font is loaded in the application where possible.
- **Fallback**: `sans-serif`.

### Hierarchy

| Token | Family | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---:|---:|---:|---:|---|
| `{typography.stat}` | Inter / Noto Sans Devanagari | 60px | 500 | 1.1 | 0 | Prominent figures and cooperative statistics |
| `{typography.display}` | Inter / Noto Sans Devanagari | 52px | 500 | 1.3 | 0 | Homepage hero headline |
| `{typography.heading-1}` | Inter / Noto Sans Devanagari | 42px | 500 | 1.3 | 0 | Main section headings |
| `{typography.heading-2}` | Inter / Noto Sans Devanagari | 28px | 500 | 1.3 | 0 | Service-card and panel titles |
| `{typography.lead}` | Inter / Noto Sans Devanagari | 24px | 400 | 1.5 | 0 | Introductory statements and quotes |
| `{typography.body-lg}` | Inter / Noto Sans Devanagari | 18px | 400 | 1.5 | 0 | Hero support copy and card descriptions |
| `{typography.body}` | Inter / Noto Sans Devanagari | 16px | 400 | 1.55 | 0 | Default body copy |
| `{typography.ui}` | Inter / Noto Sans Devanagari | 16px | 500 | 1.3 | 0 | Buttons, navigation and form controls |
| `{typography.ui-sm}` | Inter / Noto Sans Devanagari | 14px | 500 | 1.3 | 0 | Small controls, table labels and metadata |
| `{typography.eyebrow}` | Inter / Noto Sans Devanagari | 13px | 600 | 1.2 | 0.6px | Short section labels and overlines (Latin only) |
| `{typography.legal}` | Inter / Noto Sans Devanagari | 12px | 400 | 1.5 | 0 | Footer details and disclaimers |


### Principles
- Preserve a distinct scale between hero, section, card and body text; do not flatten everything into one size.
- Sizes are reference pixels. Implement them in `rem` so browser text-size settings are honoured, and scale display, heading-1 and stat with `clamp()` (max no more than 2.5× min).
- Devanagari needs line-height of at least 1.3 for headings (matras above and below the line clip at 1.1) and must never get positive letter-spacing, which breaks conjuncts. Eyebrow tracking applies to Latin text only.
- Never fix the height of an element that contains text. The heights in the component list are `min-height` values so text can reflow at 200% zoom and under WCAG 1.4.12 text spacing.
- Use medium weights for headings and regular weights for paragraph copy. Avoid excessive bold text.
- Maintain comfortable line-height, especially for Nepali text and longer explanations.
- Use sentence case for navigation, buttons and section headings. Reserve uppercase for short eyebrow labels only.
- Avoid long all-caps headings and tightly spaced text.

## Layout

### Spacing System
- **Base unit**: 8px.
- **Tokens**: `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.md}` 16px · `{spacing.lg}` 20px · `{spacing.xl}` 24px · `{spacing.xxl}` 32px · `{spacing.huge}` 40px · `{spacing.section}` 80px · `{spacing.section-lg}` 128px.
- Cards use `{spacing.xxl}` padding on desktop. Buttons use 20px horizontal padding. Major sections are separated by 80–128px on large screens and reduced proportionally on mobile.

### Grid & Container
- Use a centered content container around 1100–1200px wide, with responsive side gutters.
- Keep hero headlines and introductory text in a narrower measure (roughly 600–680px) for comfortable reading.
- Use 2- and 3-column grids for service and feature cards where content allows.
- Split sections pair explanatory copy with a relevant photo, illustration or information panel.
- Financial tables and report summaries should remain readable and must not be squeezed into narrow cards.

### Whitespace Philosophy
Generous whitespace creates confidence and makes important financial information easier to scan. Separate sections through spacing, subtle surface changes and fine borders. Avoid filling every open area with decorative graphics.

### Responsive Strategy

#### Breakpoints
| Name | Width | Key Changes |
|---|---|---|
| Desktop | ≥ 1200px | Full navigation; 3-up cards; split sections side by side; spacious hero |
| Laptop | 1024–1199px | Narrower container; fluid headline sizing; 2–3 column grids as space allows |
| Tablet | 768–1023px | Navigation condenses; grids become 2-up; split sections stack when needed |
| Mobile | < 768px | Compact menu; single-column cards; stacked CTA groups; tables adapt to readable cards or horizontal scrolling |

#### Touch Targets
- Primary navigation and buttons should have at least 44px touch height on touch devices.
- Keep adequate spacing between adjacent controls to avoid accidental taps.
- Inputs should be at least 48px tall where practical.

#### Collapsing Strategy
- Collapse desktop navigation into a clearly labelled menu on mobile.
- Reflow card grids 3 → 2 → 1 columns based on available width.
- Scale hero and section headings fluidly without allowing text to collide with imagery.
- Stack paired form fields and CTA groups on narrow screens.
- Keep important contact and membership actions easy to find on mobile.
- For wide financial tables, use a responsive card layout or a contained horizontal-scroll region with a visible cue; do not clip columns silently.

#### Image Behavior
- Use authentic, relevant cooperative/community imagery where available; avoid generic luxury-bank imagery.
- Crop photos consistently with rounded 12–16px frames.
- Ensure hero images do not obscure text and that text contrast remains strong.
- Use optimized image sizes and responsive sources to keep mobile loading fast.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 — Flat | Canvas or surface fill; no shadow | Page background, simple content areas |
| 1 — Soft border | Fine `1px` border with a very subtle shadow if needed | Service cards, forms and summary panels |
| 2 — Lifted | Soft, low-opacity shadow and clear surface contrast | Featured service card, dropdown and important summary panel |

Depth should remain restrained. Cards are distinguished primarily by surface colour, border and spacing. Avoid heavy drop shadows, glossy effects and excessive blur.

### Decorative Depth
Use small cyan and orange shapes, line illustrations or subtle tonal gradients only when they support the content. Do not recreate Mercury's glowing night-world artwork. Keep financial information and calls to action more prominent than decoration.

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

**`nav-bar`**: a 72px white navigation bar with 16px × 32px padding and a fine bottom border. Place the cooperative logo/wordmark on the left, primary navigation in the centre and one prominent cyan CTA on the right. On scroll, keep the bar readable and avoid an oversized shadow.

**`nav-link`**: transparent 40px pills using `{colors.ink-secondary}` and `{typography.ui}`. The active route may use a pale-cyan fill and strong-cyan text. Use clear dropdown indicators where required.

### Buttons

**`button-primary`**: a solid JanaSagar cyan capsule with white text, 44px height and 20px horizontal padding. Use for the principal action such as membership enquiry, contact or a key service action.

**`button-primary-hover`**: the darker cyan hover/pressed state. Provide a visible keyboard focus ring using `{colors.focus}`.

**`button-secondary`**: a pale-orange capsule with strong-orange text. Use for a secondary action or a highlighted but non-primary route.

**`button-tint-cyan`**: a pale-cyan capsule with ink text. Use for low-emphasis actions on light surfaces.

**`button-tint-orange`**: a pale-orange capsule with strong-orange text. Use sparingly for supporting actions, not alongside multiple competing primary buttons.

**`button-outline`**: a white capsule with a subtle border and ink label. Use when a secondary action needs a clear boundary without a filled accent.

**`button-small`**: a 32px compact pale-cyan pill for small controls such as filters or “View details”. Maintain adequate touch area when used on mobile.

**`button-icon-round`**: a circular pale-cyan icon control with a strong-cyan icon. Always provide an accessible label for icon-only controls.

### Inputs & Forms

**`text-input`**: a 48px white field with 16px horizontal padding, 12px corners and a subtle border. Use visible labels above fields rather than relying only on placeholders. Include clear focus, error and disabled states.

**`email-capture`**: a white rounded form shell containing an input and a cyan primary button. On narrow screens, stack the input and button with full width.

**Form guidance**: Use clear labels and concise help text. Show validation messages next to the relevant field. Do not use orange alone to indicate errors; pair text and an icon with the state.

**`toggle-switch`**: a cyan active switch with a clearly visible inactive state and an associated text label. Do not use it for high-consequence financial consent without an explicit confirmation step.

### Cards & Containers

**`feature-card-cyan`**: pale-cyan fill, 12px corners and 32px padding. Use for savings, loan and member-benefit highlights. Titles use `{typography.heading-2}` in ink; descriptions use `{typography.body-lg}` in secondary ink.

**`feature-card-orange`**: pale-orange fill, 12px corners and 32px padding. Use for occasional highlighted notices, community initiatives or secondary feature callouts. Do not use this treatment for every card.

**`feature-card-white`**: white surface with a fine border, 12px corners and 32px padding. Use for general informational cards and content that needs a neutral presentation.

**`financial-summary-card`**: white card with a fine border and 16px corners. Present one clearly labelled metric or financial summary at a time. Only display verified figures supplied by the cooperative; never invent balances, rates or performance statistics.

**`pricing-card`**: pale neutral wrapper with a fine border and rounded corners. Adapt for savings-plan or loan-product comparisons only when verified terms are available. Make fees, rates, eligibility and conditions easy to find.

**`pricing-tier-column`**: white inner panel with a clear scheme name, concise summary, verified figures, conditions and a relevant action. Avoid implying that a rate or benefit is guaranteed unless the cooperative has confirmed it.

**`notice-card`**: pale-orange panel for important announcements. Include a heading, publication date and a direct link to the full notice. Use pale cyan for routine informational notices if an orange highlight would overstate urgency.

**`accordion-row`**: full-width row with a leading label, optional icon, trailing chevron, 12px vertical padding and a fine border between rows. Use for FAQs, document lists and detailed service conditions.

### Signature Components

**`eyebrow-label`**: short, sentence-case or uppercase label in strong cyan and `{typography.eyebrow}`. Use above section titles, not as a replacement for headings.

**`stat-block`**: a prominent `{typography.stat}` figure in ink with a concise supporting caption. Use only for verified cooperative statistics and explain the time period or source when relevant.

**`quote-block`**: a readable member or institutional statement in `{typography.lead}` with attribution below. Use real approved quotations only; do not fabricate testimonials.

**`logo-strip`**: a restrained row of verified partner or affiliation marks. Preserve each logo's approved artwork and use a consistent visual height.

**`site-footer`**: a deep-teal footer with readable light text, multi-column navigation, contact information and legal links. Keep the cooperative's official name and contact details accurate. Use orange only for small highlights and cyan for interactive links.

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

## Accessibility & Interaction
- Maintain sufficient text/background contrast, especially for small labels and buttons.
- Provide visible keyboard focus states for links, buttons, menus, inputs and interactive cards.
- Use semantic headings in order and meaningful labels for all form controls.
- Ensure dropdowns and mobile menus work with keyboard and touch.
- Do not rely on colour alone for selected, error, success or urgent states.
- Focus: a 3px `{colors.focus}` outline with 3px offset on light surfaces (white on deep teal). Never remove it without a replacement.
- Text on `{colors.cyan-soft}` uses `{colors.primary-strong}` or ink, never `{colors.primary}` (4.15:1).
- Motion: no auto-playing movement without a pause control or `prefers-reduced-motion` fallback. The slogan marquee and carousel auto-advance must stop for reduced-motion users and pause on hover and focus.
- Theme: light only. Declare `color-scheme: light` so form controls and scrollbars match.
- Respect reduced-motion preferences; animations should be brief and non-essential.

## Do's and Don'ts

### Do
- Use `{colors.primary}` for the most important action on a view.
- Use `{colors.secondary}` as a measured accent for recognition and emphasis.
- Keep the default canvas light and use pale cyan/orange surfaces to create hierarchy.
- Use deep teal for the footer or limited high-contrast areas, not as a default dark homepage theme.
- Keep to the spacing scale, typography hierarchy, rounded card patterns and responsive grid behaviour defined here.
- Keep cards distinct with a subtle fill or fine border rather than heavy shadows.
- Keep financial figures, interest rates and institutional claims accurate and traceable to approved source material.
- Test every layout in English and Nepali, including long Devanagari headings and labels.

### Don't
- Don't retain Mercury's indigo, periwinkle or lavender branding.
- Don't use a dark homepage as the default visual direction.
- Don't make orange and cyan compete as equal primary button colours in the same section.
- Don't put white text on pale cyan or pale orange surfaces.
- Don't use pale accent colours for small body text.
- Don't use heavy shadows, excessive gradients, glassmorphism or decorative animations that reduce clarity.
- Don't invent interest rates, financial results, member counts, leadership details or testimonials.
- Don't crop, distort or replace the official JanaSagar logo.

<!-- Adapted from the supplied Mercury DESIGN.md reference. Original reference licence: https://opendesignmd.com/licenses/ -->
