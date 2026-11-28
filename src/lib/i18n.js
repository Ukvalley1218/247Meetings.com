import { translatedPaths } from '@/content/i18n/translated'

/**
 * Languages (WEBSITE_SPEC.md §12 hreflang, extended for worldwide reach).
 * English lives at the root ("/pricing"); other languages are prefixed ("/de/", "/fr/").
 * Pages are translated one by one: TRANSLATED_PATHS lists the English paths that have
 * translated versions. Anything else stays English, so no link ever breaks.
 */
export const LOCALES = [
  { code: 'en', label: 'English', hreflang: 'en', ogLocale: 'en_US' },
  { code: 'es', label: 'Español', hreflang: 'es', ogLocale: 'es_ES' },
  { code: 'de', label: 'Deutsch', hreflang: 'de', ogLocale: 'de_DE' },
  { code: 'fr', label: 'Français', hreflang: 'fr', ogLocale: 'fr_FR' },
  { code: 'hi', label: 'हिन्दी', hreflang: 'hi', ogLocale: 'hi_IN' },
]
export const DEFAULT_LOCALE = 'en'
export const OTHER_LOCALES = LOCALES.filter((l) => l.code !== DEFAULT_LOCALE).map((l) => l.code)

/** English paths that exist in every language (maintained in content/i18n/translated.js). */
export const TRANSLATED_PATHS = new Set(translatedPaths)

/** "de" for "/de" or "/de/…", otherwise "en". */
export function localeFromPath(pathname = '/') {
  const first = pathname.split('/')[1]
  return OTHER_LOCALES.includes(first) ? first : DEFAULT_LOCALE
}

/** "/de/pricing" → "/pricing"; "/de" → "/". */
export function stripLocale(pathname = '/') {
  const locale = localeFromPath(pathname)
  if (locale === DEFAULT_LOCALE) return pathname || '/'
  const rest = pathname.slice(locale.length + 1)
  return rest === '' ? '/' : rest
}

/** The URL of an English path in a language. Untranslated pages stay on English. */
export function localizedPath(path, locale) {
  const [base, hash = ''] = path.split('#')
  const suffix = hash ? `#${hash}` : ''
  if (locale === DEFAULT_LOCALE || !TRANSLATED_PATHS.has(base)) return base + suffix
  return (base === '/' ? `/${locale}` : `/${locale}${base}`) + suffix
}
