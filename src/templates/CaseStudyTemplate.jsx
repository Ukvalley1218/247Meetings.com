import { Building2, MapPin, Users } from 'lucide-react'
import Breadcrumbs from '@/components/layout/Breadcrumbs'
import Container from '@/components/layout/Container'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import QuoteBlock from '@/components/marketing/QuoteBlock'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Reveal from '@/components/marketing/Reveal'
import Badge from '@/components/ui/Badge'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import { featurePageBySlug } from '@/content/features'
import { features } from '@/content/nav'
import PageMeta from '@/components/layout/PageMeta'
import { breadcrumbJsonLd } from '@/lib/seo'

/** P084 · Case study template: hero · facts · challenge · approach · results · quote · features used. */
export default function CaseStudyTemplate({ story }) {
  const pageMeta = { title: `${story.company} customer story | 247Meetings`, description: story.summary }

  const used = story.features.map((slug) => {
    const nav = features.find((f) => f.href === `/features/${slug}`)
    return { label: nav.label, title: nav.title, href: nav.href, icon: featurePageBySlug[slug]?.icon }
  })
  const facts = [
    { icon: Building2, label: 'Industry', value: story.industry },
    { icon: Users, label: 'Company size', value: story.size },
    { icon: MapPin, label: 'Region', value: story.region },
  ]

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: 'Home', href: '/' },
          { label: 'Customers', href: '/customers' },
          { label: story.company, href: `/customers/${story.slug}` },
        ])}
      />

      <header className="relative overflow-hidden border-b border-border" data-placeholder={story.placeholder || undefined}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,var(--accent-soft),transparent)]" />
        <Container className="relative pb-14 pt-8 lg:pb-20 lg:pt-12">
          <Breadcrumbs items={[{ label: 'Customers', href: '/customers' }, { label: story.company }]} />
          <div className="enter mx-auto mt-10 max-w-3xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Badge tone="accent">Customer story</Badge>
              {story.placeholder && <PlaceholderTag />}
            </div>
            <p className="mt-5 text-lg font-semibold text-muted">{story.company}</p>
            <h1 className="mt-2 text-balance text-[2.25rem] font-semibold leading-[1.1] tracking-tight sm:text-[2.75rem] lg:text-[3.25rem]">
              {story.headline}
            </h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">{story.summary}</p>
          </div>
          <dl className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 rounded-card border border-border bg-surface p-4">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-accent" />
                <div>
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      <Section>
        <div className="mx-auto max-w-3xl space-y-12">
          {[
            { title: 'The challenge', paragraphs: story.challenge },
            { title: 'What they did', paragraphs: story.approach },
          ].map((block) => (
            <Reveal key={block.title}>
              <h2 className="text-2xl font-semibold tracking-[-0.045em]">{block.title}</h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
                {block.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          ))}

          <Reveal data-placeholder={story.placeholder || undefined}>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-semibold tracking-[-0.045em]">The results</h2>
              {story.placeholder && <PlaceholderTag label="Sample numbers" />}
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {story.results.map((r) => (
                <li key={r.label} className="rounded-card border border-border bg-surface p-5 shadow-card">
                  <p className="text-3xl font-semibold text-accent">{r.value}</p>
                  <p className="mt-2 text-sm text-muted">{r.label}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="muted">
        <QuoteBlock text={story.quote.text} name={story.quote.name} role={`${story.quote.role}, ${story.company}`} placeholder={story.placeholder} />
      </Section>

      <RelatedLinks eyebrow="Features used" title={`What ${story.company} used`} items={used} />
      <CtaBand />
    </>
  )
}
