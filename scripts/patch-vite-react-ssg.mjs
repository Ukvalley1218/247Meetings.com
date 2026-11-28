/**
 * Fixes a UTF-8 bug in vite-react-ssg 0.9.x: its stream writer decodes every chunk on its own
 * (`chunk.toString()`), so a multi-byte character (Hindi, é, ü, ñ …) that straddles two chunks
 * is corrupted in the pre-rendered HTML. The patch keeps the raw bytes and decodes once at the end.
 *
 * Idempotent; runs on `postinstall` and `prebuild`. Remove once vite-react-ssg fixes it upstream.
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const dir = join(process.cwd(), 'node_modules/vite-react-ssg/dist/shared')
const BUGGY_WRITE = 'this._output += chunk.toString();'
// Copy every chunk (React may reuse the underlying memory for later chunks).
const FIXED_WRITE = '(this._chunks ||= []).push(Buffer.from(chunk));'
const OLD_FIXED_WRITE = "(this._chunks ||= []).push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);"
const BUGGY_END = 'this._deferred.resolve(this._output);'
// React 18's streaming renderer can also inject stray bytes next to multi-byte text at its
// internal buffer edges. For static pre-rendering, the non-streaming renderer is simpler and exact.
const STREAM_CHECK = 'if (!ReactDomServer.renderToPipeableStream) {'
const FORCE_STRING = 'if (true /* patched: renderToString for exact UTF-8 */) {'
const FIXED_END = "this._deferred.resolve(this._chunks ? Buffer.concat(this._chunks).toString('utf8') : this._output);"

if (!existsSync(dir)) {
  console.log('[patch-vite-react-ssg] vite-react-ssg not installed, skipping')
  process.exit(0)
}

let patched = 0
let already = 0
for (const file of readdirSync(dir).filter((f) => f.endsWith('.mjs') || f.endsWith('.cjs'))) {
  const path = join(dir, file)
  let src = readFileSync(path, 'utf8')
  if (src.includes(OLD_FIXED_WRITE)) src = src.replace(OLD_FIXED_WRITE, BUGGY_WRITE).replace(FIXED_END, BUGGY_END)
  if (src.includes(FIXED_WRITE) && src.includes(FORCE_STRING)) {
    already++
    continue
  }
  if (!src.includes(BUGGY_WRITE) && !src.includes(STREAM_CHECK)) continue
  writeFileSync(path, src.replace(BUGGY_WRITE, FIXED_WRITE).replace(BUGGY_END, FIXED_END).replace(STREAM_CHECK, FORCE_STRING))
  patched++
}
console.log(`[patch-vite-react-ssg] utf-8 stream fix: ${patched} patched, ${already} already patched`)
