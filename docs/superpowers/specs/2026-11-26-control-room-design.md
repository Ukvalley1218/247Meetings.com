# "24/7 control room" home redesign: design (supersedes the soft 3D pipeline hero)

Date: 2026-11-26 · Status: approved by the user (concept, all animations, GSAP + three.js)

## Why
The soft 3D version still read as "a basic SaaS website built by AI". The second reference
(Zeal BIM) impresses because the whole site speaks its industry's language and its animations
*demonstrate* the service. 247Meetings should do the same with something only it owns: the
brand name. Nova works 24/7, in every lead's time zone.

## Concept
A futuristic mission-control for outbound. The home page is always dark (night-navy, electric
indigo, teal for replies, amber for booked meetings). Timestamps act as section markers, and a
24-hour dial is the recurring motif. Inner pages keep the light/dark theme from the earlier redesign.

## Pieces
1. **Cinematic intro** (skippable: button + Esc; once per session; auto-ends ~3.2s; CSS-driven so it
   works without JS; hidden under reduced motion): a 24h dial sweeps 00:00 → 24:00 while emails
   fire, ending on "Meeting booked".
2. **Globe hero** (three.js, lazy-loaded after first paint): emails arc between cities, each sent at
   09:42 local time, with replies pulsing back. Static fallback (SVG) before load, on reduced
   motion and without JS.
3. **Scroll story** (GSAP ScrollTrigger, pinned): one email is composed, sent, opened, replied to,
   classified, then a calendar slot fills with a Meet link.
4. **Autonomy dial** simulator: L1→L4; drafts stop for approval or flow through.
5. **Auto-brake simulator**: a bounce-rate slider; sending pauses above the limit.
6. **Live reply sorter**: replies arrive and are sorted into the nine reply types.
7. **Clock index**: a small fixed 24h dial (large screens) whose hand turns with scroll progress.

## Constraints
SSR-safe (vite-react-ssg): no window/document in render, and three/gsap loaded with dynamic
import inside effects. Content visible without JS and under reduced motion. WCAG 2.2 AA: every
simulator is keyboard-operable with live text, not colour alone. CLS < 0.1 (reserved heights).
Home-only libraries, kept out of the main bundle.

## Rulings
- The dark home is applied with a route-scoped token remap (`.control-room`) chosen at render
  time from the pathname, so pre-rendered HTML has no theme flash.
- Timestamps use tabular figures in the display face, not a monospace font (avoids the generic
  "mono label" look).
