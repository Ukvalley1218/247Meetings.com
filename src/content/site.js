// Domain split is an open founder decision (WEBSITE_SPEC.md §17.1); app.* per §4.2.
const APP_URL = 'https://app.247meetings.com'

export const site = {
  name: '247Meetings',
  /** Canonical marketing domain, used for structured data (JSON-LD) URLs. */
  url: 'https://www.247meetings.com',
  agentName: 'Nova',
  description:
    "Nova, the AI agent from 247Meetings, sends your cold emails, follows up, answers every reply and books meetings on your reps' Google Calendars.",
  signInUrl: `${APP_URL}/login`,
  startFreeUrl: `${APP_URL}/register`,
  demoPath: '/demo',
}

/** Dismissible bar above the header. Set to null to hide it everywhere. */
export const announcement = {
  id: 'mcp-early-access',
  text: 'MCP connect for AI assistants is in early access.',
  cta: { label: 'Join the waitlist', href: '/features/mcp-ai-connect' },
}
