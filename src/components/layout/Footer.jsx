import { Link } from 'react-router-dom'
import NewsletterForm from '@/components/forms/NewsletterForm'
import Badge from '@/components/ui/Badge'
import Logo from '@/components/ui/Logo'
import SmartLink from '@/components/ui/SmartLink'
import { footerColumns, industries, integrationPages, legal, useCases } from '@/content/nav'
import { site } from '@/content/site'
import { openCookieSettings } from '@/lib/consent'
import Container from './Container'
import { useI18n } from '@/hooks/useI18n'
import { useNavText } from '@/content/i18n/nav'

export default function Footer() {
  const { t, href } = useI18n()
  const tr = useNavText()
  return (
    <footer className="sky relative overflow-hidden border-t border-border">
      <Container className="relative pt-20 pb-14 lg:pt-28">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
          <div className="max-w-md">
            <Link to={href('/')} aria-label="247Meetings home" className="inline-block rounded-lg">
              <Logo className="text-2xl" />
            </Link>
            <p className="mt-5 text-base leading-relaxed text-muted">{site.description}</p>
            <div className="mt-8">
              <p className="mb-3 text-base font-semibold">{t('footer.newsletter', 'Get outbound tips, monthly')}</p>
              <NewsletterForm />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={t(`footer.col.${column.title}`, column.title)}>
                <p className="mb-4 text-lg font-semibold">{t(`footer.col.${column.title}`, column.title)}</p>
                <ul className="space-y-3.5">
                  {column.links.map((link) => (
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
        </div>

        <div className="mt-20 space-y-12 border-t border-border pt-14">
          {[
            { title: 'Industries', links: industries },
            { title: 'Use cases', links: useCases },
            { title: 'Integrations', links: integrationPages },
          ].map((group) => (
            <nav key={group.title} aria-label={t(`footer.col.${group.title}`, group.title)}>
              <p className="mb-4 text-lg font-semibold">{t(`footer.col.${group.title}`, group.title)}</p>
              <ul className="flex flex-wrap gap-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <SmartLink
                      href={link.href}
                      className="inline-flex rounded-full border border-border px-4 py-2 text-base text-muted transition-colors hover:border-accent hover:text-fg"
                    >
                      {tr(link.label)}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-border pt-10 md:flex-row md:items-center md:justify-between">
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
        </div>
      </Container>
    </footer>
  )
}
