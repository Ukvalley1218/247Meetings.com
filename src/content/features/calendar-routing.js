import { Route } from 'lucide-react'

/** P016 · /features/calendar-routing · keyword: round robin meeting routing */
export default {
  slug: 'calendar-routing',
  icon: Route,
  meta: {
    title: 'Round robin meeting routing for sales teams | 247Meetings',
    description:
      'Route booked meetings to the right rep with round robin, sequential, weighted, soonest-available or owner-based routing and weekly caps.',
  },
  hero: {
    description:
      'Decide who gets each meeting Nova books. Spread them evenly, weight them toward your best closers, send them to whoever is free soonest, or keep them with the account owner.',
    visual: 'routing',
  },
  problem: {
    title: 'Who takes the meeting should not be a debate',
    description: 'Uneven meeting distribution burns out some reps and starves others.',
    before: {
      title: 'Routing by hand',
      points: [
        'Meetings go to whoever saw the reply first',
        'Top reps get overloaded',
        'Account owners miss their own leads',
        'Nobody tracks who got what',
      ],
    },
    after: {
      title: 'Routing with 247Meetings',
      points: [
        'Clear rules decide every booking',
        'Weekly caps protect each rep’s calendar',
        'Owners keep their accounts',
        'Every booking shows who it went to',
      ],
    },
  },
  benefitsTitle: 'Every meeting to the right person',
  benefits: [
    {
      eyebrow: 'Closers',
      title: 'Add the people who take meetings',
      text: 'Add each closer and connect their Google Calendar. Nova only offers slots when that person is genuinely free.',
      bullets: ['One calendar per closer', 'Real availability', 'Double-book protection'],
      link: { label: 'More about auto-booking', href: '/features/auto-booking' },
      visual: 'bookings',
    },
    {
      eyebrow: 'Caps',
      title: 'Weekly caps keep it fair',
      text: 'Set the most meetings each person should take per week. When someone hits their cap, routing moves on to the next person.',
      bullets: ['Weekly meeting cap per person', 'Automatic overflow', 'Visible load per rep'],
      visual: 'team',
    },
    {
      eyebrow: 'Results',
      title: 'See who booked what',
      text: 'Every booking records which rep it went to, so the dashboard shows meetings per person and per campaign.',
      bullets: ['Meetings per rep', 'Meetings per campaign', 'Every booking in the activity feed'],
      link: { label: 'More about analytics', href: '/features/analytics' },
      visual: 'dashboard',
    },
  ],
  table: {
    eyebrow: 'Routing modes',
    title: 'Pick the mode that fits your team',
    columns: ['Mode', 'How it works', 'Best for'],
    rows: [
      ['Round robin', 'Each new meeting goes to the next person in turn.', 'Teams of equal reps'],
      ['Sequential', 'Fill one person up to their cap, then the next.', 'A primary closer with backup'],
      ['Weighted', 'Share meetings by percentage, such as 50 / 30 / 20.', 'Mixed seniority teams'],
      ['Soonest available', 'Offer whoever has the earliest free slot.', 'Speed to meeting'],
      ['By segment or owner', 'Send leads to the rep who owns that segment or account.', 'Territory-based teams'],
    ],
  },
  steps: {
    title: 'Setting up routing',
    items: [
      { title: 'Add closers', text: 'Connect each person’s Google Calendar.' },
      { title: 'Set caps', text: 'Choose a weekly meeting limit per person.' },
      { title: 'Pick a mode', text: 'Round robin, weighted, soonest and more.' },
      { title: 'Book', text: 'Nova offers slots from the chosen calendar.' },
    ],
  },
  faqs: [
    {
      question: 'Can different campaigns route differently?',
      answer: 'Yes. Each campaign can use its own routing mode and closers.',
    },
    {
      question: 'How does Nova know when a rep is free?',
      answer: 'It reads free and busy time from the rep’s Google Calendar and only offers open slots, checking again before it books.',
    },
    {
      question: 'Does every routed meeting get a video link?',
      answer: 'Yes. Every meeting Nova books includes a Google Meet link, whichever rep it is routed to.',
    },
    {
      question: 'Is routing linked to my CRM owners?',
      answer: 'Routing by owner works with the owners you set in 247Meetings. Pushing data back to your CRM is coming soon.',
    },
  ],
  related: ['auto-booking', 'team-roles', 'analytics'],
  cta: { title: 'Share meetings fairly, automatically', description: 'Set up routing for your team in the demo.' },
}
