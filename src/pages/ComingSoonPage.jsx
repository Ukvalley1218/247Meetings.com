import { ArrowRight } from 'lucide-react'
import Section from '@/components/layout/Section'
import CtaBand from '@/components/marketing/CtaBand'
import PageHero from '@/components/marketing/PageHero'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import SmartLink from '@/components/ui/SmartLink'
import { site } from '@/content/site'
import PageMeta from '@/components/layout/PageMeta'

const popular = [
  { label: 'How Nova works', href: '/#how-it-works' },
  { label: 'Product tour', href: '/#product' },
  { label: 'Autonomy levels', href: '/#autonomy' },
  { label: 'Pricing', href: '/pricing' },
]

/**
 * Stand-in for any page in the sitemap that is not built yet, so no link
 * on the site leads to a 404. `page`: { label, href, title?, badge? }.
 */
export default function ComingSoonPage({ page }) {
  const title = page.title ?? page.label
  const pageMeta = { title: `${page.label} | 247Meetings`, description: `${title}. This page is coming soon.` }

  return (
    <>
      <PageMeta {...pageMeta} />
      <PageHero
        breadcrumbs={[{ label: page.label }]}
        badge={<Badge tone="accent">{page.badge ?? 'Coming soon'}</Badge>}
        title={title}
        description="We are writing this page now. In the meantime, the demo covers it in more depth than any page could."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={site.demoPath} size="lg" icon={ArrowRight}>
            Book a demo
          </Button>
          <Button href="/" size="lg" variant="secondary">
            Back to home
          </Button>
        </div>
      </PageHero>

      <Section>
        <h2 className="text-lg font-bold">Popular right now</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((link) => (
            <li key={link.href}>
              <SmartLink
                href={link.href}
                className="flex items-center justify-between rounded-card border border-border bg-surface px-4 py-3.5 font-medium shadow-card transition-colors hover:border-accent-line hover:text-accent"
              >
                {link.label}
                <ArrowRight aria-hidden="true" className="size-4" />
              </SmartLink>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  )
}
