import { useI18n } from '@/hooks/useI18n'
import de from './de'
import en from './en'
import es from './es'
import fr from './fr'
import hi from './hi'

/** Home-page text per language. English (en.js) is the source and the fallback. */
const translations = { es, de, fr, hi }

/**
 * English merged with a translation: objects merge by key and arrays by index, so any missing
 * (or empty) string falls back to English. Only keys that exist in English are kept.
 */
export function deepMerge(base, override) {
  if (override === undefined || override === null || override === '') return base
  if (Array.isArray(base)) {
    return Array.isArray(override) ? base.map((item, i) => deepMerge(item, override[i])) : base
  }
  if (base !== null && typeof base === 'object') {
    if (typeof override !== 'object' || Array.isArray(override)) return base
    const merged = {}
    for (const key of Object.keys(base)) merged[key] = deepMerge(base[key], override[key])
    return merged
  }
  return typeof override === typeof base ? override : base
}

/** Merged once per language, so every component gets the same (stable) object. */
const cache = { en }

export function getHomeText(locale) {
  if (!cache[locale]) cache[locale] = translations[locale] ? deepMerge(en, translations[locale]) : en
  return cache[locale]
}

/** All home-page text in the current language (from the URL, so server and client agree). */
export function useHomeText() {
  const { locale } = useI18n()
  return getHomeText(locale)
}

/** "Limit {limit}%" + { limit: 3 } → "Limit 3%". Unknown placeholders are left as they are. */
export function fill(template, vars = {}) {
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match))
}

/** English weekday keys used in the example data; `text.days` holds the shown names in the same order. */
export const DAY_KEYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/** 'Tue' → the current language's short name for Tuesday. */
export function dayName(text, key) {
  const i = DAY_KEYS.indexOf(key)
  return i < 0 ? key : text.days[i]
}

/** 'Tue 10:00' → the same slot with the weekday in the current language. */
export function localSlot(text, slot) {
  const [day, ...rest] = slot.split(' ')
  return [dayName(text, day), ...rest].join(' ')
}
