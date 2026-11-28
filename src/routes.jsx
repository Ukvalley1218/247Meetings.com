/**
 * Route table (WEBSITE_SPEC.md §4.1). Every page is a lazy route: its template and content load
 * only when visited, which keeps the main bundle small. At build time vite-react-ssg resolves
 * each route and writes static HTML.
 *
 * Languages (docs/i18n.md): every route is defined once by `buildRoutes(locale)`. English lives
 * at the root; a translated page (listed in content/i18n/translated.js) also gets /es, /de, /fr
 * and /hi copies. Each route lists the content ids it reads; their translations are preloaded
 * before the page renders, so the static HTML is already in the right language.
 */
import Layout from '@/components/layout/Layout'
import * as blogIndex from '@/content/blog'
import * as customersIndex from '@/content/customers'
import * as docsIndex from '@/content/docs'
import * as guidesIndex from '@/content/guides'
import * as legalIndex from '@/content/legal'
import { allNavLinks } from '@/content/nav'
import { localizeModule, preloadContent } from '@/content/i18n/registry'
import { OTHER_LOCALES, TRANSLATED_PATHS } from '@/lib/i18n'

/** Content modules by folder, loaded on demand. */
const contentModules = {
  features: import.meta.glob('./content/features/*.js'),
  solutions: import.meta.glob('./content/solutions/*.js'),
  industries: import.meta.glob('./content/industries/*.js'),
  'use-cases': import.meta.glob('./content/use-cases/*.js'),
  integrations: import.meta.glob('./content/integrations/*.js'),
  compare: import.meta.glob('./content/compare/*.js'),
}
const NOT_PAGES = new Set(['index', 'shared', 'crm'])
/** Every industry id, so each industry page can show translated titles for its related pages. */
const industryIds = Object.keys(contentModules.industries)
  .map((file) => `industries/${file.match(/\/([^/]+)\.js$/)[1]}`)
  .filter((id) => !id.endsWith('/index'))

const templates = {
  features: () => import('@/templates/FeatureTemplate'),
  solutions: () => import('@/templates/SolutionTemplate'),
  industries: () => import('@/templates/IndustryTemplate'),
  'use-cases': () => import('@/templates/UseCaseTemplate'),
  integrations: () => import('@/templates/IntegrationTemplate'),
  compare: () => import('@/templates/CompareTemplate'),
}

/**
 * Content ids every translated route preloads (shared sections that read content modules).
 * Page-specific ids are listed on each route below.
 */
const SHARED_IDS = ['faqs', 'pricing', 'testimonials', 'site']

const articleTemplate = () => import('@/templates/ArticleTemplate')

/** All built pages for one language. `prefix` is '' for English, 'de/' for German, … */
function buildRoutes(locale) {
  const prefix = locale === 'en' ? '' : `${locale}/`

  /** A page component with no props, plus the content ids it reads. */
  const page = (path, load, ids = []) => ({
    path,
    lazy: async () => {
      const [mod] = await Promise.all([load(), preloadContent(locale, [...SHARED_IDS, ...ids])])
      return { Component: mod.default }
    },
  })

  /** A template + content file route, e.g. /features/autopilot. */
  const contentRoutes = (folder, extraIds = []) =>
    Object.keys(contentModules[folder])
      .map((file) => file.match(/\/([^/]+)\.js$/)[1])
      .filter((slug) => !NOT_PAGES.has(slug))
      .map((slug) => ({
        path: `${folder}/${slug}`,
        lazy: async () => {
          const id = `${folder}/${slug}`
          const [template, content] = await Promise.all([
            templates[folder](),
            contentModules[folder][`./content/${folder}/${slug}.js`](),
            preloadContent(locale, [...SHARED_IDS, id, `${folder}/index`, ...extraIds]),
          ])
          const Template = template.default
          const data = localizeModule(content, id, locale).default
          return { Component: () => <Template page={data} /> }
        },
      }))

  /** A template whose MDX body is preloaded so the static HTML contains the full text. */
  const mdxRoute = (path, loadTemplate, ids, getProps) => ({
    path,
    lazy: async () => {
      await preloadContent(locale, [...SHARED_IDS, ...ids])
      const props = getProps()
      const [template, body] = await Promise.all([loadTemplate(), props.loadBody()])
      const Template = template.default
      const { loadBody: _loadBody, ...rest } = props
      return { Component: () => <Template {...rest} initialModule={body} /> }
    },
  })

  const blog = () => localizeModule(blogIndex, 'blog/index', locale)
  const guides = () => localizeModule(guidesIndex, 'guides/index', locale)
  const docs = () => localizeModule(docsIndex, 'docs/index', locale)
  const legal = () => localizeModule(legalIndex, 'legal/index', locale)
  const customers = () => localizeModule(customersIndex, 'customers/index', locale)

  const routes = [
    page('product', () => import('@/pages/ProductPage'), ['pages/product', 'home']),
    page('how-it-works', () => import('@/pages/HowItWorksPage'), ['pages/how-it-works']),
    page('pricing', () => import('@/pages/PricingPage'), ['pricing']),
    page('demo', () => import('@/pages/DemoPage'), ['pages/demo']),
    page('contact', () => import('@/pages/ContactPage'), ['pages/contact']),
    page('thank-you', () => import('@/pages/ThankYouPage'), ['pages/thank-you']),
    page('integrations', () => import('@/pages/IntegrationsHubPage'), ['pages/integrations', 'integrations/index']),
    page('about', () => import('@/pages/AboutPage'), ['pages/about']),
    page('security', () => import('@/pages/SecurityPage'), ['pages/security']),
    page('changelog', () => import('@/pages/ChangelogPage'), ['pages/changelog']),
    page('faq', () => import('@/pages/FaqPage'), ['pages/faq']),
    page('careers', () => import('@/pages/CareersPage'), ['pages/careers']),
    page('partners', () => import('@/pages/PartnersPage'), ['pages/partners']),
    page('trust', () => import('@/pages/TrustPage'), ['pages/trust']),
    page('compare', () => import('@/pages/CompareHubPage'), ['compare/index']),
    page('guides', () => import('@/pages/GuidesHubPage'), ['guides/index']),
    page('blog', () => import('@/pages/BlogIndexPage'), ['blog/index']),
    page('templates/cold-email-templates', () => import('@/pages/TemplatesLibraryPage'), ['templates/cold-email-templates']),
    page('templates/subject-lines', () => import('@/pages/SubjectLinesPage'), ['templates/subject-lines']),
    page('glossary', () => import('@/pages/GlossaryPage'), ['glossary']),
    page('customers', () => import('@/pages/CustomersPage'), ['customers/index']),
    page('tools/roi-calculator', () => import('@/pages/RoiCalculatorPage'), ['pages/roi-calculator']),
    page('tools/deliverability-checker', () => import('@/pages/DeliverabilityCheckerPage'), ['pages/deliverability-checker']),

    ...contentRoutes('features'),
    ...contentRoutes('solutions'),
    ...contentRoutes('industries', industryIds),
    ...contentRoutes('use-cases'),
    ...contentRoutes('integrations'),
    ...contentRoutes('compare', ['compare/shared']),

    ...blogIndex.blogCategories.map((c) => ({
      path: `blog/category/${c.id}`,
      lazy: async () => {
        const [mod] = await Promise.all([import('@/pages/BlogIndexPage'), preloadContent(locale, [...SHARED_IDS, 'blog/index'])])
        const BlogIndexPage = mod.default
        return { Component: () => <BlogIndexPage categoryId={c.id} /> }
      },
    })),
    ...blogIndex.posts.map((post) =>
      mdxRoute(`blog/${post.slug}`, articleTemplate, ['blog/index'], () => {
        const { posts, relatedPosts } = blog()
        const entry = posts.find((p) => p.slug === post.slug)
        return {
          entry,
          section: { label: 'Blog', href: '/blog' },
          load: (slug) => blogIndex.loadPost(slug, locale),
          loadBody: () => blogIndex.loadPost(post.slug, locale),
          relatedEntries: relatedPosts(entry.related),
        }
      }),
    ),
    ...guidesIndex.guides.map((guide) =>
      mdxRoute(`guides/${guide.slug}`, articleTemplate, ['guides/index'], () => {
        const entry = guides().guides.find((g) => g.slug === guide.slug)
        return {
          entry,
          section: { label: 'Guides', href: '/guides' },
          load: (slug) => guidesIndex.loadGuide(slug, locale),
          loadBody: () => guidesIndex.loadGuide(guide.slug, locale),
          relatedEntries: entry.related,
        }
      }),
    ),
    ...docsIndex.docsPages.map((p) =>
      mdxRoute(p.href.slice(1), () => import('@/templates/DocsTemplate'), ['docs/index'], () => {
        const localized = docs().docsPages.find((d) => d.href === p.href)
        return { page: localized, loadBody: () => docsIndex.loadDoc(p.file, locale) }
      }),
    ),
    ...legalIndex.legalPages.map((p) =>
      mdxRoute(p.slug, () => import('@/templates/LegalTemplate'), ['legal/index'], () => {
        const localized = legal().legalPages.find((l) => l.slug === p.slug)
        return { page: localized, loadBody: () => legalIndex.loadLegal(p.slug, locale) }
      }),
    ),
    ...customersIndex.caseStudies.map((s) => ({
      path: `customers/${s.slug}`,
      lazy: async () => {
        const [mod] = await Promise.all([import('@/templates/CaseStudyTemplate'), preloadContent(locale, [...SHARED_IDS, 'customers/index'])])
        const CaseStudyTemplate = mod.default
        const story = customers().caseStudies.find((c) => c.slug === s.slug)
        return { Component: () => <CaseStudyTemplate story={story} /> }
      },
    })),
  ]

  return routes.map((r) => ({ ...r, path: prefix + r.path }))
}

const englishRoutes = buildRoutes('en')

/** Translated copies: only pages listed in content/i18n/translated.js. */
const translatedRoutes = OTHER_LOCALES.flatMap((code) =>
  buildRoutes(code).filter((r) => TRANSLATED_PATHS.has(`/${r.path.slice(code.length + 1)}`)),
)

/** Every nav/footer link without a real page gets a "Coming soon" page, so nothing 404s. */
const built = new Set(['/', ...englishRoutes.map((r) => `/${r.path}`)])
const seen = new Set()
const comingSoonRoutes = allNavLinks
  .filter((link) => link.href?.startsWith('/') && !link.href.includes('#') && !built.has(link.href))
  .filter((link) => !seen.has(link.href) && seen.add(link.href))
  .map((link) => ({
    path: link.href.slice(1),
    lazy: async () => {
      const ComingSoonPage = (await import('@/pages/ComingSoonPage')).default
      return { Component: () => <ComingSoonPage page={link} /> }
    },
  }))

const homeRoute = (locale) => ({
  ...(locale === 'en' ? { index: true } : { path: locale }),
  lazy: async () => {
    const [mod] = await Promise.all([import('@/pages/HomePage'), preloadContent(locale, SHARED_IDS)])
    return { Component: mod.default }
  },
})

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      homeRoute('en'),
      ...OTHER_LOCALES.map(homeRoute),
      ...englishRoutes,
      ...translatedRoutes,
      ...comingSoonRoutes,
      { path: '404', lazy: async () => ({ Component: (await import('@/pages/NotFoundPage')).default }) },
      { path: '*', lazy: async () => ({ Component: (await import('@/pages/NotFoundPage')).default }) },
    ],
  },
]
