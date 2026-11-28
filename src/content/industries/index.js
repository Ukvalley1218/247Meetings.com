/**
 * Industry pages (template T5, P047–P056). To add one, create
 * content/industries/<slug>.js (copy saas.js) and add it below.
 * Every sample person and company must be fictional (WEBSITE_SPEC.md §10).
 */
import consulting from './consulting'
import ecommerce from './ecommerce'
import education from './education'
import fintech from './fintech'
import healthcare from './healthcare'
import itServices from './it-services'
import logistics from './logistics'
import manufacturing from './manufacturing'
import realEstate from './real-estate'
import saas from './saas'

export const industryPages = [
  saas,
  itServices,
  fintech,
  healthcare,
  realEstate,
  manufacturing,
  consulting,
  ecommerce,
  education,
  logistics,
]

export const industryPageBySlug = Object.fromEntries(industryPages.map((page) => [page.slug, page]))
