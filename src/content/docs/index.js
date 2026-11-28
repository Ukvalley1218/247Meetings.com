/**
 * Developer docs (template T12, P085–P092). Bodies are MDX files loaded on demand.
 * `file` is the MDX file name; `href` the public URL.
 */
export const docsSections = [
  {
    title: 'Get started',
    pages: [
      { file: 'index', href: '/docs', title: 'Documentation', description: 'Guides and reference for 247Meetings, the API and the planned MCP server.' },
      { file: 'getting-started', href: '/docs/getting-started', title: 'Getting started', description: 'Set up 247Meetings and make your first API request.' },
    ],
  },
  {
    title: 'API',
    pages: [
      { file: 'api', href: '/docs/api', title: 'REST API reference', description: 'Base path, envelopes, pagination, errors and endpoints by module.' },
      { file: 'authentication', href: '/docs/authentication', title: 'Authentication', description: 'Organisation-scoped JWT bearer tokens, permissions and errors.' },
      { file: 'webhooks', href: '/docs/webhooks', title: 'Webhooks', description: 'Planned: event notifications from 247Meetings.', badge: 'Planned' },
    ],
  },
  {
    title: 'MCP',
    pages: [
      { file: 'mcp', href: '/docs/mcp', title: 'MCP server', description: 'Connect AI assistants to 247Meetings through the Model Context Protocol.', badge: 'Early access' },
      { file: 'mcp-recipes', href: '/docs/mcp-recipes', title: 'MCP recipes', description: 'Example prompts for AI assistants and the tools they use.', badge: 'Early access' },
    ],
  },
  {
    title: 'Platform',
    pages: [{ file: 'status', href: '/status', title: 'System status', description: 'Where to see live status and how incidents are communicated.' }],
  },
]

export const docsPages = docsSections.flatMap((section) => section.pages.map((page) => ({ ...page, section: section.title })))

// English bodies live here; translations in ./<locale>/<name>.mdx (falls back to English).
const bodies = import.meta.glob(['./*.mdx', './*/*.mdx'])

/** Lazily loads a docs body by file name: resolves to the MDX module or null. */
export function loadDoc(file, locale = 'en') {
  const load = (locale !== 'en' && bodies[`./${locale}/${file}.mdx`]) || bodies[`./${file}.mdx`]
  return load ? load() : Promise.resolve(null)
}
