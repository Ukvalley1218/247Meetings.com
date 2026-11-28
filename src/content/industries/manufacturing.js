import { Factory } from 'lucide-react'

/** P052 · /industries/manufacturing · template T5 · fictional sample company "Partline" */
export default {
  slug: 'manufacturing',
  icon: Factory,
  meta: {
    title: 'Cold email for manufacturing companies | 247Meetings',
    description:
      'Outbound for manufacturers and suppliers: technical, specific emails to plant and procurement leaders, patient follow-up and meetings booked automatically.',
  },
  hero: {
    eyebrow: 'For manufacturing',
    title: 'Outbound for manufacturers and suppliers',
    description:
      'Plant managers and procurement teams do not read fluff. Nova writes specific, technical emails, follows up through long buying cycles, and books calls with the right engineer or account manager.',
    pains: ['Sales depends on trade shows', 'Long procurement cycles', 'Technical buyers ignore generic pitches'],
    visual: 'import',
  },
  personas: {
    title: 'Two buyers a manufacturing supplier might target',
    description: 'Example personas for a supplier of precision machined parts.',
    items: [
      {
        title: 'Procurement Manager',
        company: 'Industrial equipment maker, 200–2,000 employees',
        pain: 'Single-source suppliers and long lead times putting production at risk.',
        tone: 'Factual and concise. Specifications and lead times, not adjectives.',
        angle: 'A reliable second source with clear lead times.',
      },
      {
        title: 'Plant Manager',
        company: 'Mid-size manufacturing site',
        pain: 'Unplanned downtime waiting for replacement parts.',
        tone: 'Practical and direct. Respect that they run a floor.',
        angle: 'Faster replacement parts and fewer line stoppages.',
      },
    ],
  },
  thread: {
    title: 'A sample manufacturing thread',
    description: 'Written by Nova for the Procurement Manager persona. Names are fictional.',
    subject: 'Second source for machined housings',
    email: {
      from: 'Erik at Partline',
      to: 'Anna B., Procurement Manager',
      body: [
        'Hi Anna,',
        'Many equipment makers rely on one supplier for machined housings, and feel it when lead times slip. Partline machines housings to drawing, with lead times quoted up front.',
        'Would it help to compare a recent part with us?',
        'Erik',
      ],
    },
    reply: { from: 'Anna B.', body: 'We are reviewing suppliers this quarter. Can you do a call with our engineer next week?' },
    nova: {
      from: 'Erik at Partline',
      body: ['Absolutely, Anna. Here are times next week that work for Erik (your time zone), and you are welcome to add your engineer:'],
      slots: ['Tue 09:00', 'Wed 13:00', 'Thu 15:00'],
      close: 'Choose one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Wed 13:00 with Erik · Google Meet link sent',
    notes: [
      { title: 'Specific to the part', text: 'It names a component category, not “manufacturing solutions”.' },
      { title: 'A concrete next step', text: 'Comparing a real part is an easy yes for procurement.' },
      { title: 'Invites the engineer', text: 'Nova made room for a second attendee from the buying group.' },
      { title: 'No overclaiming', text: 'Lead times are “quoted up front”, not promised.' },
    ],
  },
  plays: {
    title: 'Three plays that work in manufacturing',
    items: [
      { title: 'After trade shows', text: 'Import the badge-scan list and follow up personally within days.' },
      { title: 'Supplier reviews', text: 'Snooze “we review in Q3” replies and re-engage when the review starts.' },
      { title: 'Engineer-ready meetings', text: 'Route technical leads to application engineers, commercial ones to sales.' },
    ],
  },
  compliance: {
    title: 'Compliance notes for manufacturing outreach',
    points: [
      'Only mention certifications and standards you actually hold.',
      'Quote lead times and specifications accurately; avoid guarantees you cannot keep.',
      'Do not reference customers or their parts without permission.',
      'Every email includes an unsubscribe link and your postal address.',
    ],
    note: 'General information, not legal advice.',
  },
  faqs: [
    { question: 'Can Nova write technical emails?', answer: 'Yes, from what you put in your product and persona details. The more specific your inputs, the more specific the emails.' },
    { question: 'Can we follow up after trade shows?', answer: 'Yes. Import the attendee or badge-scan CSV and launch a follow-up campaign.' },
    { question: 'Can meetings include an engineer?', answer: 'Yes. Leads can add colleagues to the invite, and routing can send technical leads to engineers.' },
  ],
  related: ['logistics', 'it-services', 'real-estate'],
  cta: { title: 'Fill the pipeline between trade shows', description: 'See Nova write for a manufacturer in a demo.' },
}
