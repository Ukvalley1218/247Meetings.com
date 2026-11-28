import { ArrowRight, Check, Scale } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import Reveal from '@/components/marketing/Reveal'
import IconTile from '@/components/ui/IconTile'
import SmartLink from '@/components/ui/SmartLink'
import { compareHub as page, comparePages } from '@/content/compare'
import PageMeta from '@/components/layout/PageMeta'
import { spotlightHandlers } from '@/lib/spotlight'
import { breadcrumbJsonLd } from '@/lib/seo'

/** P063 · Compare hub: links to every comparison. */
export default function CompareHubPage() {
  const pageMeta = page.meta

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: 'Home', href: '/' },
          { label: 'Compare', href: '/compare' },
        ])}
      />

      <PageHero align="center" breadcrumbs={[{ label: 'Compare' }]} title={page.hero.title} description={page.hero.description}>
        <ul className="mx-auto mt-8 grid max-w-2xl gap-2 text-left sm:text-center">
          {page.principles.map((p) => (
            <li key={p} className="flex items-start gap-2 text-sm text-muted sm:justify-center">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ok" />
              {p}
            </li>
          ))}
        </ul>
      </PageHero>

      <Section>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {comparePages.map((item, i) => (
            <Reveal as="li" key={item.slug} delay={(i % 3) * 90}>
              <SmartLink
                href={`/compare/${item.slug}`}
                className="spotlight group flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
                {...spotlightHandlers}
              >
                <IconTile icon={Scale} />
                <h2 className="mt-5 text-lg font-bold group-hover:text-accent">247Meetings vs {item.name}</h2>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{item.card}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Read the comparison
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </SmartLink>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 text-center text-sm text-muted">Competitor names are trademarks of their owners. Information as of November 2026.</p>
      </Section>

      <CtaBand title="See it for yourself" description="The fairest comparison is a demo with your own leads." />
    </>
  )
}
