import { Briefcase, Mail, Quote, ShieldCheck, UserRound } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import IconTile from '@/components/ui/IconTile'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import * as aboutContent from '@/content/pages/about'
import { useContent } from '@/content/i18n/registry'
import PageMeta from '@/components/layout/PageMeta'
import { spotlightHandlers } from '@/lib/spotlight'
import { breadcrumbJsonLd, organizationJsonLd } from '@/lib/seo'

const nextIcons = { '/careers': Briefcase, '/security': ShieldCheck, '/contact': Mail }

/** P005 · Template T14: story · mission · principles · team (placeholder) · next steps · CTA. */
export default function AboutPage() {
  const { aboutPage: page } = useContent('pages/about', aboutContent)
  const pageMeta = page.meta
  const { story, labels } = page

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { label: labels.home, href: '/' },
            { label: labels.about, href: '/about' },
          ]),
        ]}
      />

      <PageHero
        breadcrumbs={[{ label: labels.about }]}
        badge={<span className="text-sm font-semibold text-accent">{page.hero.eyebrow}</span>}
        title={page.hero.title}
        description={page.hero.description}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <SectionHeading align="left" eyebrow={story.eyebrow} title={story.title} />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
              {story.paragraphs.map((p, i) => (
                <Reveal as="p" key={i} delay={i * 80}>
                  {p}
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal variant="right" className="lg:pt-24" data-placeholder={story.founderNote.placeholder || undefined}>
            <figure className="rounded-[20px] border border-accent-line bg-surface p-8 shadow-pop">
              <div className="flex items-start justify-between gap-3">
                <Quote aria-hidden="true" className="size-8 text-accent" />
                {story.founderNote.placeholder && <PlaceholderTag />}
              </div>
              <blockquote className="mt-4 text-lg font-medium leading-relaxed">{story.founderNote.text}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="grid size-11 place-items-center rounded-full bg-accent-soft text-accent">
                  <UserRound aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">{story.founderNote.name}</span>
                  <span className="block text-sm text-muted">{story.founderNote.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Section>

      <section aria-label={labels.mission} className="relative overflow-hidden border-y border-border bg-surface py-16 lg:py-24">
        <div aria-hidden="true" className="blob float-a left-1/4 -top-24 size-72 bg-accent" />
        <div aria-hidden="true" className="blob float-b -bottom-24 right-1/4 size-64 bg-accent-2" />
        <Reveal variant="scale" className="relative mx-auto max-w-4xl px-4 text-center md:px-6">
          <p className="text-sm font-semibold text-accent">{labels.mission}</p>
          <p className="mt-5 text-balance text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-[2.25rem] lg:text-[2.75rem]">
            {page.mission}
          </p>
        </Reveal>
      </section>

      <Section>
        <SectionHeading eyebrow={page.principles.eyebrow} title={page.principles.title} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.principles.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 90}>
              <div
                className="spotlight group flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
                {...spotlightHandlers}
              >
                <IconTile icon={item.icon} className="transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow={page.team.eyebrow} title={page.team.title} description={page.team.description} />
        <ul className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-3" data-placeholder>
          {page.team.members.map((member, i) => (
            <Reveal as="li" key={member.role} delay={i * 90}>
              <div className="flex h-full flex-col items-center rounded-card border border-dashed border-border-strong bg-bg p-6 text-center">
                <span className="grid size-20 place-items-center rounded-full bg-accent-soft text-accent">
                  <UserRound aria-hidden="true" className="size-9" />
                </span>
                <p className="mt-4 font-bold">{member.name}</p>
                <p className="text-sm text-muted">{member.role}</p>
                <PlaceholderTag className="mt-3" />
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <RelatedLinks
        eyebrow={labels.relatedEyebrow}
        title={labels.relatedTitle}
        items={page.next.map((item) => ({ ...item, icon: nextIcons[item.href] }))}
      />
      <CtaBand {...page.cta} />
    </>
  )
}
