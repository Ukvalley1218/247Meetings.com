import { ArrowRight, Check, MapPin } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import IconTile from '@/components/ui/IconTile'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import SmartLink from '@/components/ui/SmartLink'
import * as careersContent from '@/content/pages/careers'
import { useContent } from '@/content/i18n/registry'
import PageMeta from '@/components/layout/PageMeta'
import { spotlightHandlers } from '@/lib/spotlight'
import { breadcrumbJsonLd } from '@/lib/seo'

/** P093 · Careers: values · benefits · open roles. Roles and benefits are SAMPLE. */
export default function CareersPage() {
  const { careersPage: page } = useContent('pages/careers', careersContent)
  const pageMeta = page.meta
  const { labels } = page

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: labels.home, href: '/' },
          { label: labels.careers, href: '/careers' },
        ])}
      />

      <PageHero
        breadcrumbs={[{ label: labels.careers }]}
        badge={<span className="text-sm font-semibold text-accent">{page.hero.eyebrow}</span>}
        title={page.hero.title}
        description={page.hero.description}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="#roles" size="lg" icon={ArrowRight}>
            {labels.seeRoles}
          </Button>
          <Button href="/about" size="lg" variant="secondary">
            {labels.aboutUs}
          </Button>
        </div>
      </PageHero>

      <Section>
        <SectionHeading eyebrow={page.values.eyebrow} title={page.values.title} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.values.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 90}>
              <div
                className="spotlight flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-colors hover:border-accent-line"
                {...spotlightHandlers}
              >
                <IconTile icon={item.icon} />
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="roles" tone="muted">
        <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div data-placeholder>
            <div className="flex items-center gap-3">
              <h2 className="text-[2rem] font-semibold tracking-[-0.045em]">{page.roles.title}</h2>
              <PlaceholderTag />
            </div>
            <ul className="mt-8 space-y-3">
              {page.roles.items.map((role, i) => (
                <Reveal as="li" key={role.title} delay={i * 80}>
                  <SmartLink
                    href="/contact"
                    className="group flex flex-col gap-3 rounded-card border border-border bg-bg p-5 transition-[border-color,translate] hover:-translate-y-0.5 hover:border-accent-line sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-lg font-bold group-hover:text-accent">{role.title}</p>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                        <span>{role.team}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin aria-hidden="true" className="size-3.5" />
                          {role.location}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge>{role.type}</Badge>
                      <ArrowRight aria-hidden="true" className="size-5 text-faint transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                    </div>
                  </SmartLink>
                </Reveal>
              ))}
            </ul>
            <p className="mt-6 text-muted">
              {page.roles.empty}{' '}
              <SmartLink href="/contact" className="font-semibold text-accent hover:underline">
                {labels.getInTouch}
              </SmartLink>
            </p>
          </div>

          <aside className="lg:pt-16" data-placeholder>
            <div className="rounded-card border border-border bg-bg p-6 shadow-card">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-bold">{page.benefits.title}</h2>
                <PlaceholderTag />
              </div>
              <ul className="mt-4 space-y-3">
                {page.benefits.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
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
