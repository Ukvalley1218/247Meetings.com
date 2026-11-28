/**
 * Long-form guides (template T10, P075–P077). Metadata lives here so lists and
 * routes do not load article bodies; each body is an MDX file with the same slug,
 * loaded only when the guide is opened. Reading time is computed at build time.
 */
export const guides = [
  {
    slug: 'cold-email-playbook',
    title: 'The cold email playbook',
    description:
      'Everything that turns a list into meetings: deliverability, targeting, writing, follow-up, replies, booking, compliance and measurement.',
    metaTitle: 'The cold email playbook (2026 guide) | 247Meetings',
    category: 'Guide',
    author: 'team',
    published: '2026-11-26',
    related: [
      { label: 'Email deliverability guide', title: 'Get sales email into the inbox', href: '/guides/email-deliverability' },
      { label: 'A follow-up cadence that works', title: 'Writing & follow-up', href: '/blog/follow-up-cadence' },
      { label: 'Reply handling', title: 'The nine reply types and what to do with each', href: '/features/reply-handling' },
    ],
  },
  {
    slug: 'email-deliverability',
    title: 'Email deliverability guide',
    description:
      'How inbox placement really works, and how to set up, ramp, monitor and protect the domains and mailboxes you send sales email from.',
    metaTitle: 'Email deliverability guide for sales teams | 247Meetings',
    category: 'Guide',
    author: 'team',
    published: '2026-11-26',
    related: [
      { label: 'SPF, DKIM and DMARC explained', title: 'The three records, in plain language', href: '/guides/spf-dkim-dmarc' },
      { label: 'How to read your bounce rate and complaint rate', title: 'Deliverability', href: '/blog/bounce-rate-and-complaint-rate' },
      { label: 'Deliverability guardrails', title: 'How Nova protects your sending domain', href: '/features/deliverability-guardrails' },
    ],
  },
  {
    slug: 'spf-dkim-dmarc',
    title: 'SPF, DKIM and DMARC explained',
    description:
      'What the three email authentication records do, how to set them up safely, the common mistakes, and what 247Meetings checks for you.',
    metaTitle: 'SPF, DKIM and DMARC explained | 247Meetings',
    category: 'Guide',
    author: 'team',
    published: '2026-11-26',
    related: [
      { label: 'Email deliverability guide', title: 'Get sales email into the inbox', href: '/guides/email-deliverability' },
      { label: 'Gmail and Yahoo bulk sender rules, explained', title: 'Deliverability', href: '/blog/gmail-yahoo-bulk-sender-rules' },
      { label: 'Free deliverability checker', title: 'Check your domain’s records', href: '/tools/deliverability-checker' },
    ],
  },
]

export const guideBySlug = Object.fromEntries(guides.map((g) => [g.slug, g]))

// English bodies live here; translations in ./<locale>/<name>.mdx (falls back to English).
const bodies = import.meta.glob(['./*.mdx', './*/*.mdx'])

/** Lazily loads a guide body: resolves to { default, frontmatter } or null if the file is missing. */
export function loadGuide(slug, locale = 'en') {
  const load = (locale !== 'en' && bodies[`./${locale}/${slug}.mdx`]) || bodies[`./${slug}.mdx`]
  return load ? load() : Promise.resolve(null)
}
