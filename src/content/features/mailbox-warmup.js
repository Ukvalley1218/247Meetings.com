import { Gauge } from 'lucide-react'

/** P019 · /features/mailbox-warmup · keyword: email warm up schedule */
export default {
  slug: 'mailbox-warmup',
  icon: Gauge,
  meta: {
    title: 'Email warm-up and ramp-up schedules | 247Meetings',
    description:
      'Ramp-up curves raise each mailbox’s daily cap over time, with health states and auto-pause, to build sender reputation safely.',
  },
  hero: {
    description:
      'A new mailbox that sends hundreds of emails on day one looks like spam. Nova ramps each mailbox up on a curve, watches its health and pauses it if something goes wrong.',
    visual: 'rampUp',
  },
  problem: {
    title: 'Sending reputation is earned slowly',
    description: 'Inbox providers trust mailboxes that grow their volume gradually and get engagement along the way.',
    before: {
      title: 'Without a ramp-up',
      points: [
        'Full volume from the first day',
        'One cap for every mailbox, old or new',
        'Problems found after the damage',
        'Mailbox health tracked in a spreadsheet',
      ],
    },
    after: {
      title: 'With ramp-up schedules',
      points: [
        'Daily caps that grow on a curve',
        'A cap per mailbox',
        'Mailboxes paused automatically when they misbehave',
        'Health states visible at a glance',
      ],
    },
  },
  benefitsTitle: 'Grow volume without growing risk',
  benefits: [
    {
      eyebrow: 'Curves',
      title: 'Ramp-up templates',
      text: 'Choose a ramp-up curve for each mailbox. Its daily cap rises step by step over the weeks, and campaigns never send above it.',
      bullets: ['Ramp-up templates', 'Daily cap per mailbox', 'Campaigns respect the cap'],
      visual: 'sequence',
    },
    {
      eyebrow: 'Health',
      title: 'Know the state of every mailbox',
      text: 'Each mailbox shows whether it is ramping, healthy or paused. DNS and blacklist checks run on the sending domain behind it.',
      bullets: ['Ramping, healthy and paused states', 'DNS checks', 'Blacklist checks'],
      link: { label: 'More about deliverability guardrails', href: '/features/deliverability-guardrails' },
      visual: 'domainHealth',
    },
    {
      eyebrow: 'Auto-pause',
      title: 'Paused before it gets worse',
      text: 'If a mailbox’s bounce or complaint rate spikes, it is paused automatically and an incident opens, while your other mailboxes keep sending.',
      bullets: ['Per-mailbox auto-pause', 'Incident with a timeline', 'Other mailboxes unaffected'],
      link: { label: 'More about incidents and auto-brake', href: '/features/incidents-auto-brake' },
      visual: 'incidents',
    },
  ],
  steps: {
    title: 'A new mailbox, week by week',
    items: [
      { title: 'Connect', text: 'Add the mailbox from your Google Workspace.' },
      { title: 'Pick a curve', text: 'Choose a ramp-up template.' },
      { title: 'Ramp', text: 'The daily cap rises step by step.' },
      { title: 'Full speed', text: 'The mailbox reaches its target volume.' },
    ],
  },
  faqs: [
    {
      question: 'Is this a warm-up network that trades emails with other users?',
      answer: 'No. Nova ramps up your real sending volume gradually. It does not exchange fake emails with other mailboxes.',
    },
    {
      question: 'How long does a ramp-up take?',
      answer: 'It depends on the curve you choose. Several weeks is typical before a new mailbox sends at full volume.',
    },
    {
      question: 'Can a mailbox send while it is ramping?',
      answer: 'Yes, up to its daily cap. Campaigns can use it from day one at the lower volume.',
    },
    {
      question: 'What should I do before connecting a new domain?',
      answer: 'Set up SPF, DKIM and DMARC records. Our free deliverability checker shows what is missing.',
    },
  ],
  related: ['deliverability-guardrails', 'incidents-auto-brake', 'tracking'],
  cta: { title: 'Ramp up the right way', description: 'See a ramp-up schedule for your mailboxes in the demo.' },
}
