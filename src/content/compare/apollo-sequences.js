import { CHECKED, NOT_STATED, switchingSteps, trademarkDisclaimer } from './shared'

/** P068 · /compare/apollo-sequences · template T7 · LEGAL REVIEW REQUIRED before publishing (§13, §17.4) */
export default {
  slug: 'apollo-sequences',
  name: 'Apollo sequences',
  legalReview: true,
  checked: CHECKED,
  card: 'A contact database with sequences, a dialer and booking links.',
  meta: {
    title: '247Meetings vs Apollo sequences: an honest comparison',
    description:
      'Apollo vs 247Meetings: a large contact database with sequences and booking links, compared with replies answered and meetings booked in the thread.',
  },
  hero: {
    title: '247Meetings vs Apollo sequences',
    description:
      'Apollo combines a large contact database with sequences, a dialer and a meeting scheduler. 247Meetings focuses on what happens once emails are sent: reading every reply, answering it and booking the meeting in the same thread.',
  },
  summary: {
    them: {
      label: 'Choose Apollo if',
      points: [
        'You need contact data and outreach in one tool',
        'Your sequences mix calls, LinkedIn tasks and email',
        'You want CRM-synced booking links today',
      ],
    },
    us: {
      label: 'Choose 247Meetings if',
      points: [
        'Replies and scheduling are where your pipeline leaks',
        'You want meetings booked without sending links',
        'You want approval levels and automatic domain brakes',
      ],
    },
    verdict: 'Many teams find leads in Apollo and let Nova turn the replies into meetings.',
  },
  table: {
    title: 'Side by side',
    columns: ['247Meetings', 'Apollo sequences'],
    rows: [
      { label: 'Built-in contact database', us: 'Import CSV; Apollo fetch coming', them: 'Yes, vendor-reported 240M+ contacts [1]' },
      { label: 'Multi-step sequences', us: 'Email', them: 'Email, calls, LinkedIn tasks [2]' },
      { label: 'Built-in dialer', us: false, them: 'Yes; power dialing as an add-on [3]' },
      { label: 'Meeting scheduling', us: 'Slots proposed in the reply from Google Calendar', them: 'Booking links with live availability [4]' },
      { label: 'AI answers replies and books meetings', us: 'Yes, at your chosen autonomy level', them: NOT_STATED },
      { label: 'Routing meetings across reps', us: 'Round robin, weighted, sequential, soonest, by owner', them: 'Multi-host booking [4]' },
      { label: 'CRM sync', us: 'Connect today; push sync coming', them: 'Calendar events synced to Salesforce or HubSpot [4]' },
      { label: 'Org-wide auto-brake on bounce and complaint rates', us: true, them: NOT_STATED },
    ],
  },
  wins: {
    them: {
      title: 'Where Apollo wins',
      points: [
        { title: 'Data and outreach together', text: 'Search a large contact database and add people to sequences in one place.' },
        { title: 'Calls and tasks', text: 'Sequences can include calls and LinkedIn tasks, with a built-in dialer.' },
        { title: 'CRM sync today', text: 'Booked meetings sync to Salesforce or HubSpot; ours is coming soon.' },
      ],
    },
    us: {
      title: 'Where 247Meetings wins',
      points: [
        { title: 'Replies answered for you', text: 'Nova reads each reply, classifies it and answers, instead of leaving the inbox to a rep.' },
        { title: 'Booking in the thread', text: 'No booking link to click: Nova offers times in the reply and books the one the lead picks.' },
        { title: 'Control and handoff', text: 'Four autonomy levels; legal threats and call requests always go to a person.' },
        { title: 'Domain brakes', text: 'Sending stops across the org if bounce or complaint rates cross your limits.' },
      ],
    },
  },
  steps: switchingSteps('Apollo'),
  faqs: [
    { question: 'Can I use Apollo data with 247Meetings?', answer: 'Yes. Export a list from Apollo as CSV and import it. Direct fetch from Apollo is coming soon.' },
    { question: 'Does 247Meetings have a dialer?', answer: 'No. 247Meetings works by email. Call requests are handed to a person.' },
    { question: 'Why not just send a booking link?', answer: 'Some leads book from a link; others reply with questions. Nova handles both by answering in the thread and offering times directly.' },
  ],
  disclaimer: trademarkDisclaimer('Apollo'),
  sources: [
    { label: 'Apollo: AI sales platform overview', url: 'https://www.apollo.io/llm-info' },
    { label: 'Apollo knowledge base: Create a sequence', url: 'https://knowledge.apollo.io/hc/en-us/articles/4409231193101-Create-a-Sequence' },
    { label: 'Apollo: dialer', url: 'https://www.apollo.io/product/dialer' },
    { label: 'Apollo: meeting scheduler', url: 'https://www.apollo.io/product/meetings' },
  ],
  related: [
    { label: 'Apollo & data providers', title: 'Import provider exports today', href: '/integrations/apollo' },
    { label: 'Reply handling', title: 'Every reply read, classified and answered', href: '/features/reply-handling' },
    { label: 'vs Outreach', title: 'Another all-in-one platform, compared', href: '/compare/outreach' },
  ],
  cta: { title: 'Turn your Apollo lists into meetings', description: 'Bring an Apollo export to the demo.' },
}
