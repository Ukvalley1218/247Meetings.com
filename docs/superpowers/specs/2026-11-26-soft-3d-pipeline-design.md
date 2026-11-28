# Soft 3D pipeline redesign: design (supersedes the reference-led redesign)

Date: 2026-11-26 · Status: approved ("go")

## Why
The senior's feedback was that the site looked like a copy of the reference site (same type,
animation and composition). The site must look like its own product and must not look
AI-generated. The user chose direction C, "Soft 3D pipeline", plus a starting animation.

## Decisions
- **Fonts:** Hanken Grotesk (display/UI), Figtree (body). Geist and Instrument Serif are removed.
- **Colour:** indigo brand, light default plus dark mode (spec §5). A light, airy "sky" background,
  frosted-glass panels and soft long shadows. One tint per pipeline stage, used site-wide:
  lead slate, email indigo, reply teal, meeting amber.
- **Signature:** the hero is a 3D pipeline scene built in CSS (no 3D library). An angled surface
  holds four product cards (Lead → Email → Reply → Meeting); glowing emails travel along the
  track; the scene tilts with the pointer on large screens. On phones it is a flat vertical stack.
- **Starting animation (~1.8s):** the surface rises into 3D, the cards drop in, the first email
  travels, and the meeting card shows "Booked"; the headline comes into focus. It plays on page
  load and on the first client visit per session. It is not a blocking loader, and reduced
  motion skips it.
- **Removed (came from the reference):** word-mask headline reveal, arch panel and dashed ring,
  statement word-reveal, serif-italic marquee, glowing-dot pills, pinned scroll tour,
  line-filling timeline, giant footer wordmark, the back-to-top progress ring and ink bands.
- **Replaced with:** blur-into-focus entrances; a tour shown as a 3D stack of screens where the
  active one comes forward; autonomy levels as four steps on a 3D track; glass cards with a
  gentle 3D hover tilt; a floating glass pill nav; a clean glass footer.

## Constraints (unchanged)
SSR-safe; content visible without JS and under reduced motion; WCAG 2.2 AA; CLS < 0.1;
no new dependencies other than the two font packages.

## Rulings
- One full-screen loader was rejected: it delays LCP (spec §12). The intro animates the hero itself instead.
- Statement section removed from home (it was a reference pattern); How it works already tells the journey.
