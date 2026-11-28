import { Link } from 'react-router-dom'
import NewsletterForm from '@/components/forms/NewsletterForm'
import Badge from '@/components/ui/Badge'
import Logo from '@/components/ui/Logo'
import SmartLink from '@/components/ui/SmartLink'
import { footerColumns, industries, integrationPages, legal, useCases } from '@/content/nav'
import { site } from '@/content/site'
import { openCookieSettings } from '@/lib/consent'
import Container from './Container'
import ThemeToggle from './ThemeToggle'
import { useI18n } from '@/hooks/useI18n'
import { useNavText } from '@/content/i18n/nav'

export default function Footer() {
  const { t, href } = useI18n()
  const tr = useNavText()

  // Eight link groups in a 4 x 2 grid: Product, Solutions, Resources, Developers
  // on the first row; Company, Industries, Integrations, Use cases on the second.
  const groups = [
    ...footerColumns.slice(0, 4),
    footerColumns[4],
    { title: 'Industries', links: industries },
    { title: 'Integrations', links: integrationPages },
    { title: 'Use cases', links: useCases },
  ]

  return (
    <footer className="sky relative overflow-hidden border-t border-border">
      <Container className="relative pt-16 pb-12 lg:pt-24">
        {/* Full-width newsletter banner */}
        <div className="glass flex flex-col gap-8 rounded-[28px] border p-8 md:flex-row md:items-center md:justify-between md:gap-12 md:p-12">
          <div className="max-w-xl">
            <Link to={href('/')} aria-label="247Meetings home" className="inline-block rounded-lg">
              <Logo className="text-2xl" />
            </Link>
            <p className="mt-3 font-display text-2xl font-semibold leading-tight md:text-3xl">
              {t('footer.newsletter', 'Get outbound tips, monthly')}
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">{site.description}</p>
          </div>
          <NewsletterForm className="w-full md:max-w-md" />
        </div>

        {/* 4 x 2 link grid */}
        <div className="mt-16 grid grid-cols-2 gap-x-10 gap-y-12 md:grid-cols-4">
          {groups.map((group) => (
            <nav key={group.title} aria-label={t(`footer.col.${group.title}`, group.title)}>
              <p className="mb-4 text-lg font-semibold">{t(`footer.col.${group.title}`, group.title)}</p>
              <ul className="space-y-3.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <SmartLink
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-base text-muted transition-colors hover:text-fg"
                    >
                      {tr(link.label)}
                      {link.badge && (
                        <Badge tone="accent" className="px-1.5 text-[10px]">
                          {tr('Early')}
                        </Badge>
                      )}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar: copyright, legal, cookies, theme */}
        <div className="mt-16 flex flex-col gap-6 border-t border-border pt-10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4 text-base text-muted sm:flex-row sm:items-center sm:gap-8">
            <p>© {new Date().getFullYear()} 247Meetings. {t('footer.rights', 'All rights reserved.')}</p>
            <nav aria-label={tr('Legal')}>
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {legal.map((link) => (
                  <li key={link.href}>
                    <SmartLink href={link.href} className="hover:text-fg">
                      {tr(link.label)}
                    </SmartLink>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={openCookieSettings} className="hover:text-fg">
                    {t('footer.cookies', 'Cookie settings')}
                  </button>
                </li>
              </ul>
            </nav>
          </div>
          <ThemeToggle className="self-start md:self-auto" />
        </div>
      </Container>
    </footer>
  )
}
