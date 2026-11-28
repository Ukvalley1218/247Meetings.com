import { TriangleAlert } from 'lucide-react'

/** P024 · /features/incidents-auto-brake · keyword: email sending alerts */
export default {
  slug: 'incidents-auto-brake',
  icon: TriangleAlert,
  meta: {
    title: 'Email sending alerts and auto-brake | 247Meetings',
    description:
      'When bounce or complaint rates cross your limits, sending stops and an incident opens with a timeline. Acknowledge, fix and resolve.',
  },
  hero: {
    description:
      'Problems with sending should not wait for someone to notice. When a limit is crossed, Nova stops sending, opens an incident with a timeline, and tells your team.',
    visual: 'incidents',
  },
  problem: {
    title: 'Silent failures are the expensive ones',
    description: 'A bounce spike on Monday that nobody sees until Friday can cost weeks of reputation.',
    before: {
      title: 'Problems today',
      points: [
        'Spikes found days later in a report',
        'Sending continues while things get worse',
        'No record of what happened or who fixed it',
        'The same problem comes back next month',
      ],
    },
    after: {
      title: 'With incidents and auto-brake',
      points: [
        'Limits checked continuously',
        'Sending stops the moment they are crossed',
        'A timeline of what happened and who acted',
        'Acknowledge and resolve, with a record kept',
      ],
    },
  },
  benefitsTitle: 'Stop first, then fix',
  benefits: [
    {
      eyebrow: 'Watch',
      title: 'Limits you set, checked all the time',
      text: 'Bounce and complaint rates are tracked against the thresholds you choose. DNS and blacklist checks run alongside.',
      bullets: ['Bounce rate threshold', 'Complaint rate threshold', 'DNS and blacklist checks'],
      link: { label: 'More about deliverability guardrails', href: '/features/deliverability-guardrails' },
      visual: 'domainHealth',
    },
    {
      eyebrow: 'Brake',
      title: 'One mailbox or the whole org',
      text: 'A misbehaving mailbox is paused on its own. If rates cross the org-wide limit, the auto-brake stops all sending until an admin releases it.',
      bullets: ['Mailbox auto-pause', 'Org-wide auto-brake', 'Admin release'],
      link: { label: 'More about mailbox warm-up', href: '/features/mailbox-warmup' },
      visual: 'rampUp',
    },
    {
      eyebrow: 'Resolve',
      title: 'A clear record of every incident',
      text: 'Each incident has a timeline: what triggered it, what was paused, who acknowledged it and how it was resolved.',
      bullets: ['Incident timeline', 'Acknowledge and resolve', 'Visible in the activity feed'],
      visual: 'activity',
    },
  ],
  steps: {
    title: 'The life of an incident',
    items: [
      { title: 'Trigger', text: 'A rate crosses your limit.' },
      { title: 'Pause', text: 'The mailbox or org stops sending.' },
      { title: 'Open', text: 'An incident is created and the team told.' },
      { title: 'Acknowledge', text: 'Someone takes ownership.' },
      { title: 'Resolve', text: 'The cause is fixed and sending resumes.' },
    ],
  },
  faqs: [
    {
      question: 'What triggers an incident?',
      answer: 'Crossing your bounce or complaint thresholds, a mailbox being paused, and problems found by DNS or blacklist checks.',
    },
    {
      question: 'Who can release the auto-brake?',
      answer: 'Admins. The brake stays on until someone with that permission releases it.',
    },
    {
      question: 'Does an incident on one mailbox stop everything?',
      answer: 'No. A single mailbox is paused on its own. Only the org-wide limits stop all sending.',
    },
    {
      question: 'Can I see past incidents?',
      answer: 'Yes. Resolved incidents keep their timelines, so you can spot patterns.',
    },
  ],
  related: ['deliverability-guardrails', 'mailbox-warmup', 'analytics'],
  cta: { title: 'Catch problems before they cost you', description: 'See how incidents and the auto-brake work in a demo.' },
}
