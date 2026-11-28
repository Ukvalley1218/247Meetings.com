/**
 * P009 · /changelog · template T14
 * SAMPLE entries: versions and dates are placeholders. Replace with real release
 * notes; only list features that are live (WEBSITE_SPEC.md §2).
 */
export const changelogPage = {
  meta: {
    title: 'Changelog: what’s new in 247Meetings',
    description: 'New features, improvements and fixes in 247Meetings and Nova, release by release.',
  },
  hero: {
    title: 'What’s new',
    description: 'New features, improvements and fixes, release by release. Subscribe to hear about the big ones.',
  },
  types: {
    new: { label: 'New', tone: 'ok' },
    improved: { label: 'Improved', tone: 'accent' },
    fixed: { label: 'Fixed', tone: 'neutral' },
  },
  releases: [
    {
      version: 'Release 1.4',
      date: 'Sample date',
      title: 'Calendar routing modes',
      summary: 'More control over who gets each meeting.',
      changes: [
        { type: 'new', text: 'Weighted and soonest-available routing modes.' },
        { type: 'new', text: 'Weekly meeting caps per closer.' },
        { type: 'improved', text: 'Booking checks the calendar again just before confirming.' },
      ],
    },
    {
      version: 'Release 1.3',
      date: 'Sample date',
      title: 'Smarter reply handling',
      summary: 'Nova now recognises forwarded replies and continues with the new contact.',
      changes: [
        { type: 'new', text: 'Forwarded replies continue the conversation with the new contact.' },
        { type: 'improved', text: 'Out-of-office replies resume after the return date.' },
        { type: 'fixed', text: 'Reclassifying a reply now runs the new action straight away.' },
      ],
    },
    {
      version: 'Release 1.2',
      date: 'Sample date',
      title: 'Team security',
      summary: 'Stronger protection for every login.',
      changes: [
        { type: 'new', text: 'Two-factor authentication with authenticator apps and backup codes.' },
        { type: 'improved', text: 'Clearer permission matrix for roles.' },
      ],
    },
    {
      version: 'Release 1.1',
      date: 'Sample date',
      title: 'Deliverability guardrails',
      summary: 'Automatic protection for your sending domain.',
      changes: [
        { type: 'new', text: 'Org-wide auto-brake on bounce and complaint rates.' },
        { type: 'new', text: 'Incidents with timelines, acknowledge and resolve.' },
        { type: 'improved', text: 'DNS checks now include your tracking domain.' },
      ],
    },
  ],
  upcoming: {
    title: 'Coming soon',
    items: ['CRM push sync for HubSpot, Salesforce and Pipedrive', 'MCP server for AI assistants (early access)', 'Calendar cancellation sync', 'Direct lead fetch from data providers'],
  },
  cta: { title: 'See the latest in action', description: 'Book a 30-minute demo of the current release.' },
  labels: {
    home: 'Home',
    changelog: 'Changelog',
  },
}
