/**
 * Node module hooks for scripts/check-i18n.mjs: resolves the "@/" alias to src/ and lets
 * extension-less relative imports ("./site") resolve to .js, like Vite does.
 */
import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve as resolvePath, dirname } from 'node:path'

const SRC = resolvePath(process.cwd(), 'src')

function withExtension(path) {
  if (existsSync(path) && !existsSync(path + '/')) return path
  for (const ext of ['.js', '.jsx', '/index.js']) if (existsSync(path + ext)) return path + ext
  return null
}

export async function resolve(specifier, context, next) {
  if (specifier.startsWith('@/')) {
    const file = withExtension(resolvePath(SRC, specifier.slice(2)))
    if (file) return { url: pathToFileURL(file).href, shortCircuit: true }
  }
  if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL?.startsWith('file:')) {
    const base = dirname(fileURLToPath(context.parentURL))
    const file = withExtension(resolvePath(base, specifier))
    if (file) return { url: pathToFileURL(file).href, shortCircuit: true }
  }
  return next(specifier, context)
}

/** Vite-only `import.meta.glob(...)` has no meaning here; stub it with an empty object. */
export async function load(url, context, next) {
  const result = await next(url, context)
  if (url.startsWith('file:') && url.includes('/src/') && result.source) {
    const source = result.source.toString()
    if (source.includes('import.meta.glob')) {
      return { ...result, source: source.replaceAll('import.meta.glob(', '((..._args) => ({}))(') }
    }
  }
  return result
}
