import { ArrowRight, CalendarCheck, LifeBuoy, ShieldCheck } from 'lucide-react'
import Section from '@/components/layout/Section'
import ContactForm from '@/components/forms/ContactForm'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import Card from '@/components/ui/Card'
import IconTile from '@/components/ui/IconTile'
import SmartLink from '@/components/ui/SmartLink'
import PageMeta from '@/components/layout/PageMeta'
import * as contactContent from '@/content/pages/contact'
import { useContent } from '@/content/i18n/registry'

const shortcutLinks = [
  { icon: CalendarCheck, href: '/demo' },
  { icon: ShieldCheck, href: '/security' },
  { icon: LifeBuoy, href: '/docs' },
]

/** P006 · Template T14. */
export default function ContactPage() {
  const { contactPage: page } = useContent('pages/contact', contactContent)
  const pageMeta = page.meta
  const shortcuts = page.shortcuts.map((item, i) => ({ ...item, ...shortcutLinks[i] }))

  return (
    <>
      <PageMeta {...pageMeta} />
      <PageHero
        breadcrumbs={[{ label: page.breadcrumb }]}
        title={page.title}
        description={page.description}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <Card className="p-6 sm:p-8">
            <ContactForm text={page.form} />
          </Card>
          <ul className="space-y-4">
            {shortcuts.map((item) => (
              <li key={item.href}>
                <Card tilt className="group flex gap-4 p-5">
                  <IconTile icon={item.icon} size="sm" />
                  <div>
                    <h2 className="font-bold">{item.title}</h2>
                    <p className="mt-1 text-sm text-muted">{item.text}</p>
                    <SmartLink href={item.href} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      {item.link}
                      <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                    </SmartLink>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <CtaBand />
    </>
  )
}
