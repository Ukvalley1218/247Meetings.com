import { ViteReactSSG } from 'vite-react-ssg'
import '@fontsource-variable/figtree'
import '@fontsource-variable/hanken-grotesk'
import '@fontsource-variable/unbounded'
import '@fontsource-variable/inter'
import '@fontsource-variable/noto-sans-devanagari'
import '@/styles/index.css'
import { routes } from './routes'

/**
 * vite-react-ssg entry: pre-renders every route to static HTML at build time
 * (WEBSITE_SPEC.md §4, §12) and hydrates in the browser.
 */
export const createRoot = ViteReactSSG({ routes })
