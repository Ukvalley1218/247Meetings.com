import { useMemo, useState } from 'react'
import { Check, X } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import SectionHeading from '@/components/marketing/SectionHeading'
import Badge from '@/components/ui/Badge'
import CopyButton from '@/components/ui/CopyButton'
import FilterChips from '@/components/ui/FilterChips'
import SearchInput from '@/components/ui/SearchInput'
import { subjectCategories, subjectLines } from '@/content/templates/subject-lines'
import PageMeta from '@/components/layout/PageMeta'
import { breadcrumbJsonLd } from '@/lib/seo'

const categoryLabel = Object.fromEntries(subjectCategories.map((c) => [c.id, c.label]))

const dos = ['Keep it short and specific', 'Write like an internal email', 'Name the topic, not a promise', 'Use the lead’s company or role when it helps']
const donts = ['Fake “Re:” or “Fwd:” on a first email', 'ALL CAPS, emojis or exclamation marks', 'Words like “free” or “guaranteed”', 'False urgency or clickbait']

/** P079 · Subject line library: filter by category, search, copy. */
export default function SubjectLinesPage() {
  const pageMeta = {
    title: 'Cold email subject line library | 247Meetings',
    description: 'Cold email subject lines for first emails, follow-ups, events, reactivation and scheduling, with a note on why each works. Copy and adapt.',
  }
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return subjectLines.filter(
      (s) => (category === 'all' || s.category === category) && (!q || `${s.text} ${s.why}`.toLowerCase().includes(q)),
    )
  }, [category, query])

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: 'Home', href: '/' },
          { label: 'Subject lines', href: '/templates/subject-lines' },
        ])}
      />

      <PageHero
        align="center"
        breadcrumbs={[{ label: 'Resources' }, { label: 'Subject lines' }]}
        title="Subject line library"
        description="Subject lines that read like a real email from a real person. Each one comes with a short note on why it works."
      />

      <Section>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <FilterChips label="Filter by category" options={[{ id: 'all', label: 'All' }, ...subjectCategories]} value={category} onChange={setCategory} />
          <SearchInput value={query} onChange={setQuery} placeholder="Search subject lines" label="Search subject lines" className="md:w-64 md:shrink-0" />
        </div>
        <p aria-live="polite" className="mt-6 text-sm text-muted">
          {results.length} subject {results.length === 1 ? 'line' : 'lines'} · replace [bracketed] parts before sending
        </p>
        <ul className="mt-4 divide-y divide-border rounded-card border border-border bg-surface shadow-card">
          {results.map((line) => (
            <li key={line.text} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-lg font-semibold">{line.text}</p>
                <p className="mt-1 text-sm text-muted">{line.why}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <Badge>{categoryLabel[line.category]}</Badge>
                <CopyButton text={line.text} />
              </div>
            </li>
          ))}
          {results.length === 0 && <li className="p-10 text-center text-muted">No subject lines match. Try another category or search term.</li>}
        </ul>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Rules of thumb" title="What makes a good cold email subject line" />
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          <div className="rounded-card border border-border bg-bg p-6">
            <h3 className="font-bold">Do</h3>
            <ul className="mt-4 space-y-3">
              {dos.map((d) => (
                <li key={d} className="flex gap-2.5">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ok" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-card border border-border bg-bg p-6">
            <h3 className="font-bold">Avoid</h3>
            <ul className="mt-4 space-y-3">
              {donts.map((d) => (
                <li key={d} className="flex gap-2.5">
                  <X aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-danger-text" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <RelatedLinks
        eyebrow="Go further"
        title="Related resources"
        items={[
          { label: 'Cold email templates', title: 'Full emails for every step of a sequence', href: '/templates/cold-email-templates' },
          { label: 'How cold email works in 2026', title: 'From domain to booked meeting', href: '/blog/how-cold-email-works-2026' },
          { label: 'AI email drafting', title: 'Subject lines written for each lead', href: '/features/ai-email-drafting' },
        ]}
      />
      <CtaBand />
    </>
  )
}
