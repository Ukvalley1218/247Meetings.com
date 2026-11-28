/**
 * Blog posts (template T10 for posts, T9 for the index and categories; WEBSITE_SPEC.md §10).
 * Metadata lives here so lists do not load article bodies. Each body is
 * content/blog/<slug>.mdx, loaded only when the post is opened.
 * Publish dates are SAMPLE launch dates; set real ones when publishing.
 */
export const blogCategories = [
  { id: 'deliverability', label: 'Deliverability' },
  { id: 'outreach', label: 'Writing & follow-up' },
  { id: 'replies-and-booking', label: 'Replies & booking' },
  { id: 'ai', label: 'AI & automation' },
]

export const posts = [
  {
    slug: 'how-cold-email-works-2026',
    title: 'How cold email works in 2026',
    description: 'The full journey of a cold email today, from domain and list to inbox, reply and booked meeting, and what has changed.',
    category: 'outreach',
    published: '2026-11-26',
    featured: true,
    related: ['gmail-yahoo-bulk-sender-rules', 'follow-up-cadence', 'booking-meetings-without-ping-pong'],
  },
  {
    slug: 'gmail-yahoo-bulk-sender-rules',
    title: 'Gmail and Yahoo bulk sender rules, explained',
    description: 'What the Gmail and Yahoo sender requirements ask for, who counts as a bulk sender, and a practical checklist to stay compliant.',
    category: 'deliverability',
    published: '2026-11-24',
    related: ['spf-vs-dkim-vs-dmarc', 'bounce-rate-and-complaint-rate', 'opt-out-safe-email-footer'],
  },
  {
    slug: 'spf-vs-dkim-vs-dmarc',
    title: 'SPF vs DKIM vs DMARC: what each one does',
    description: 'A plain-language comparison of the three email authentication records, and why you need all three.',
    category: 'deliverability',
    published: '2026-11-21',
    related: ['gmail-yahoo-bulk-sender-rules', 'cold-emails-per-day-per-mailbox', 'bounce-rate-and-complaint-rate'],
  },
  {
    slug: 'cold-emails-per-day-per-mailbox',
    title: 'How many cold emails should you send per day per mailbox?',
    description: 'There is no magic number. The factors that decide a safe daily volume, how to ramp up, and the warning signs to watch.',
    metaTitle: 'How many cold emails per day per mailbox? | 247Meetings',
    category: 'deliverability',
    published: '2026-11-19',
    related: ['bounce-rate-and-complaint-rate', 'spf-vs-dkim-vs-dmarc', 'how-cold-email-works-2026'],
  },
  {
    slug: 'follow-up-cadence',
    title: 'A follow-up cadence that works',
    description: 'How many follow-ups to send, how to space them, what each step should add, and when to stop.',
    category: 'outreach',
    published: '2026-11-17',
    related: ['not-now-and-out-of-office-replies', 'how-cold-email-works-2026', 'booking-meetings-without-ping-pong'],
  },
  {
    slug: 'not-now-and-out-of-office-replies',
    title: 'How to handle “not now” and out-of-office replies',
    description: 'Why these replies are future opportunities, how to answer them, and how to come back at the right time.',
    metaTitle: 'Handling “not now” and out-of-office replies | 247Meetings',
    category: 'replies-and-booking',
    published: '2026-11-14',
    related: ['follow-up-cadence', 'booking-meetings-without-ping-pong', 'when-to-trust-your-ai'],
  },
  {
    slug: 'opt-out-safe-email-footer',
    title: 'How to write an opt-out-safe email footer',
    description: 'What a cold email footer should contain, how one-click unsubscribe works, and how to honour every opt-out.',
    category: 'outreach',
    published: '2026-11-12',
    related: ['gmail-yahoo-bulk-sender-rules', 'not-now-and-out-of-office-replies', 'bounce-rate-and-complaint-rate'],
  },
  {
    slug: 'ai-sdr-vs-human-sdr',
    title: 'AI SDR vs human SDR: an honest comparison',
    description: 'What an AI SDR does well, what a person does better, and how teams combine the two.',
    category: 'ai',
    published: '2026-11-10',
    related: ['when-to-trust-your-ai', 'what-mcp-means-for-sales-teams', 'how-cold-email-works-2026'],
  },
  {
    slug: 'when-to-trust-your-ai',
    title: 'Autonomy levels: when to trust your AI with outbound',
    description: 'Why staged autonomy works, what to review at each stage, and the signals that you are ready to move up a level.',
    metaTitle: 'When to trust your AI with outbound | 247Meetings',
    category: 'ai',
    published: '2026-11-07',
    related: ['ai-sdr-vs-human-sdr', 'what-mcp-means-for-sales-teams', 'not-now-and-out-of-office-replies'],
  },
  {
    slug: 'bounce-rate-and-complaint-rate',
    title: 'How to read your bounce rate and complaint rate',
    description: 'What the two numbers mean, what Google expects, what rising rates usually tell you, and how to respond.',
    category: 'deliverability',
    published: '2026-11-05',
    related: ['cold-emails-per-day-per-mailbox', 'gmail-yahoo-bulk-sender-rules', 'spf-vs-dkim-vs-dmarc'],
  },
  {
    slug: 'booking-meetings-without-ping-pong',
    title: 'How to book meetings without email ping-pong',
    description: 'Why scheduling loses deals, how to offer times people can accept in one reply, and how to cut no-shows.',
    category: 'replies-and-booking',
    published: '2026-11-03',
    related: ['not-now-and-out-of-office-replies', 'follow-up-cadence', 'how-cold-email-works-2026'],
  },
  {
    slug: 'what-mcp-means-for-sales-teams',
    title: 'What MCP means for sales teams',
    description: 'The Model Context Protocol in plain language, what it could change for sales workflows, and the safety questions to ask.',
    category: 'ai',
    published: '2026-11-01',
    related: ['when-to-trust-your-ai', 'ai-sdr-vs-human-sdr', 'how-cold-email-works-2026'],
  },
].map((post) => ({ ...post, author: 'team', categoryLabel: blogCategories.find((c) => c.id === post.category).label }))

export const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]))

/** Related posts as RelatedLinks items. */
export function relatedPosts(slugs) {
  return slugs
    .map((slug) => postBySlug[slug])
    .filter(Boolean)
    .map((p) => ({ label: p.title, title: p.categoryLabel, href: `/blog/${p.slug}` }))
}

// English bodies live here; translations in ./<locale>/<name>.mdx (falls back to English).
const bodies = import.meta.glob(['./*.mdx', './*/*.mdx'])

/** Lazily loads a post body: resolves to { default, frontmatter } or null if the file is missing. */
export function loadPost(slug, locale = 'en') {
  const load = (locale !== 'en' && bodies[`./${locale}/${slug}.mdx`]) || bodies[`./${slug}.mdx`]
  return load ? load() : Promise.resolve(null)
}
