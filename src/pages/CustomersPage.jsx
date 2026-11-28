import { ArrowRight, Building2 } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import Reveal from '@/components/marketing/Reveal'
import Badge from '@/components/ui/Badge'
import IconTile from '@/components/ui/IconTile'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import SmartLink from '@/components/ui/SmartLink'
import { caseStudies } from '@/content/customers'
import PageMeta from '@/components/layout/PageMeta'
import { spotlightHandlers } from '@/lib/spotlight'
import { breadcrumbJsonLd } from '@/lib/seo'

/** P083 · Customers index. Stories are SAMPLE until real ones are approved. */
export default function CustomersPage() {
  const pageMeta = {
    title: 'Customer stories | 247Meetings',
    description: 'How teams use Nova to answer replies, book meetings and protect their sending domain.',
  }

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: 'Home', href: '/' },
          { label: 'Customers', href: '/customers' },
        ])}
      />

      <PageHero
        align="center"
        breadcrumbs={[{ label: 'Customers' }]}
        title="Customer stories"
        description="How teams use Nova to answer every reply, book meetings on the right calendar and keep their domain safe."
      />

      <Section>
        <ul className="grid gap-5 lg:grid-cols-3" data-placeholder>
          {caseStudies.map((story, i) => (
            <Reveal as="li" key={story.slug} delay={i * 90}>
              <SmartLink
                href={`/customers/${story.slug}`}
                className="spotlight group flex h-full flex-col rounded-card border border-border bg-surface p-7 shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
                {...spotlightHandlers}
              >
                <div className="flex items-start justify-between gap-3">
                  <IconTile icon={Building2} />
                  {story.placeholder && <PlaceholderTag />}
                </div>
                <p className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted">
                  <span className="font-semibold text-fg">{story.company}</span>
                  <Badge>{story.industry}</Badge>
                </p>
                <h2 className="mt-3 text-xl font-bold leading-snug group-hover:text-accent">{story.headline}</h2>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{story.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Read the story
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </SmartLink>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand title="Want to be our next story?" description="See what Nova would do for your team in a 30-minute demo." />
    </>
  )
}
