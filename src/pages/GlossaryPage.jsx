import { useMemo, useState } from 'react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import SearchInput from '@/components/ui/SearchInput'
import SmartLink from '@/components/ui/SmartLink'
import { glossaryTerms } from '@/content/glossary'
import PageMeta from '@/components/layout/PageMeta'
import { absoluteUrl, breadcrumbJsonLd } from '@/lib/seo'
import { slugify } from '@/lib/slugify'
import { cn } from '@/lib/cn'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const letterOf = (term) => (/[a-z]/i.test(term[0]) ? term[0].toUpperCase() : '#')

/** Readable label for a related internal link, from its URL. */
function linkLabel(href) {
  const last = href.split('/').filter(Boolean).pop() ?? ''
  return last.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase())
}

/** P082 · Glossary: A–Z jump links, search, DefinedTermSet JSON-LD (WEBSITE_SPEC.md §7, §12). */
export default function GlossaryPage() {
  const pageMeta = {
    title: 'Cold email and sales glossary, A to Z | 247Meetings',
    description: 'Plain-language definitions of cold email, deliverability, compliance, scheduling and AI sales terms, from A/B test to warm-up.',
  }
  const [query, setQuery] = useState('')

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = glossaryTerms.filter((t) => !q || `${t.term} ${t.definition}`.toLowerCase().includes(q))
    const map = new Map()
    for (const t of filtered) {
      const letter = letterOf(t.term)
      if (!map.has(letter)) map.set(letter, [])
      map.get(letter).push(t)
    }
    return [...map.entries()]
  }, [query])

  const available = new Set(groups.map(([letter]) => letter))
  const count = groups.reduce((sum, [, items]) => sum + items.length, 0)

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: 'Home', href: '/' },
            { label: 'Glossary', href: '/glossary' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'DefinedTermSet',
            name: 'Cold email and sales glossary',
            url: absoluteUrl('/glossary'),
            hasDefinedTerm: glossaryTerms.map((t) => ({
              '@type': 'DefinedTerm',
              name: t.term,
              description: t.definition,
              url: absoluteUrl(`/glossary#${slugify(t.term)}`),
            })),
          },
        ]}
      />

      <PageHero
        align="center"
        breadcrumbs={[{ label: 'Glossary' }]}
        title="Cold email and sales glossary"
        description={`${glossaryTerms.length} terms from cold email, deliverability, compliance, scheduling and AI in sales, explained in plain words.`}
      >
        <SearchInput value={query} onChange={setQuery} placeholder="Search terms" label="Search the glossary" className="mx-auto mt-8 max-w-md" />
      </PageHero>

      <nav aria-label="Jump to letter" className="sticky top-[60px] z-30 border-b border-border bg-bg/90 backdrop-blur">
        <div className="no-scrollbar mx-auto flex max-w-[1248px] gap-1 overflow-x-auto px-4 py-2 md:justify-center md:px-6">
          {ALPHABET.map((letter) =>
            available.has(letter) ? (
              <a key={letter} href={`#letter-${letter}`} className="grid size-8 shrink-0 place-items-center rounded-md text-sm font-semibold hover:bg-accent-soft hover:text-accent">
                {letter}
              </a>
            ) : (
              <span key={letter} aria-hidden="true" className="grid size-8 shrink-0 place-items-center text-sm text-faint/60">
                {letter}
              </span>
            ),
          )}
        </div>
      </nav>

      <Section>
        <p aria-live="polite" className="mx-auto max-w-3xl text-sm text-muted">
          {count} {count === 1 ? 'term' : 'terms'}
        </p>
        <div className="mx-auto mt-6 max-w-3xl space-y-12">
          {groups.map(([letter, items]) => (
            <section key={letter} id={`letter-${letter}`} aria-labelledby={`heading-${letter}`} className="scroll-mt-32">
              <h2 id={`heading-${letter}`} className="border-b border-border pb-2 text-3xl font-semibold text-accent">
                {letter}
              </h2>
              <dl className="mt-4 divide-y divide-border">
                {items.map((t) => (
                  <div key={t.term} id={slugify(t.term)} className={cn('scroll-mt-32 py-5')}>
                    <dt className="text-lg font-bold">{t.term}</dt>
                    <dd className="mt-1.5 leading-relaxed text-muted">{t.definition}</dd>
                    {t.related?.length > 0 && (
                      <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                        {t.related.map((href) => (
                          <SmartLink key={href} href={href} className="font-semibold text-accent hover:underline">
                            {linkLabel(href)} →
                          </SmartLink>
                        ))}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            </section>
          ))}
          {count === 0 && <p className="rounded-card border border-dashed border-border-strong p-10 text-center text-muted">No terms match “{query}”.</p>}
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
