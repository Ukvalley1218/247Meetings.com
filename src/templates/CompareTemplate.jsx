import { ArrowRight, Info, Scale, Users } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import ComparisonTable from '@/components/marketing/ComparisonTable'
import CompareSummary from '@/components/marketing/CompareSummary'
import CtaBand from '@/components/marketing/CtaBand'
import FaqSection from '@/components/marketing/FaqSection'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import SplitHero from '@/components/marketing/SplitHero'
import StepFlow from '@/components/marketing/StepFlow'
import WinsGrid from '@/components/marketing/WinsGrid'
import Button from '@/components/ui/Button'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import SmartLink from '@/components/ui/SmartLink'
import { site } from '@/content/site'
import PageMeta from '@/components/layout/PageMeta'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

const relatedIcons = [Users, Users, Scale]

/**
 * T7 · Compare (WEBSITE_SPEC.md §6): honest summary · feature table · where
 * they win / where we win · migration steps · FAQ · legal disclaimer.
 * Copy lives in content/compare/<slug>.js.
 */
export default function CompareTemplate({ page }) {
  const pageMeta = page.meta
  const href = `/compare/${page.slug}`

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: 'Home', href: '/' },
            { label: 'Compare', href: '/compare' },
            { label: page.name, href },
          ]),
          faqJsonLd(page.faqs),
        ]}
      />

      <SplitHero
        breadcrumbs={[{ label: 'Compare', href: '/compare' }, { label: page.name }]}
        eyebrow="Honest comparison"
        badge={page.legalReview && <PlaceholderTag label="Legal review before publishing" />}
        title={page.hero.title}
        description={page.hero.description}
        actions={
          <>
            <Button href={site.demoPath} size="lg" icon={ArrowRight}>
              Book a demo
            </Button>
            <Button href="#side-by-side" size="lg" variant="secondary">
              See the comparison
            </Button>
          </>
        }
        visual={<CompareSummary summary={page.summary} />}
      />

      <Section id="side-by-side">
        <SectionHeading eyebrow="Feature by feature" title={page.table.title} />
        <Reveal className="mt-12">
          <ComparisonTable caption={page.hero.title} columns={page.table.columns} rows={page.table.rows} />
        </Reveal>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Strengths" title="Where each option wins" description="No tool is best at everything. Here is an honest split." />
        <div className="mt-12">
          <WinsGrid them={page.wins.them} us={page.wins.us} />
        </div>
        {page.together && (
          <Reveal className="mx-auto mt-10 max-w-3xl rounded-card border border-accent-line bg-accent-soft p-6 text-center sm:p-8">
            <h3 className="text-xl font-bold">{page.together.title}</h3>
            <p className="mt-2 leading-relaxed">{page.together.text}</p>
            <SmartLink href={page.together.link.href} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
              {page.together.link.label}
              <ArrowRight aria-hidden="true" className="size-4" />
            </SmartLink>
          </Reveal>
        )}
      </Section>

      <Section>
        <SectionHeading eyebrow="Getting started" title={page.steps.title} />
        <StepFlow steps={page.steps.items} className="mt-14" />
      </Section>

      <FaqSection items={page.faqs} title="Comparison questions" />

      <section className="pb-4 pt-10">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <p className="flex items-start gap-2 text-sm text-muted">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {page.disclaimer}
          </p>
          {page.sources && (
            <div className="mt-5 rounded-card border border-border bg-surface p-5">
              <h2 className="text-sm font-semibold">Sources (checked {page.checked})</h2>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-muted">
                {page.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer nofollow" className="text-accent hover:underline">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      <RelatedLinks
        eyebrow="Keep exploring"
        title="Related pages"
        items={page.related.map((item, i) => ({ ...item, icon: relatedIcons[i] }))}
      />
      <CtaBand title={page.cta?.title} description={page.cta?.description} />
    </>
  )
}
