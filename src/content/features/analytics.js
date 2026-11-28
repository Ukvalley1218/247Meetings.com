import { LayoutDashboard } from 'lucide-react'

/** P022 · /features/analytics · keyword: outbound analytics dashboard */
export default {
  slug: 'analytics',
  icon: LayoutDashboard,
  meta: {
    title: 'Outbound analytics dashboard | 247Meetings',
    description:
      'A dashboard, campaign stats, a yearly report and an activity feed of every agent action. Know what Nova did and what it earned.',
  },
  hero: {
    description:
      'See what Nova did today and what it earned this year. The dashboard counts sends, replies and meetings, and the activity feed shows every single action behind them.',
    visual: 'dashboard',
  },
  problem: {
    title: 'An AI you cannot audit is an AI you cannot trust',
    description: 'If you cannot see what the agent did, you cannot judge whether it worked.',
    before: {
      title: 'Reporting today',
      points: [
        'Numbers spread across inbox, CRM and spreadsheets',
        'Open rate treated as success',
        'No record of what the tool actually did',
        'Year-end results assembled by hand',
      ],
    },
    after: {
      title: 'With 247Meetings analytics',
      points: [
        'One dashboard for sends, replies and meetings',
        'Meetings booked as the headline number',
        'Every agent action in an activity feed',
        'A yearly report ready when you need it',
      ],
    },
  },
  benefitsTitle: 'From activity to outcomes',
  benefits: [
    {
      eyebrow: 'Activity feed',
      title: 'Every action, in order',
      text: 'Each email sent, reply classified, handoff created and meeting booked appears in the agent activity feed, with the time and the reason.',
      bullets: ['Every agent action logged', 'Filter by campaign', 'Useful for audits and coaching'],
      link: { label: 'More about Autopilot', href: '/features/autopilot' },
      visual: 'activity',
    },
    {
      eyebrow: 'Campaigns',
      title: 'Stats for each campaign',
      text: 'Compare campaigns by what matters: replies, interested leads and meetings booked, alongside sends and unsubscribes.',
      bullets: ['Sends, replies and meetings', 'Interested rate', 'Unsubscribes and bounces'],
      link: { label: 'More about the campaign builder', href: '/features/campaign-builder' },
      visual: 'campaign',
    },
    {
      eyebrow: 'Meetings',
      title: 'Follow the meetings through',
      text: 'See upcoming meetings, which rep took each one, and whether reminders went out. The yearly report sums it all up.',
      bullets: ['Meetings per rep', 'Reminder status', 'Yearly report'],
      link: { label: 'More about calendar routing', href: '/features/calendar-routing' },
      visual: 'bookings',
    },
  ],
  steps: {
    title: 'What you can see',
    items: [
      { title: 'Today', text: 'The dashboard and activity feed.' },
      { title: 'Per campaign', text: 'Sends, replies and meetings for each.' },
      { title: 'Per rep', text: 'Meetings routed to each closer.' },
      { title: 'Per year', text: 'The yearly report.' },
    ],
  },
  faqs: [
    {
      question: 'Which number should I watch most?',
      answer: 'Meetings booked. Replies and interested leads explain why that number moves.',
    },
    {
      question: 'Can I see why Nova did something?',
      answer: 'Yes. The activity feed records each action, such as the reply type behind an answer or the rep a meeting was routed to.',
    },
    {
      question: 'Can I export the data?',
      answer: 'Reports can be viewed in the app. Pushing activity to your CRM is coming soon with CRM sync.',
    },
    {
      question: 'Are open rates on the dashboard?',
      answer: 'Yes, when open tracking is on for a campaign. Treat them as a rough signal next to replies and meetings.',
    },
  ],
  related: ['autopilot', 'tracking', 'calendar-routing'],
  cta: { title: 'See every action Nova takes', description: 'Walk through the dashboard and activity feed in a demo.' },
}
