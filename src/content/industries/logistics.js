import { Truck } from 'lucide-react'

/** P056 · /industries/logistics · template T5 · fictional sample company "Routelane" */
export default {
  slug: 'logistics',
  icon: Truck,
  meta: {
    title: 'Cold email for logistics and freight companies | 247Meetings',
    description:
      'Outbound for logistics providers: specific emails to supply chain and operations leaders, persistent follow-up and meetings booked automatically.',
  },
  hero: {
    eyebrow: 'For logistics',
    title: 'Outbound for logistics, freight and supply chain',
    description:
      'Shippers stay with carriers and partners until something breaks. Nova keeps you in front of supply chain leaders with specific, timely emails, so you are the first call when they review partners.',
    pains: ['Shippers rarely switch partners', 'Sales tied to RFP cycles', 'Operations leaders never at a desk'],
    visual: 'dashboard',
  },
  personas: {
    title: 'Two buyers a logistics company might target',
    description: 'Example personas for a regional freight and warehousing provider.',
    items: [
      {
        title: 'Supply Chain Director',
        company: 'Manufacturer or distributor shipping nationally',
        pain: 'Missed delivery windows and little visibility into shipments.',
        tone: 'Operational and precise. Lanes, volumes and service levels.',
        angle: 'Reliable capacity on their busiest lanes.',
      },
      {
        title: 'Head of Operations',
        company: 'E-commerce or retail brand with a 3PL',
        pain: 'Peak-season capacity and rising costs.',
        tone: 'Direct and practical.',
        angle: 'A backup partner before peak season, not during it.',
      },
    ],
  },
  thread: {
    title: 'A sample logistics thread',
    description: 'Written by Nova for the Supply Chain Director persona. Names are fictional.',
    subject: 'Capacity on your Midwest lanes before peak',
    email: {
      from: 'Hannah at Routelane',
      to: 'Victor N., Supply Chain Director',
      body: [
        'Hi Victor,',
        'Shippers with heavy Midwest volume often struggle for capacity in the weeks before peak. Routelane runs scheduled regional freight on those lanes, with tracking your team can see.',
        'Worth comparing notes before your next carrier review?',
        'Hannah',
      ],
    },
    reply: { from: 'Victor N.', body: 'We review carriers next month. Send me some times and include our logistics manager.' },
    nova: {
      from: 'Hannah at Routelane',
      body: ['Thanks, Victor. Here are times for Hannah (your time zone); feel free to add your logistics manager to the invite:'],
      slots: ['Mon 09:30', 'Wed 14:00', 'Thu 10:00'],
      close: 'Choose one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Wed 14:00 with Hannah · Google Meet link sent',
    notes: [
      { title: 'Lane-specific', text: 'It mentions the lanes and timing that matter to this shipper.' },
      { title: 'Timed to the review', text: 'Carrier reviews are the window to win business.' },
      { title: 'Brings the team', text: 'Nova made it easy to add the logistics manager.' },
      { title: 'No guarantees', text: 'It offers visibility and scheduled capacity, not promised delivery times.' },
    ],
  },
  plays: {
    title: 'Three plays that work in logistics',
    items: [
      { title: 'Before peak season', text: 'Reach shippers while they plan capacity, not while they are firefighting.' },
      { title: 'Lane-based personas', text: 'Write by region and freight type so every email is specific.' },
      { title: 'RFP timing', text: 'Snooze “we review in spring” replies and come back when the review opens.' },
    ],
  },
  compliance: {
    title: 'Compliance notes for logistics outreach',
    points: [
      'Avoid guaranteeing delivery times or rates you cannot commit to in writing.',
      'Do not reference shippers or their volumes without permission.',
      'B2B email rules differ by country; check where your leads are based.',
      'Every email includes an unsubscribe link and your postal address.',
    ],
    note: 'General information, not legal advice.',
  },
  faqs: [
    { question: 'Can emails be specific to regions or lanes?', answer: 'Yes. Create personas per region or freight type and Nova writes to each.' },
    { question: 'Can meetings go to regional sales reps?', answer: 'Yes. Calendar routing can assign meetings by segment or owner.' },
    { question: 'Our buyers review partners once a year. Is outbound worth it?', answer: 'Yes, if you are in touch before the review. Snoozed replies make sure you come back at the right time.' },
  ],
  related: ['manufacturing', 'ecommerce', 'real-estate'],
  cta: { title: 'Be the first call at the next carrier review', description: 'See Nova write for a logistics provider in a demo.' },
}
