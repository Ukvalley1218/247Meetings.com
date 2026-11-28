import { useMemo, useState } from 'react'
import { Info } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Badge from '@/components/ui/Badge'
import CopyButton from '@/components/ui/CopyButton'
import FilterChips from '@/components/ui/FilterChips'
import SearchInput from '@/components/ui/SearchInput'
import { emailTemplates, templateIndustries, templateSteps } from '@/content/templates/cold-email-templates'
import PageMeta from '@/components/layout/PageMeta'
import { breadcrumbJsonLd } from '@/lib/seo'

const stepLabel = Object.fromEntries(templateSteps.map((s) => [s.id, s.label]))

function TemplateCard({ template }) {
  const copy = `Subject: ${template.subject}\n\n${template.body}`
  return (
    <article className="flex h-full flex-col rounded-card border border-border bg-surface shadow-card transition-colors hover:border-accent-line">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border p-5">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-1.5">
            <Badge tone="accent">{stepLabel[template.step]}</Badge>
            <Badge>{template.industry}</Badge>
          </div>
          <h2 className="mt-3 font-bold leading-snug">{template.title}</h2>
          <p className="mt-1 text-sm text-muted">For: {template.persona}</p>
        </div>
        <CopyButton text={copy} />
      </div>
      <div className="flex-1 p-5">
        <p className="text-xs font-semibold text-faint">Subject</p>
        <p className="mt-1 font-semibold">{template.subject}</p>
        <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-fg/90">{template.body}</p>
      </div>
      <p className="border-t border-border px-5 py-3 text-sm text-muted">
        <span className="font-semibold text-fg">When to use: </span>
        {template.whenToUse}
      </p>
    </article>
  )
}

/** P078 · Cold email template library: filter by industry and step, search, copy. */
export default function TemplatesLibraryPage() {
  const pageMeta = {
    title: 'Cold email templates library | 247Meetings',
    description: 'Free cold email templates for first emails, follow-ups, replies, reactivation and no-shows, filterable by industry and step, ready to copy.',
  }
  const [step, setStep] = useState('all')
  const [industry, setIndustry] = useState('all')
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return emailTemplates.filter(
      (t) =>
        (step === 'all' || t.step === step) &&
        (industry === 'all' || t.industry === industry) &&
        (!q || `${t.title} ${t.persona} ${t.subject} ${t.body}`.toLowerCase().includes(q)),
    )
  }, [step, industry, query])

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: 'Home', href: '/' },
          { label: 'Cold email templates', href: '/templates/cold-email-templates' },
        ])}
      />

      <PageHero
        align="center"
        breadcrumbs={[{ label: 'Resources' }, { label: 'Cold email templates' }]}
        title="Cold email template library"
        description="Plain, specific templates for every step of a cold email sequence. Filter by step and industry, then copy one and make it yours."
      />

      <Section>
        <div className="space-y-4">
          <FilterChips label="Filter by step" options={[{ id: 'all', label: 'All steps' }, ...templateSteps]} value={step} onChange={setStep} />
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <FilterChips
              label="Filter by industry"
              options={[{ id: 'all', label: 'All industries' }, ...templateIndustries.map((i) => ({ id: i, label: i }))]}
              value={industry}
              onChange={setIndustry}
            />
            <SearchInput value={query} onChange={setQuery} placeholder="Search templates" label="Search templates" className="md:w-64 md:shrink-0" />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-muted">
            {results.length} {results.length === 1 ? 'template' : 'templates'}
          </p>
          <p className="flex items-center gap-1.5 text-sm text-muted">
            <Info aria-hidden="true" className="size-4" />
            Replace every [bracketed] part before sending.
          </p>
        </div>

        {results.length > 0 ? (
          <ul className="mt-4 grid gap-5 md:grid-cols-2">
            {results.map((t) => (
              <li key={t.id} className="animate-panel">
                <TemplateCard template={t} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-card border border-dashed border-border-strong p-10 text-center text-muted">
            No templates match. Try another step, industry or search term.
          </p>
        )}
      </Section>

      <RelatedLinks
        eyebrow="Go further"
        title="Related resources"
        tone="muted"
        items={[
          { label: 'Subject line library', title: 'Subject lines that read like real email', href: '/templates/subject-lines' },
          { label: 'The cold email playbook', title: 'Everything from domain setup to booked meeting', href: '/guides/cold-email-playbook' },
          { label: 'AI email drafting', title: 'Let Nova write each email for each lead', href: '/features/ai-email-drafting' },
        ]}
      />
      <CtaBand title="Let Nova write and send them for you" description="Templates are a start. Nova writes a fresh email for every lead, follows up and books the meetings." />
    </>
  )
}
