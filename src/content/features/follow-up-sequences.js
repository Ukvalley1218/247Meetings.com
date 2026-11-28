import { Repeat } from 'lucide-react'

/** P013 · /features/follow-up-sequences · keyword: automated follow up emails */
export default {
  slug: 'follow-up-sequences',
  icon: Repeat,
  meta: {
    title: 'Automated follow-up emails that stop on reply | 247Meetings',
    description:
      'Built-in and custom sequences with timing per step. Follow-ups thread under the first email and stop the moment someone replies.',
  },
  hero: {
    description:
      'Most meetings come from a follow-up, not the first email. Nova sends each step on schedule, in the same thread, and stops the second a lead replies.',
    visual: 'sequence',
  },
  problem: {
    title: 'The follow-up is where outbound is won or lost',
    description: 'Manual follow-up is the first thing to slip when a week gets busy. Automated follow-up that ignores replies is worse.',
    before: {
      title: 'Follow-up today',
      points: [
        'Steps sent days late, or skipped',
        'New subject lines break the thread',
        'Leads who replied still get the next step',
        'Every rep times things differently',
      ],
    },
    after: {
      title: 'Follow-up with Nova',
      points: [
        'Every step sends on schedule',
        'Exact “Re:” subject keeps one thread',
        'The sequence stops the moment someone replies',
        'One timing standard across the team',
      ],
    },
  },
  benefitsTitle: 'Follow-ups that know when to stop',
  benefits: [
    {
      eyebrow: 'Sequences',
      title: 'Built-in or your own',
      text: 'Start from a built-in sequence method, or build your own with the number of steps and days between them. Each step is written fresh for its place in the conversation.',
      bullets: ['Built-in sequence methods', 'Custom steps and timing', 'Each step aware of the ones before it'],
      visual: 'draft',
    },
    {
      eyebrow: 'Stop-on-reply',
      title: 'A reply ends the sequence',
      text: 'When a lead replies, the remaining steps are cancelled and the reply goes to Nova’s reply handling. Out-of-office replies are handled too, so you do not follow up with an empty inbox.',
      bullets: ['Remaining steps cancelled on reply', 'Out-of-office detected', 'The reply is answered, not ignored'],
      link: { label: 'More about reply handling', href: '/features/reply-handling' },
      visual: 'replies',
    },
    {
      eyebrow: 'Timing',
      title: 'Sent when people read email',
      text: 'Every step goes out on a weekday between 9:00 and 17:00 in the lead’s own time zone, with a little random spacing so sends do not land in robotic bursts.',
      bullets: ['Lead-local business hours', 'Natural spacing between sends', 'Within each mailbox’s daily cap'],
      link: { label: 'More about the campaign builder', href: '/features/campaign-builder' },
      visual: 'campaign',
    },
  ],
  steps: {
    title: 'How a sequence runs',
    items: [
      { title: 'First email', text: 'Sent in the lead’s business hours.' },
      { title: 'Wait', text: 'The gap you set, measured in days.' },
      { title: 'Follow-up', text: 'Same thread, new angle, only if there is no reply.' },
      { title: 'Stop or finish', text: 'Ends on reply, or after the last step.' },
    ],
  },
  faqs: [
    {
      question: 'How many follow-ups should a sequence have?',
      answer: 'Most teams use two to four follow-ups over two to three weeks. Built-in sequences start there, and you can adjust them.',
    },
    {
      question: 'Do follow-ups stay in the same email thread?',
      answer: 'Yes. Follow-ups keep the exact original subject with “Re:”, so the lead sees one conversation.',
    },
    {
      question: 'What if the lead is out of office?',
      answer: 'Out-of-office replies are recognised and handled separately, so the lead is re-engaged after they return.',
    },
    {
      question: 'Can different campaigns use different sequences?',
      answer: 'Yes. Each campaign picks its own sequence and timing.',
    },
  ],
  related: ['reply-handling', 'ai-email-drafting', 'campaign-builder'],
  cta: { title: 'Never forget a follow-up again', description: 'See a full sequence run, and stop, in the demo.' },
}
