import { Clock } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import NewsletterForm from '@/components/forms/NewsletterForm'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import Reveal from '@/components/marketing/Reveal'
import Badge from '@/components/ui/Badge'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import * as changelogContent from '@/content/pages/changelog'
import { useContent } from '@/content/i18n/registry'
import PageMeta from '@/components/layout/PageMeta'
import { breadcrumbJsonLd } from '@/lib/seo'

/** P009 · Changelog: releases as a timeline, upcoming list, subscribe. Entries are SAMPLE. */
export default function ChangelogPage() {
  const { changelogPage: page } = useContent('pages/changelog', changelogContent)
  const pageMeta = page.meta
  const { labels } = page

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: labels.home, href: '/' },
          { label: labels.changelog, href: '/changelog' },
        ])}
      />

      <PageHero breadcrumbs={[{ label: labels.changelog }]} title={page.hero.title} description={page.hero.description}>
        <div className="mt-6 max-w-md">
          <NewsletterForm />
        </div>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_300px] lg:gap-16">
          <ol className="relative space-y-12" data-placeholder>
            <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-border md:left-[159px]" />
            {page.releases.map((release, i) => (
              <Reveal as="li" key={release.version} delay={i * 60} className="relative grid gap-3 pl-8 md:grid-cols-[136px_1fr] md:gap-10 md:pl-0">
                <span aria-hidden="true" className="absolute left-0 top-1.5 size-[15px] rounded-full border-4 border-bg bg-accent md:left-[152px]" />
                <div className="md:pt-0.5 md:text-right">
                  <p className="text-sm font-semibold">{release.version}</p>
                  <p className="mt-0.5 flex items-center gap-2 text-sm text-muted md:justify-end">
                    {release.date}
                    <PlaceholderTag />
                  </p>
                </div>
                <article className="rounded-card border border-border bg-surface p-6 shadow-card md:ml-6">
                  <h2 className="text-xl font-bold">{release.title}</h2>
                  <p className="mt-1 text-muted">{release.summary}</p>
                  <ul className="mt-5 space-y-3">
                    {release.changes.map((change) => {
                      const type = page.types[change.type]
                      return (
                        <li key={change.text} className="flex items-start gap-3">
                          <Badge tone={type.tone} className="mt-0.5 w-[76px] justify-center">
                            {type.label}
                          </Badge>
                          <span className="leading-relaxed">{change.text}</span>
                        </li>
                      )
                    })}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ol>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-card border border-border bg-surface p-6 shadow-card">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <Clock aria-hidden="true" className="size-5 text-warn" />
                {page.upcoming.title}
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                {page.upcoming.items.map((item) => (
                  <li key={item} className="flex gap-2.5 leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-warn" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <CtaBand {...page.cta} />
    </>
  )
}
