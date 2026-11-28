import { useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import { messages } from '@/content/i18n/messages'
import { localeFromPath, localizedPath } from '@/lib/i18n'

/**
 * Interface labels per language: content/i18n/locales/<locale>/ui.js (default export,
 * key -> text). The English text for every key is listed in content/i18n/ui-keys.json.
 * These small files are bundled eagerly so labels never flash in English.
 */
const ui = Object.fromEntries(
  Object.entries(import.meta.glob('../content/i18n/locales/*/ui.js', { eager: true, import: 'default' })).map(([path, dict]) => [
    path.split('/').at(-2),
    dict,
  ]),
)

/**
 * Current language (from the URL) and helpers:
 * - t(key, english): translated text, or the English text when no translation exists.
 * - href(path): the same page in the current language, if it is translated.
 */
export function useI18n() {
  const { pathname } = useLocation()
  const locale = localeFromPath(pathname)
  const t = useCallback((key, english) => ui[locale]?.[key] ?? messages[locale]?.[key] ?? english, [locale])
  const href = useCallback((path) => localizedPath(path, locale), [locale])
  return { locale, t, href }
}
