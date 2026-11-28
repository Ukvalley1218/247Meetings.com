import { useLocation } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { LOCALES, TRANSLATED_PATHS, localeFromPath, localizedPath, stripLocale } from '@/lib/i18n'
import { absoluteUrl } from '@/lib/seo'

/**
 * Per-page <head> tags (WEBSITE_SPEC.md §5.1 Seo, §12): title, description, canonical,
 * Open Graph, Twitter, the page language and hreflang alternates. Rendered into the static
 * HTML at build time by vite-react-ssg, and kept in sync on client-side navigation.
 *
 * hreflang: on a translated page every language version lists all the others (plus
 * x-default → English), so Google shows French speakers in Canada the /fr page and English
 * speakers the English one.
 */
export default function PageMeta({ title, description, noindex = false }) {
  const { pathname } = useLocation()
  const canonical = absoluteUrl(pathname === '/' ? '/' : pathname.replace(/\/$/, ''))
  const locale = localeFromPath(pathname)
  const current = LOCALES.find((l) => l.code === locale)
  const basePath = stripLocale(pathname)
  const translated = TRANSLATED_PATHS.has(basePath)

  return (
    <Head>
      <html lang={current.hreflang} />
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={canonical} />
      {translated ? (
        [
          ...LOCALES.map((l) => <link key={l.code} rel="alternate" hrefLang={l.hreflang} href={absoluteUrl(localizedPath(basePath, l.code))} />),
          <link key="x-default" rel="alternate" hrefLang="x-default" href={absoluteUrl(basePath)} />,
        ]
      ) : (
        <link rel="alternate" hrefLang="en" href={canonical} />
      )}
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:locale" content={current.ogLocale} />
      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
      <meta name="twitter:card" content="summary_large_image" />
      {title && <meta name="twitter:title" content={title} />}
      {description && <meta name="twitter:description" content={description} />}
    </Head>
  )
}
