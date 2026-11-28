# Reference-led redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the site after the reference (type, shapes, section compositions, motion), keeping indigo colours, light default, and all content and functionality.

**Architecture:** Change tokens and fonts in `src/styles/index.css`, restyle the shared components so all 118 pages inherit, and add home signature sections. Motion uses CSS plus IntersectionObserver/rAF hooks only.

**Tech Stack:** React 18, Vite 6, Tailwind v4, vite-react-ssg, lucide-react, @fontsource-variable/geist, @fontsource/instrument-serif.

**Spec:** `docs/superpowers/specs/2026-11-26-reference-redesign-design.md`

## Global Constraints
- Colours: indigo palette and light default from WEBSITE_SPEC.md §5 (dark mode kept). No lime.
- Fonts self-hosted via @fontsource; Inter removed.
- No new animation library. Every animation is off under `prefers-reduced-motion`.
- SSR-safe: no `window` access during render; pre-rendered HTML is visible without JS.
- WCAG 2.2 AA: text contrast 4.5:1 in both themes; visible focus ring.
- CLS < 0.1: pinned and marquee sections reserve their height.
- No git commits (project has no repo of its own; the user said not to create one).

## Verification (this project has no unit-test runner; these are the tests)
- `npm run lint`: no errors.
- `npm run build`: "Build finished", sitemap 116 URLs.
- `node scratchpad/check-links.cjs dist`: broken 0.
- `check-pages.mjs` against preview at 360 and 1440 px across all templates: "all pages ok"
  (no console errors, no horizontal overflow, no hidden reveal content).
- Playwright screenshots of home at 390/768/1440, light and dark, reviewed against the reference.

## Review Focus
1. Reduced-motion users: pinned tour, word-reveal and marquee must render static, readable content.
2. No-JS / pre-rendered HTML: word-reveal text and line-mask headings must be fully visible.
3. Dark mode: ink bands, gradient wordmark and serif quotes keep 4.5:1 contrast.
4. Keyboard: pinned-tour tabs remain focusable and operable; the back-to-top button has a label and focus ring.
5. Narrow phones (360 px): giant footer wordmark and stats grid must not overflow horizontally.

---

### Task 1: Tokens, fonts, motion primitives
**Files:** Modify `package.json`, `src/main.jsx`, `src/styles/index.css`.
**Produces:**
- CSS vars `--ink`, `--ink-2`, `--ink-line`, `--ink-text`, `--ink-muted`, `--ease`;
  `--font-sans` (Geist), `--font-serif` (Instrument Serif).
- Utility classes `.font-serif`, `.display` (tight tracking), `.eyebrow-dot`, `.glow-panel`,
  `.line-mask`/`.line-mask > span` (up reveal), `.wipe-up` (clip-path), `.ring-spin`, `.hairline`.
- [ ] Install fonts; import them in main.jsx; drop Inter.
- [ ] Add tokens and classes, with a reduced-motion override.
- [ ] Verify: lint + build pass.

### Task 2: Shared UI restyle (inherited by every page)
**Files:** `components/ui/Button.jsx`, `Badge.jsx`, `Card.jsx`, `marketing/SectionHeading.jsx`, `marketing/PageHero.jsx`, `marketing/FaqSection.jsx` (+ `ui/Accordion.jsx`), `marketing/CtaBand.jsx`, `layout/Header.jsx`, `layout/Footer.jsx`; new `layout/BackToTop.jsx` (mounted in Layout).
**Produces:** same props as today (no call-site changes). New optional prop `SectionHeading({ eyebrow, title, description, align, tone: 'default'|'ink' })`.
- [ ] Pill buttons with a circular arrow-nudge icon; eyebrow badge with a glowing dot.
- [ ] Rounded-panel cards (24px corners, hover lift + border brighten).
- [ ] Display headings in Geist 600 with −0.05em tracking.
- [ ] Numbered FAQ rows with a circular + button.
- [ ] CTA band as an ink panel: big heading left, numbered action rows right.
- [ ] Footer: ink background plus a giant gradient "247Meetings" wordmark (`clamp` font size, `overflow-hidden`).
- [ ] BackToTop: fixed button with an SVG progress ring; `aria-label="Back to top"`; hidden until scrolled 400px.
- [ ] Verify: lint, build, smoke test at 360/1440.

### Task 3: Home signature sections
**Files:** `sections/home/Hero.jsx`, `LogoStrip.jsx`, `Stats.jsx`, `Testimonials.jsx`, `Deliverability.jsx`; `sections/shared/ProductTour.jsx`, `AutonomyLevels.jsx`; new `sections/home/Statement.jsx`; new hooks `hooks/useScrollProgress.js` (`useScrollProgress(ref) -> number 0..1`, SSR returns 0) and `components/marketing/WordReveal.jsx` (`WordReveal({ text, className })`; renders full-opacity text on the server and without JS).
- [ ] Hero: chips, line-mask headline, mock inside an arch panel with a rotating dashed ring.
- [ ] LogoStrip → marquee band with serif-italic names and a label cell.
- [ ] Statement (existing copy, from home.js) with WordReveal, placed after LogoStrip.
- [ ] Stats → huge numbers with hairline dividers.
- [ ] ProductTour → pinned on `lg+` (sticky inner, height `steps × 70vh`); active step from
      scroll progress; left tab list with a progress bar; right panel with a giant outlined
      number. Tabs stay clickable; stacked below `lg` and under reduced motion.
- [ ] AutonomyLevels → timeline with an accent line filled by `useScrollProgress`.
- [ ] Deliverability → glow bento panel with a dot-grid visual.
- [ ] Testimonials → featured serif quote + side list with prev/next.
- [ ] Verify: Review Focus 1–5, screenshots, full smoke + link check.

### Task 4: Final review
- [ ] Code-review plugin over changed files; fix confirmed issues.
- [ ] Chrome DevTools: console clean, no CLS on home.
- [ ] Report to the user with screenshots.
