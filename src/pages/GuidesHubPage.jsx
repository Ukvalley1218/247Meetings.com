import { ArrowRight, BookOpen, Calculator, FileText, ShieldCheck } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import RelatedLinks from '@/components/marketing/RelatedLinks'
import Reveal from '@/components/marketing/Reveal'
import Badge from '@/components/ui/Badge'
import IconTile from '@/components/ui/IconTile'
import SmartLink from '@/components/ui/SmartLink'
import { guides } from '@/content/guides'
import PageMeta from '@/components/layout/PageMeta'
import { spotlightHandlers } from '@/lib/spotlight'
import { breadcrumbJsonLd } from '@/lib/seo'

const guideIcons = { 'cold-email-playbook': BookOpen, 'email-deliverability': ShieldCheck, 'spf-dkim-dmarc': FileText }

/** P074 · Guides hub: every long-form guide, plus tools and templates. */
export default function GuidesHubPage() {
  const pageMeta = {
    title: 'Guides: cold email and deliverability | 247Meetings',
    description: 'In-depth guides to cold email, deliverability and email authentication, written for sales teams, founders and RevOps.',
  }

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={breadcrumbJsonLd([
          { label: 'Home', href: '/' },
          { label: 'Guides', href: '/guides' },
        ])}
      />

      <PageHero
        align="center"
        breadcrumbs={[{ label: 'Guides' }]}
        title="Guides"
        description="In-depth, practical guides to running outbound well: from your first DNS record to a booked meeting."
      />

      <Section>
        <ul className="grid gap-5 lg:grid-cols-3">
          {guides.map((guide, i) => (
            <Reveal as="li" key={guide.slug} delay={i * 90}>
              <SmartLink
                href={`/guides/${guide.slug}`}
                className="spotlight group flex h-full flex-col rounded-card border border-border bg-surface p-7 shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
                {...spotlightHandlers}
              >
                <div className="flex items-start justify-between">
                  <IconTile icon={guideIcons[guide.slug] ?? BookOpen} />
                  <Badge tone="accent">{guide.category}</Badge>
                </div>
                <h2 className="mt-6 text-xl font-bold group-hover:text-accent">{guide.title}</h2>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{guide.description}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Read the guide
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </SmartLink>
            </Reveal>
          ))}
        </ul>
      </Section>

      <RelatedLinks
        eyebrow="Put it into practice"
        title="Tools and templates"
        tone="muted"
        items={[
          { label: 'Deliverability checker', title: 'Check SPF, DKIM and DMARC for any domain', href: '/tools/deliverability-checker', icon: ShieldCheck },
          { label: 'ROI calculator', title: 'Cost per meeting with your own numbers', href: '/tools/roi-calculator', icon: Calculator },
          { label: 'The blog', title: 'Shorter articles on outbound and AI', href: '/blog', icon: FileText },
        ]}
      />
      <CtaBand />
    </>
  )
}
