import { useCallback } from 'react'
import { useI18n } from '@/hooks/useI18n'

/**
 * Menu translations: one dictionary per language, keyed by the exact English string from
 * content/nav.js (the full English list is en.json; regenerate it with
 * `node scripts/extract-nav-strings.mjs > src/content/i18n/nav/en.json`).
 * Any string without a translation stays English.
 */
const dictionaries = Object.fromEntries(
  Object.entries(import.meta.glob(['./*.js', '!./index.js'], { eager: true, import: 'default' })).map(([path, dict]) => [
    path.slice(2, -3),
    dict,
  ]),
)

export function useNavText() {
  const { locale } = useI18n()
  return useCallback((english) => (english ? (dictionaries[locale]?.[english] ?? english) : english), [locale])
}
