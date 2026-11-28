import { useI18n } from '@/hooks/useI18n'
import { deepMerge } from './home'

/**
 * Translated content (see docs/i18n.md).
 *
 * Every English content module `src/content/<id>.js` can have one override per language at
 * `src/content/i18n/locales/<locale>/<id>.js` with the SAME export names and shape (partial is
 * fine). Values merge over English: objects by key, arrays by index, and anything missing or
 * non-string stays English (icons, hrefs, numbers…).
 *
 * Overrides are loaded per route before render (preloadContent), so pre-rendered HTML and the
 * first client render are already translated. Components read them synchronously (useContent).
 */
const loaders = import.meta.glob('./locales/*/**/*.js')
const loaded = new Map() // "de:pricing" -> module | null
const merged = new Map() // "de:pricing" -> merged module

const keyOf = (locale, id) => `${locale}:${id}`

/** Load the overrides for these content ids (no-op for English or missing files). */
export async function preloadContent(locale, ids = []) {
  if (locale === 'en') return
  await Promise.all(
    ids.map(async (id) => {
      const key = keyOf(locale, id)
      if (loaded.has(key)) return
      const load = loaders[`./locales/${locale}/${id}.js`]
      loaded.set(key, load ? await load() : null)
    }),
  )
}

/** An English module (all its exports) merged with the loaded override for `locale`. */
export function localizeModule(english, id, locale) {
  if (locale === 'en') return english
  const key = keyOf(locale, id)
  const override = loaded.get(key)
  if (!override) return english
  if (!merged.has(key)) {
    const out = {}
    for (const name of Object.keys(english)) out[name] = deepMerge(english[name], override[name])
    merged.set(key, out)
  }
  return merged.get(key)
}

/**
 * Content in the current language. Use with a namespace import:
 *   import * as pricingContent from '@/content/pricing'
 *   const { plans, pricingIntro } = useContent('pricing', pricingContent)
 * The route must list 'pricing' in its content ids so it is preloaded.
 */
export function useContent(id, english) {
  const { locale } = useI18n()
  return localizeModule(english, id, locale)
}
