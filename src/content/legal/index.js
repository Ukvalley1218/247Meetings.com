/**
 * Legal pages (template T13, P096–P100). PLACEHOLDER drafts: text must be
 * supplied and approved by counsel before launch (WEBSITE_SPEC.md §13).
 */
export const legalPages = [
  { slug: 'privacy', title: 'Privacy policy', description: 'How 247Meetings collects, uses and protects personal data.' },
  { slug: 'terms', title: 'Terms of service', description: 'The terms that govern use of 247Meetings.' },
  { slug: 'dpa', title: 'Data processing agreement', description: 'How 247Meetings processes personal data on behalf of customers under GDPR.' },
  { slug: 'cookies', title: 'Cookie policy', description: 'Which cookies this website uses and how to manage consent.' },
  { slug: 'acceptable-use', title: 'Acceptable use policy', description: 'Anti-spam and acceptable use rules for 247Meetings customers.' },
].map((page) => ({ ...page, lastUpdated: '[Effective date]', placeholder: true }))

// English bodies live here; translations in ./<locale>/<name>.mdx (falls back to English).
const bodies = import.meta.glob(['./*.mdx', './*/*.mdx'])

export function loadLegal(slug, locale = 'en') {
  const load = (locale !== 'en' && bodies[`./${locale}/${slug}.mdx`]) || bodies[`./${slug}.mdx`]
  return load ? load() : Promise.resolve(null)
}
