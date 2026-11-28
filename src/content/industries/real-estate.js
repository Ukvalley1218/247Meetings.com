import { Home } from 'lucide-react'

/** P051 · /industries/real-estate · template T5 · fictional sample company "Keyline" · B2B only */
export default {
  slug: 'real-estate',
  icon: Home,
  meta: {
    title: 'Cold email for real estate businesses | 247Meetings',
    description:
      'B2B outbound for companies selling to brokerages, property managers and developers: personal emails, steady follow-up and meetings booked automatically.',
  },
  hero: {
    eyebrow: 'For real estate',
    title: 'Outbound to brokerages, property managers and developers',
    description:
      'Real estate businesses are relationship-driven and always busy. Nova writes personal B2B emails to the people who run them, follows up between deals, and books calls when they are ready.',
    pains: ['Decision makers out on viewings all day', 'Relationships take months to build', 'Seasonal swings in attention'],
    visual: 'bookings',
  },
  personas: {
    title: 'Two buyers a real estate vendor might target',
    description: 'Example personas for a company selling property-management software.',
    items: [
      {
        title: 'Property Management Director',
        company: 'Residential portfolio, 500–5,000 units',
        pain: 'Maintenance requests and tenant messages spread across inboxes.',
        tone: 'Friendly and practical. They value time saved over features.',
        angle: 'Fewer tenant calls and faster maintenance turnaround.',
      },
      {
        title: 'Brokerage Owner',
        company: 'Independent brokerage, 10–50 agents',
        pain: 'Agents losing leads between systems.',
        tone: 'Relationship-first, short and personal.',
        angle: 'More of the leads they already have turning into deals.',
      },
    ],
  },
  thread: {
    title: 'A sample real estate thread',
    description: 'Written by Nova for the Property Management Director persona. Names are fictional.',
    subject: 'Maintenance requests across 1,200 units',
    email: {
      from: 'Leo at Keyline',
      to: 'Maria S., Property Management Director',
      body: [
        'Hi Maria,',
        'Managing 1,200 units usually means maintenance requests arrive by phone, email and text all at once. Keyline puts them in one queue and keeps tenants updated automatically.',
        'Open to a 20-minute look?',
        'Leo',
      ],
    },
    reply: { from: 'Maria S.', body: 'Could be interesting. I am out at properties most days, is a late afternoon possible?' },
    nova: {
      from: 'Leo at Keyline',
      body: ['Of course, Maria. Here are some late-afternoon times (your time zone):'],
      slots: ['Mon 16:30', 'Wed 17:00', 'Thu 16:00'],
      close: 'Pick whichever suits and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Thu 16:00 with Leo · Google Meet link sent',
    notes: [
      { title: 'Uses their scale', text: 'It refers to the size of the portfolio, which matters to this persona.' },
      { title: 'Works around their day', text: 'Nova offered the late-afternoon slots Maria asked for.' },
      { title: 'One clear benefit', text: 'Fewer scattered requests, explained in one sentence.' },
      { title: 'Relationship tone', text: 'Short and friendly, like a peer, not a pitch deck.' },
    ],
  },
  plays: {
    title: 'Three plays that work in real estate',
    items: [
      { title: 'Seasonal campaigns', text: 'Time campaigns for quieter months and snooze busy-season replies.' },
      { title: 'Portfolio-size personas', text: 'Write differently to small agencies and large management firms.' },
      { title: 'Local reps', text: 'Route meetings by region so prospects talk to someone who knows their market.' },
    ],
  },
  compliance: {
    title: 'Compliance notes for real estate outreach',
    points: [
      'Use 247Meetings for business-to-business outreach, not for marketing to home buyers or tenants.',
      'Avoid promises about property values, returns or rental yields.',
      'Rules on unsolicited email differ by country; check where your leads are based.',
      'Every email includes an unsubscribe link and your postal address.',
    ],
    note: 'General information, not legal advice.',
  },
  faqs: [
    { question: 'Can we email home buyers or tenants?', answer: '247Meetings is built for B2B outreach to businesses. Consumer marketing has different rules and belongs in other tools.' },
    { question: 'Can meetings go to local reps?', answer: 'Yes. Calendar routing can assign meetings by segment or owner, so local leads reach local reps.' },
    { question: 'Our market is seasonal. Can campaigns pause?', answer: 'Yes. Pause and resume campaigns at any time, and snoozed leads are re-engaged later.' },
  ],
  related: ['logistics', 'consulting', 'manufacturing'],
  cta: { title: 'More conversations with property businesses', description: 'See Nova write for a real estate vendor in a demo.' },
}
