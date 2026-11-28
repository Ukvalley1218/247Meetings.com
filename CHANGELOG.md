# Changelog: 247Meetings website

A running record of changes requested in conversation, what was done, and what is still open.
Newest entries first. Files are relative to `website/`.

---

## 2026-11-28: Theme toggle moved from footer to header

**Request:** The light/dark toggle is in the footer, which is hard to find. Move it to the navbar or header,
where it is easier to reach.

**Changes:**
- `src/components/layout/ThemeToggle.jsx`: new `variant="icon"`, a 40px round sun/moon button. The default
  labelled pill is still available.
- `src/components/layout/Header.jsx`: icon toggle placed before the language picker. Visible on every page
  and at all widths.
- `src/components/layout/Footer.jsx`: toggle removed from the bottom bar.

**Verification:** Lint passes on `src/components/layout`. Build and visual check: see the next status line.

---

## 2026-11-28: Globe gets a light palette; dark globe unchanged

**Request:** The globe is a dark sphere with navy and lavender details, which looks wrong on the light
background. The user wants a light globe in light mode, in the same amber theme, and the dark globe kept as it is.

**Changes:**
- `src/sections/home/control/globe/palette.js` (new): two palettes, `dark` (the exact previous values) and
  `light` (pale cream sphere, amber rim, brown-amber land dots, amber arcs, brown clock labels).
  `useGlobePalette()` follows `<html data-theme>`.
- `scene.js` (WebGL globe): all colours come from the palette. The globe rebuilds when the theme changes.
- `StaticGlobe.jsx` (first-paint globe): colours come from the palette.
- `GlobeStage.jsx` (clock bezel and rings): colours come from the palette, so the navy rings and lavender
  hour numbers are replaced in light mode.

**Not changed:** Dark mode values. Layout, animation timing, and the amber glow behind the globe.

**Verification:** Lint passes on the globe folder. Build passes. Home page globe checked in Chrome in light
mode and approved by the user. Dark-mode globe check was skipped at the user's request.

**Light-mode page check (same session):** Pricing, Autopilot, Product, Founders, Integrations, Blog, About,
Contact and FAQ checked in Chrome in light mode. Amber buttons and accents, warm backgrounds, no green or
blue found. Caveats: checks were full-page or first-screen captures, so scroll-reveal sections that had not
animated in were not fully inspected. The cookie banner covers part of each screenshot. Other URLs share these
templates and were not checked one by one.

---

## 2026-11-28: Light mode matches the dark amber brand; no green backgrounds in light

**Request:** Dark mode is the decided "control room" style: amber buttons and accents, amber globe and
grain. Light mode had blue-indigo buttons and a different look, so it read as a different website.
The user wants one theme that works in both modes, and no visible green backgrounds in light mode.

**Changes (`src/styles/index.css`, light tokens only; dark is unchanged):**
- `:root` light palette now uses the amber brand: `--accent` #e8900c, `--accent-2` #f5a623,
  `--on-accent` #1c1305 (dark text on amber buttons, for contrast).
- Warm neutrals instead of cool grey: `--bg` #fbf8f3, `--surface-2` #f6f1e8, `--border` #ebe3d4, `--text` #1c1708.
- Green status tokens in light mode are now amber/brown: `--ok` #b7791f, `--ok-soft` #fbf1df, `--ok-text` #7a4e0e.
  Anything that used a green "ok" background now shows a warm tint.
- Pipeline stage tints in light mode: reply teal becomes brown, meet green becomes amber.
- Light backdrop tint (`--sky-1`, `--sky-2`) is warm peach instead of lavender.

**Not changed:** Dark mode, the globe colours in `scene.js`, and the footer layout.

**Verification:** `npm run build` passes. Home page checked in Chrome in light mode: amber buttons and accents, warm background, no green.

**Still blue in light mode:** the globe's clock labels (00, 06, 18), the outer dial ring and the "09:42" timer are hard-coded lavender in the globe SVG, not theme tokens. Not changed yet.

---

## 2026-11-28: Globe and theme check (no code change)

**Request:** The globe animation looked off in dark mode after the theme work. The user said light mode
looked good, and that dark mode should go back to the original decided style (amber rim, indigo land dots,
visible grain). They asked for matching light and dark styles, and for a change log.

**What was checked:**
- Built the site and previewed it in Chrome, home page `/`, in both themes.
- **Dark mode:** matches the original design. Amber atmosphere rim, indigo land dots, dark sphere, grain present.
- **Light mode:** light background, dark sphere with amber rim and indigo dots. This is the look the user said they like.
- The globe colours are hard-coded in `src/sections/home/control/globe/scene.js`. They do not change with the theme.

**Result:** No code change. The globe in both modes matches what was described.

**Open question:** Which part of the dark mode still looks wrong? Possible candidates are the grain strength,
the indigo `--ink` bands in other sections, or a different globe section. A screenshot would help.

---

## 2026-11-28: Footer redesign (idea 1) and light / dark toggle

**Request 1:** Add a light mode and dark mode toggle, so every page can switch.

**Request 2:** Fix the footer. The industries, integrations and use cases section looked poor.
The user offered two ideas and asked for a longer footer.

**Changes:**
- `index.html`: an inline script sets `data-theme` before first paint, from the saved choice or the system setting.
- `src/lib/theme.js` (new): reads, saves and applies the theme (`localStorage` key `theme`).
- `src/components/layout/ThemeToggle.jsx` (new): Light / Dark button.
- `src/styles/index.css`:
  - The dark control-room palette now applies only under `[data-theme='dark']`, so light mode uses the light tokens.
  - `html, body` background uses `var(--bg)`.
- `src/components/layout/Footer.jsx`:
  - Full-width newsletter banner (logo, "Get outbound tips, monthly", description, signup form).
  - 4 × 2 grid of eight link groups: Product, Solutions, Resources, Developers / Company, Industries, Integrations, Use cases.
  - Theme toggle in the bottom bar.
- `src/components/layout/Layout.jsx`: removed an out-of-date comment that said there was no theme switch.

**Verification:** `npm run build` passes (380 URLs). ESLint passes on the changed files.

**Not verified:** Light mode was not checked on the other pages. The home control-room artwork may still have
hard-coded dark colours in places.

**Alternative not built:** Idea 2 (logos and 2–3 line blurbs under each group). Can be done later.

---

## Notes for next time

- `dist/` is regenerated on every build. Do not treat it as a source change.
- Changes are not committed. Commit only when asked.
- Theme colours: light tokens are in `:root` in `src/styles/index.css`. Dark tokens are under `:root[data-theme='dark']`.
