import { ArrowRight, FileText } from 'lucide-react'
import JsonLd from '@/components/layout/JsonLd'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import DataTable from '@/components/marketing/DataTable'
import FaqSection from '@/components/marketing/FaqSection'
import PageHero from '@/components/marketing/PageHero'
import Reveal from '@/components/marketing/Reveal'
import SectionHeading from '@/components/marketing/SectionHeading'
import IconTile from '@/components/ui/IconTile'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import SmartLink from '@/components/ui/SmartLink'
import * as trustContent from '@/content/pages/trust'
import { useContent } from '@/content/i18n/registry'
import PageMeta from '@/components/layout/PageMeta'
import { spotlightHandlers } from '@/lib/spotlight'
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo'

/** P095 · Trust center: pillars · subprocessors · data · documents · FAQ. Several values are placeholders. */
export default function TrustPage() {
  const { trustPage: page } = useContent('pages/trust', trustContent)
  const pageMeta = page.meta
  const { labels } = page

  return (
    <>
      <PageMeta {...pageMeta} />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { label: labels.home, href: '/' },
            { label: labels.trustCenter, href: '/trust' },
          ]),
          faqJsonLd(page.faqs),
        ]}
      />

      <PageHero
        breadcrumbs={[{ label: labels.trustCenter }]}
        badge={<span className="text-sm font-semibold text-accent">{page.hero.eyebrow}</span>}
        title={page.hero.title}
        description={page.hero.description}
      />

      <Section>
        <ul className="grid gap-5 md:grid-cols-3">
          {page.pillars.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 90}>
              <SmartLink
                href={item.href}
                className="spotlight group flex h-full flex-col rounded-card border border-border bg-surface p-6 shadow-card transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent-line"
                {...spotlightHandlers}
              >
                <IconTile icon={item.icon} />
                <h2 className="mt-5 text-lg font-bold group-hover:text-accent">{item.title}</h2>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{item.text}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  {item.link}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </SmartLink>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow={labels.subprocessors} title={page.subprocessors.title} description={page.subprocessors.description} />
        <Reveal className="mt-12" data-placeholder>
          <DataTable caption={labels.subprocessors} columns={page.subprocessors.columns} rows={page.subprocessors.rows} />
        </Reveal>
        <p className="mt-4 flex flex-wrap items-center justify-center gap-2 text-center text-sm text-muted">
          <PlaceholderTag label={labels.toConfirm} />
          {page.subprocessors.note}
        </p>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow={labels.yourData} title={labels.dataTitle} />
            <dl className="mt-8 divide-y divide-border rounded-card border border-border bg-surface">
              {page.data.map((row) => (
                <div key={row.term} className="grid gap-1 p-5 sm:grid-cols-[180px_1fr] sm:gap-4" data-placeholder={row.placeholder || undefined}>
                  <dt className="font-semibold">{row.term}</dt>
                  <dd className="flex flex-wrap items-center gap-2 text-muted">
                    {row.value}
                    {row.placeholder && <PlaceholderTag label={labels.toConfirm} />}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div id="documents">
            <SectionHeading align="left" eyebrow={labels.documents} title={labels.legalTitle} />
            <ul className="mt-8 space-y-3">
              {page.documents.map((doc) => (
                <li key={doc.href}>
                  <SmartLink
                    href={doc.href}
                    className="group flex items-center gap-4 rounded-card border border-border bg-surface p-4 transition-colors hover:border-accent-line"
                  >
                    <span className="grid size-10 place-items-center rounded-[10px] bg-surface-2 text-muted group-hover:text-accent">
                      <FileText aria-hidden="true" className="size-5" />
                    </span>
                    <span className="flex-1 font-semibold group-hover:text-accent">{doc.label}</span>
                    <ArrowRight aria-hidden="true" className="size-4 text-faint transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <FaqSection items={page.faqs} title={labels.faqTitle} />
      <CtaBand {...page.cta} />
    </>
  )
}
