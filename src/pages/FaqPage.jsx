import { useId, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import Accordion from '@/components/ui/Accordion'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import SmartLink from '@/components/ui/SmartLink'
import * as faqContent from '@/content/pages/faq'
import { useContent } from '@/content/i18n/registry'
import PageMeta from '@/components/layout/PageMeta'
import { cn } from '@/lib/cn'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

/** P010 · FAQ hub: search, topic filter, grouped accordions, FAQPage JSON-LD for every question. */
export default function FaqPage() {
  const { faqPage: page } = useContent('pages/faq', faqContent)
  const pageMeta = page.meta
  const { labels } = page
  const allFaqs = page.groups.flatMap((group) => group.items)
  const [topic, setTopic] = useState('all')
  const [query, setQuery] = useState('')
  const searchId = useId()

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return page.groups
      .filter((group) => topic === 'all' || group.id === topic)
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => !q || `${item.question} ${item.answer}`.toLowerCase().includes(q)),
      }))
      .filter((group) => group.items.length > 0)
  }, [topic, query, page.groups])

  const count = groups.reduce((sum, group) => sum + group.items.length, 0)

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: labels.home, href: '/' },
            { label: labels.faq, href: '/faq' },
          ]),
          faqJsonLd(allFaqs),
        ]}
      />

      <PageHero align="center" breadcrumbs={[{ label: labels.faq }]} title={page.hero.title} description={page.hero.description}>
        <div className="relative mx-auto mt-8 max-w-xl">
          <label htmlFor={searchId} className="sr-only">
            {labels.searchLabel}
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-faint" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="h-12 w-full rounded-full border border-border-strong bg-surface pl-12 pr-12 text-[15px] shadow-card placeholder:text-faint focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/20 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={labels.clearSearch}
              className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-surface-2"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-14">
          <nav aria-label={labels.topicsLabel} className="lg:sticky lg:top-24 lg:self-start">
            <ul className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0">
              {[{ id: 'all', label: labels.allTopics }, ...page.groups].map((group) => (
                <li key={group.id} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={topic === group.id}
                    onClick={() => setTopic(group.id)}
                    className={cn(
                      'h-10 w-full rounded-full px-4 text-left text-sm font-semibold transition-colors lg:rounded-lg',
                      topic === group.id ? 'bg-accent text-on-accent' : 'border border-border bg-surface text-muted hover:text-fg lg:border-0 lg:bg-transparent',
                    )}
                  >
                    {group.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            <p aria-live="polite" className="text-sm text-muted">
              {count} {count === 1 ? labels.questionOne : labels.questionMany}
            </p>
            {groups.length === 0 ? (
              <div className="mt-4 rounded-card border border-dashed border-border-strong p-10 text-center">
                <p className="font-semibold">{labels.noMatch.replace('{query}', query)}</p>
                <p className="mt-2 text-sm text-muted">
                  {labels.tryAnother}{' '}
                  <SmartLink href="/contact" className="font-semibold text-accent hover:underline">
                    {labels.askDirectly}
                  </SmartLink>
                  .
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-10">
                {groups.map((group) => (
                  <section key={group.id} aria-labelledby={`faq-${group.id}`} data-placeholder={group.placeholder || undefined}>
                    <h2 id={`faq-${group.id}`} className="mb-4 flex items-center gap-3 text-2xl font-semibold tracking-[-0.045em]">
                      {group.label}
                      {group.placeholder && <PlaceholderTag label={labels.sampleAnswers} />}
                    </h2>
                    <Accordion key={`${group.id}-${query}`} items={group.items} defaultOpen={null} className="animate-panel" />
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      </Section>

      <CtaBand {...page.cta} />
    </>
  )
}
