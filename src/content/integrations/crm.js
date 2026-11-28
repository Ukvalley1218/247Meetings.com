/**
 * Shared builder for CRM integration pages (HubSpot, Salesforce, Pipedrive).
 * Status per WEBSITE_SPEC.md §2: "connect" exists today; push sync is not finished.
 * When sync ships, update the notice, table directions and FAQs here once.
 */
export function crmPage({ slug, name, icon, account, people, meetings, activity, related, keyword }) {
  return {
    slug,
    icon,
    status: 'connect',
    meta: {
      title: `${name} integration for AI outreach | 247Meetings`,
      description: `Connect your ${name} ${account} to 247Meetings today. Syncing ${people}, ${meetings} and email activity into ${name} is coming soon.`,
    },
    keyword,
    hero: {
      description: `Connect your ${name} ${account} to 247Meetings today, so it is ready for sync. Pushing booked meetings, ${people} and email activity into ${name} is coming soon.`,
      flows: [`${people[0].toUpperCase()}${people.slice(1)} (soon)`, `${meetings[0].toUpperCase()}${meetings.slice(1)} (soon)`, 'Activity (soon)'],
    },
    notice: {
      title: 'Available today: connect. Coming soon: sync.',
      text: `You can connect ${name} now. Data does not flow into ${name} yet; push sync is being built. Until then, meetings land on Google Calendar and every action is in the 247Meetings activity feed.`,
    },
    syncs: {
      title: `What will sync with ${name}`,
      description: 'Planned sync. Directions and details may change before release.',
      columns: ['Data', 'Direction', 'Status'],
      rows: [
        [`Booked meetings → ${name} ${meetings}`, { text: `247Meetings → ${name}`, tone: 'accent' }, { text: 'Coming soon', tone: 'warn' }],
        [`Leads → ${name} ${people}`, { text: `247Meetings → ${name}`, tone: 'accent' }, { text: 'Coming soon', tone: 'warn' }],
        [`Emails and replies → ${name} ${activity}`, { text: `247Meetings → ${name}`, tone: 'accent' }, { text: 'Coming soon', tone: 'warn' }],
        [`${name} connection`, { text: 'Account link', tone: 'neutral' }, { text: 'Available', tone: 'ok' }],
      ],
    },
    setup: {
      title: `Connect ${name} in three steps`,
      steps: [
        { title: 'Open integrations', text: 'In 247Meetings, go to settings and integrations.' },
        { title: `Connect ${name}`, text: `Sign in to your ${name} ${account} and approve the connection.` },
        { title: 'Wait for sync', text: 'Your connection is ready. We will tell you when sync is switched on.' },
      ],
    },
    permissions: {
      title: `What connecting ${name} allows`,
      description: `${name} shows the exact access requested on its own approval screen when you connect.`,
      items: [
        {
          scope: `${name} account connection`,
          name: 'Link your account',
          why: `So 247Meetings can recognise your ${name} ${account} and, once sync ships, write data to it.`,
        },
        {
          scope: `Write ${people}, ${meetings} and ${activity}`,
          name: 'Planned, for push sync',
          why: `To create ${meetings} and log email activity on the right ${people} after sync is released.`,
        },
      ],
    },
    faqs: [
      {
        question: `Does 247Meetings sync with ${name} today?`,
        answer: `You can connect ${name} today. Pushing meetings, ${people} and activity into ${name} is coming soon.`,
      },
      {
        question: 'Why connect now if sync is not ready?',
        answer: 'Your connection will be in place when sync is switched on, so there is nothing to set up later.',
      },
      {
        question: `Will 247Meetings import leads from ${name}?`,
        answer: `Today, export a list from ${name} as CSV and use the import wizard, which verifies addresses and applies your suppression list.`,
      },
      {
        question: 'Where can I see Nova’s activity until then?',
        answer: 'In the 247Meetings dashboard and agent activity feed. Booked meetings also appear on your reps’ Google Calendars.',
      },
    ],
    related,
    cta: {
      title: `Using ${name}? Let’s talk about sync`,
      description: `Book a demo to see what works today and tell us how you use ${name}.`,
    },
  }
}
