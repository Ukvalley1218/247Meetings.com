import { site } from '@/content/site'

/** Structured-data helpers (WEBSITE_SPEC.md §12). Render the results with <JsonLd>. */

export const absoluteUrl = (path) => new URL(path, site.url).href

/** `trail`: [{ label, href }] from Home to the current page. */
export function breadcrumbJsonLd(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  }
}

/** Organization, for the home and about pages. Add logo and sameAs links once brand assets exist. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    description: site.description,
  }
}

/** SoftwareApplication, for the product and pricing pages. No offers until pricing is final. */
export function softwareJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: site.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: site.description,
    url: site.url,
  }
}

/** HowTo. `steps`: [{ title, text }] */
export function howToJsonLd({ name, description, steps }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })),
  }
}

/** Article, for blog posts and guides. */
export function articleJsonLd({ title, description, path, published, authorName }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    datePublished: published,
    author: { '@type': 'Organization', name: authorName },
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
    mainEntityOfPage: absoluteUrl(path),
  }
}

/** `faqs`: [{ question, answer }] */
export function faqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}
