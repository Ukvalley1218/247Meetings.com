# Reference-led visual redesign: design

Date: 2026-11-26 · Status: awaiting approval

## Intent
The senior's reference site (jainamjain.com.build1234.com) is the primary visual reference.
The goal is for 247Meetings to stop looking like a generic SaaS template and gain the reference's
editorial, confident, motion-rich feel, while keeping all existing content, sections and
functionality, and keeping our brand colours.

## Decisions (by the user)
- **Colours:** keep our indigo palette and light-default theme from WEBSITE_SPEC.md §5
  (dark mode stays). The reference's lime is **not** used.
- **Fonts:** replace Inter with **Geist** (UI/body/headings) and **Instrument Serif italic**
  (quotes, press/logo names, occasional emphasis), self-hosted via @fontsource.

## Goals
- Adopt the reference's type system, shapes, section compositions and motion.
- Every page benefits via shared components; home gets the full signature treatment.
- Keep: copy, routes, SEO/SSG, forms, accessibility (WCAG 2.2 AA), reduced-motion, performance budgets.

## Non-goals / anti-goals
- No copying their brand, photos, wordmark or text.
- No new animation library (CSS + IntersectionObserver + rAF only).
- Must not look like a generic template; must not break pre-rendering or cause layout shift.

## Approaches considered
1. **Shared-component restyle + home signature sections** (chosen). Restyle tokens and shared
   components so all 118 pages change, and build reference-style sections on home. Most
   impact for the effort; templates inherit automatically.
2. Restyle tokens only. Cheap, but the result would still look like the current site.
3. Rebuild each template individually. Highest fidelity, but slow and risks drift between templates.

## Design system changes
- **Type:** Geist 400–700. Display headings weight 600, tracking −0.05em, line-height ~1.02.
  Body 16–19px, muted colour. Instrument Serif italic for quotes, logo-strip names and
  big-number captions where suitable.
- **Shapes:** pill buttons and tags (999px). Eyebrow chips with a glowing accent dot. Large
  panels with 24–32px radius, hairline borders and a soft accent glow in one corner. Hairline
  section dividers.
- **Contrast bands:** like the reference's alternating black/navy sections, home and key pages
  use 2–3 deep-ink bands (#0B0D1A-ish, indigo-tinted) on the light page: product tour,
  quote/testimonials, footer. In dark mode these become a slightly lifted surface.
- **Motion** (one shared easing curve, cubic-bezier(.2,.7,.2,1), 0.35–1.2s):
  - headings reveal line by line from behind a mask (`up`);
  - panels and images reveal with a bottom-up wipe (`arch`);
  - content fades and rises; buttons and cards lift with a brighter border on hover;
  - the arrow inside circular icon buttons nudges on hover.
  All of it is disabled under prefers-reduced-motion. The pre-rendered HTML stays visible
  without JS (noscript rule already present).

## Section mapping

| Where | Treatment |
|---|---|
| Header | Slimmer bar; translucent with blur once scrolled; pill CTA |
| Home hero | Pill chips; line-reveal headline; product mock in an arch-topped panel with a slowly rotating dashed ring |
| Logo strip | Full-width marquee band; names in Instrument Serif italic; "Trusted by" label cell |
| Statement block (new on home, existing copy) | Large paragraph whose words light up as you scroll |
| Stats | Huge numbers, hairline vertical dividers |
| Product tour / How it works | Pinned scroll section: left tab list with a progress bar under the active tab, right panel with a giant outlined step number. On mobile: stacked |
| Autonomy levels | Vertical timeline whose accent line fills on scroll |
| Deliverability | Bento panel with corner glow; dot-grid "mailbox health" visual |
| Testimonials | Featured serif quote card + side list, with prev/next controls |
| FAQ (all pages) | Numbered rows with a circular + button |
| CTA band (all pages) | Contact-panel style: big heading left, numbered action rows right |
| Footer | Giant gradient "247Meetings" wordmark; columns kept |
| Global | Back-to-top button with a scroll-progress ring |
| Templates (Feature, Solution, etc.) | Inherit the new PageHero, SectionHeading, Card, Button, Badge, FAQ, CTA band and footer. No per-template rebuild in this pass |

## Constraints
- React 18 + Vite + Tailwind v4 + vite-react-ssg; components must be SSR-safe.
- Spec §5 contrast: 4.5:1 for text in both themes; visible focus ring.
- CLS < 0.1: the pinned section and marquee reserve their height.

## Rollout
1. Tokens, fonts and shared components, then home. Screenshots to the user for sign-off.
2. Then a check across all templates at 360/768/1440 px, a build, the link check, Playwright
   smoke tests and Chrome DevTools performance checks, then a code review.

## Left to the builder
Exact spacing values, the ink-band shade, and which home sections get the line-mask vs fade
reveal. These are minor calls, tuned to match the reference's feel.
