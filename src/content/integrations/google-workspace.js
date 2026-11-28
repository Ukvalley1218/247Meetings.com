import { Building2 } from 'lucide-react'

/**
 * P034 · /integrations/google-workspace · template T3
 * Must explain the four scopes and why each is needed (WEBSITE_SPEC.md §7).
 * Confirm scope wording with engineering before launch.
 */
export default {
  slug: 'google-workspace',
  icon: Building2,
  status: 'available',
  meta: {
    title: 'Google Workspace integration and permissions | 247Meetings',
    description:
      'How 247Meetings connects to Google Workspace with domain-wide delegation, the four scopes it uses, and exactly why each one is needed.',
  },
  hero: {
    description:
      'One connection to Google Workspace powers everything: sending from Gmail, reading replies, booking on Google Calendar and listing your team’s mailboxes. It uses domain-wide delegation and four scopes, each explained below.',
    flows: ['Gmail', 'Google Calendar', 'Directory'],
  },
  rowsTitle: 'One connection, four jobs',
  rows: [
    {
      eyebrow: 'Admin control',
      title: 'Approved once, by your admin',
      text: 'A Workspace admin grants access in the Google Admin console. Your admin stays in control: access can be reviewed or removed there at any time.',
      bullets: ['Granted in Google Admin', 'Four listed scopes only', 'Revocable at any time'],
      visual: 'team',
    },
    {
      eyebrow: 'Protection',
      title: 'Your domain, checked and protected',
      text: 'Once connected, Nova checks your domain’s SPF, DKIM and DMARC records and starts each mailbox on a ramp-up schedule.',
      bullets: ['DNS checks', 'Ramp-up per mailbox', 'Auto-brake on bounce and complaint rates'],
      link: { label: 'About deliverability guardrails', href: '/features/deliverability-guardrails' },
      visual: 'domainHealth',
    },
  ],
  syncs: {
    title: 'What each part of Workspace is used for',
    columns: ['Google service', 'Direction', 'What it is used for'],
    rows: [
      ['Gmail', { text: 'Both ways', tone: 'neutral' }, 'Sending emails from your mailboxes and reading the replies'],
      ['Google Calendar', { text: 'Both ways', tone: 'neutral' }, 'Reading free time and booking meetings with Meet links'],
      ['Directory (users)', { text: 'Workspace → 247Meetings', tone: 'ok' }, 'Listing your team so you can pick mailboxes and closers'],
    ],
  },
  setup: {
    title: 'Connect Google Workspace in three steps',
    steps: [
      { title: 'Open Google Admin', text: 'A Workspace admin opens domain-wide delegation settings.' },
      { title: 'Grant the four scopes', text: 'Add 247Meetings with the scopes listed below.' },
      { title: 'Pick your team', text: 'Choose mailboxes to send from and calendars to book on.' },
    ],
  },
  permissions: {
    title: 'The four scopes, and why each is needed',
    description: 'Nothing beyond these four. Each scope is listed in the Google Admin console where you grant it.',
    items: [
      {
        scope: 'https://www.googleapis.com/auth/gmail.send',
        name: 'Send email',
        why: 'To send first emails, follow-ups and replies from the mailboxes you choose.',
      },
      {
        scope: 'https://www.googleapis.com/auth/gmail.modify',
        name: 'Read and organise email',
        why: 'To read replies in the threads Nova starts and keep their state up to date. It does not allow permanent deletion.',
      },
      {
        scope: 'https://www.googleapis.com/auth/calendar',
        name: 'See and edit calendars',
        why: 'To find free time for your closers and create meeting events with Google Meet links.',
      },
      {
        scope: 'https://www.googleapis.com/auth/admin.directory.user.readonly',
        name: 'View users in your domain (read-only)',
        why: 'To list your team so you can choose which mailboxes send and whose calendars take meetings. It cannot change users.',
      },
    ],
  },
  faqs: [
    {
      question: 'What is domain-wide delegation?',
      answer: 'A Google Workspace feature that lets an admin grant an app specific permissions across the domain, instead of each person signing in separately.',
    },
    {
      question: 'Who needs to set this up?',
      answer: 'A Google Workspace admin. It is done once for your organisation.',
    },
    {
      question: 'Can we remove access later?',
      answer: 'Yes. An admin can remove 247Meetings from domain-wide delegation in Google Admin at any time, which stops all access.',
    },
    {
      question: 'Do you support Gmail accounts without Workspace?',
      answer: 'Not yet. Support for Gmail accounts outside Workspace is in progress.',
    },
  ],
  related: ['gmail', 'google-calendar', 'salesforce'],
  cta: { title: 'Connect Workspace with our help', description: 'We will walk your admin through it in the demo.' },
}
