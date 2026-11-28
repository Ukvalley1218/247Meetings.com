/**
 * Checks content translations against their English source.
 * Usage: node scripts/check-i18n.mjs <lang> <id> [<id> …]
 *   e.g. node scripts/check-i18n.mjs de pricing pages/product features/autopilot
 * For each id it compares src/content/i18n/locales/<lang>/<id>.js with src/content/<id>.js:
 *   - errors: unknown export names, wrong types, arrays longer than English, lost {placeholders}
 *   - info: strings missing (fall back to English) and strings identical to English
 * Exit code 1 when any error is found.
 */
import { register } from 'node:module'
import { existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

register('./alias-loader.mjs', import.meta.url)

const [lang, ...ids] = process.argv.slice(2)
if (!lang || !ids.length) {
  console.error('Usage: node scripts/check-i18n.mjs <lang> <id> [<id> …]')
  process.exit(2)
}

const placeholders = (s) => (s.match(/\{[a-zA-Z0-9_]+\}/g) || []).sort().join(',')
let errors = 0

function compare(en, tr, path, stats) {
  if (tr === undefined || tr === null) {
    if (typeof en === 'string') stats.missing++
    else if (en && typeof en === 'object') walkMissing(en, stats)
    return
  }
  if (typeof en === 'string') {
    if (typeof tr !== 'string') return report(`${path}: expected a string`)
    if (tr.trim() === '') stats.missing++
    else if (tr === en) stats.same++
    else stats.translated++
    if (placeholders(en) !== placeholders(tr)) report(`${path}: placeholders differ (${placeholders(en)} vs ${placeholders(tr)})`)
    return
  }
  if (Array.isArray(en)) {
    if (!Array.isArray(tr)) return report(`${path}: expected an array`)
    if (tr.length > en.length) report(`${path}: ${tr.length} items, English has ${en.length}`)
    en.forEach((item, i) => compare(item, tr[i], `${path}[${i}]`, stats))
    return
  }
  if (en && typeof en === 'object') {
    if (typeof tr !== 'object' || Array.isArray(tr)) return report(`${path}: expected an object`)
    for (const key of Object.keys(tr)) if (!(key in en)) report(`${path}.${key}: not in English (ignored)`)
    for (const key of Object.keys(en)) compare(en[key], tr[key], `${path}.${key}`, stats)
  }
}
function walkMissing(v, stats) {
  if (typeof v === 'string') stats.missing++
  else if (Array.isArray(v)) v.forEach((x) => walkMissing(x, stats))
  else if (v && typeof v === 'object' && typeof v !== 'function') Object.values(v).forEach((x) => walkMissing(x, stats))
}
function report(msg) {
  errors++
  console.log(`  ERROR ${msg}`)
}

for (const id of ids) {
  if (id === 'ui') {
    // Interface labels: src/content/i18n/ui-keys.json (English) vs locales/<lang>/ui.js
    const { readFileSync } = await import('node:fs')
    const keys = JSON.parse(readFileSync(resolve('src/content/i18n/ui-keys.json'), 'utf8'))
    const trPath = resolve('src/content/i18n/locales', lang, 'ui.js')
    const tr = existsSync(trPath) ? (await import(pathToFileURL(trPath))).default : {}
    console.log('ui:')
    const stats = { translated: 0, same: 0, missing: 0 }
    for (const key of Object.keys(tr)) if (!(key in keys)) report(`ui key "${key}" is not in ui-keys.json`)
    for (const [key, english] of Object.entries(keys)) compare(english, tr[key], key, stats)
    console.log(`  translated ${stats.translated}, identical to English ${stats.same}, missing ${stats.missing}`)
    continue
  }
  const enPath = resolve('src/content', `${id}.js`)
  const trPath = resolve('src/content/i18n/locales', lang, `${id}.js`)
  if (!existsSync(enPath)) {
    report(`${id}: English module not found (${enPath})`)
    continue
  }
  if (!existsSync(trPath)) {
    console.log(`${id}: no ${lang} translation yet`)
    continue
  }
  const en = await import(pathToFileURL(enPath))
  const tr = await import(pathToFileURL(trPath))
  console.log(`${id}:`)
  for (const name of Object.keys(tr)) if (!(name in en)) report(`export "${name}" does not exist in English`)
  const stats = { translated: 0, same: 0, missing: 0 }
  for (const name of Object.keys(en)) compare(en[name], tr[name], name, stats)
  console.log(`  translated ${stats.translated}, identical to English ${stats.same}, missing ${stats.missing}`)
}
console.log(errors ? `\n${errors} error(s)` : '\nOK')
process.exit(errors ? 1 : 0)
