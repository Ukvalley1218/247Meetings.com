# 247Meetings marketing website

React 18 + Vite 6 + Tailwind CSS v4 + lucide-react, pre-rendered to static HTML with
vite-react-ssg. Built from `../WEBSITE_SPEC.md`. Frontend only: backend endpoints are
provided separately (see "Backend hooks").

## Commands

```bash
npm install
npm run dev        # dev server on http://localhost:5247 (and your Wi-Fi IP for phones)
npm run build      # static pre-render of every page → dist/ (+ sitemap.xml)
npm run preview    # serve dist/ on http://localhost:4247
npm run lint
```

`npm run build` writes one `index.html` per route (e.g. `dist/features/autopilot.html`)
with the page’s title, description, canonical, Open Graph tags and JSON-LD, plus
`sitemap.xml`. `robots.txt` and `llms.txt` are in `public/`.

## Deploying

Any static host works (Vercel, Netlify, Cloudflare Pages). Publish the `dist/` folder.
Pages are flat files (`dist/pricing.html` serves `/pricing`); enable clean URLs on the host. Use `dist/404.html` as the 404 page. The app (`/login`, `/register`) stays on
`app.247meetings.com`.

## Structure

```
src/
  routes.jsx    all routes; every page is a lazy route (loaded only when visited)
  main.jsx      vite-react-ssg entry
  components/   reusable building blocks (layout, ui, marketing, mocks, forms, article, docs, tools)
  sections/     page-specific sections (home, pricing, product, integrations, shared)
  templates/    the spec’s page templates (Feature, Integration, Solution, Industry, UseCase,
                Compare, Article, Docs, Legal, CaseStudy)
  pages/        one-off pages (home, pricing, hubs, tools, company)
  content/      ALL copy and data: edit text here, not in JSX
    features/ solutions/ industries/ use-cases/ integrations/ compare/   one file per page
    blog/ guides/ docs/ legal/   MDX articles (+ index.js with metadata)
  hooks/  lib/  styles/
```

## How to…

- **Change copy:** edit the files in `src/content/`.
- **Add a feature, industry, solution, use case, integration or compare page:** add one
  content file in its folder (copy an existing one). The route appears automatically.
- **Add a blog post:** add `src/content/blog/<slug>.mdx` and an entry in `src/content/blog/index.js`.
  Reading time is computed at build time.
- **Add a nav link to a page that does not exist yet:** add it to `src/content/nav.js`;
  a “Coming soon” page is generated so it never 404s.

## Backend hooks (frontend is ready; backend team provides the endpoints)

Set these in `.env.local`. Without them the site still works in demo / simulated mode.

| Variable | Used by | Without it |
|---|---|---|
| `VITE_FORM_ENDPOINT` | Demo, contact, newsletter, MCP waitlist, partner, ROI PDF, docs feedback (POST JSON) | Submissions are simulated |
| `VITE_DNS_CHECK_ENDPOINT` | Deliverability checker | Demo mode: sample result for example.com |
| `VITE_GA_ID` | GA4, loaded only after analytics cookie consent | No analytics |

The DNS checker contract is documented at the top of `src/lib/dnsCheck.js`.

## Placeholders to replace before launch (WEBSITE_SPEC.md §14)

Placeholders carry `placeholder: true` in `src/content/*` and `data-placeholder` in the DOM,
and show a yellow SAMPLE tag in dev: testimonials and logos, pricing, customer stories,
team and founder (About), careers roles and benefits, partner terms, changelog dates,
trust-center subprocessors and data location, legal page text (counsel), blog publish dates.
Compare pages need legal review (spec §17.4). Docs items marked “to confirm” need backend input.

## Known trade-offs

- **React Router v6:** vite-react-ssg supports React Router v6 only. `npm audit` reports two
  moderate React Router advisories fixed in v7 (open redirect via user-controlled link paths;
  SSR hydration error deserialization). This site uses only fixed, internal link paths and
  pre-renders its own content, so neither applies in practice. Revisit when vite-react-ssg
  supports v7.
