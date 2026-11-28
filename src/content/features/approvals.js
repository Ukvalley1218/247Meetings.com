import { ListChecks } from 'lucide-react'

/** P028 · /features/approvals · keyword: email approval queue */
export default {
  slug: 'approvals',
  icon: ListChecks,
  meta: {
    title: 'Email approval queue for AI outreach | 247Meetings',
    description:
      'Review AI-written emails before they send. Approve, edit or reject in one click, approve in bulk, and teach Nova with every rejection.',
  },
  hero: {
    description:
      'While you build trust in Nova, drafts wait in one queue. Approve, edit or reject each in a click, or approve a whole persona at once. Every rejection reason makes the next draft better.',
    visual: 'approvals',
  },
  problem: {
    title: 'Trusting AI with your domain takes proof',
    description: 'Handing outbound to an AI on day one is a leap. Reviewing drafts one by one in a shared doc is not a process.',
    before: {
      title: 'Reviewing drafts today',
      points: [
        'Drafts in docs, sheets and chat threads',
        'Feedback given once and lost',
        'No record of who approved what',
        'All or nothing: full manual or full auto',
      ],
    },
    after: {
      title: 'With the approval queue',
      points: [
        'Every pending draft in one place',
        'Rejection reasons feed later drafts',
        'Each approval logged',
        'Review less as your autonomy level rises',
      ],
    },
  },
  benefitsTitle: 'Review fast, then review less',
  benefits: [
    {
      eyebrow: 'Edit',
      title: 'Fix a draft, then approve it',
      text: 'Change a word or a whole paragraph before approving. The edited version is what sends, in the same thread.',
      bullets: ['Inline editing', 'Approve the edited version', 'Thread and subject kept intact'],
      link: { label: 'More about AI email drafting', href: '/features/ai-email-drafting' },
      visual: 'draft',
    },
    {
      eyebrow: 'Teach',
      title: 'Rejections are feedback',
      text: 'Reject a draft with a reason, such as “too pushy” or “wrong product”. Nova uses those reasons when it writes the next drafts.',
      bullets: ['Reject with a reason', 'Reasons shape later drafts', 'Fewer rejections over time'],
      visual: 'activity',
    },
    {
      eyebrow: 'Scale',
      title: 'Approve in bulk, or not at all',
      text: 'Bulk-approve a whole persona when the drafts look right. When you are ready, raise the autonomy level so fewer drafts need you.',
      bullets: ['Bulk approve by persona', 'Level 1 reviews everything', 'Level 2 reviews first emails only'],
      link: { label: 'More about autonomy levels', href: '/features/autonomy-levels' },
      visual: 'autonomy',
    },
  ],
  steps: {
    title: 'How approvals work',
    items: [
      { title: 'Nova drafts', text: 'Drafts that need review join the queue.' },
      { title: 'You review', text: 'Approve, edit or reject with a reason.' },
      { title: 'Nova sends', text: 'Approved emails send in the lead’s business hours.' },
      { title: 'Nova learns', text: 'Edits and reasons improve future drafts.' },
    ],
  },
  faqs: [
    {
      question: 'Which emails go through the approval queue?',
      answer: 'It depends on your autonomy level. Level 1 queues every email, Level 2 only first emails, Level 3 only drafts outside approved templates, and Level 4 none.',
    },
    {
      question: 'What happens to a rejected draft?',
      answer: 'It is not sent. Nova writes a new one using your rejection reason.',
    },
    {
      question: 'Can several people approve drafts?',
      answer: 'Yes. Anyone whose role allows approving can work the queue.',
    },
    {
      question: 'Will I be reminded about pending drafts?',
      answer: 'Approval reminders and SLA alerts are on the roadmap. Today, pending drafts are shown in the queue.',
    },
  ],
  related: ['autonomy-levels', 'ai-email-drafting', 'team-roles'],
  cta: { title: 'Stay in control while Nova learns', description: 'See the approval queue in action in a 30-minute demo.' },
}
