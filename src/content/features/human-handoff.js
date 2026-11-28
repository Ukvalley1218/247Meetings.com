import { UserRound } from 'lucide-react'

/** P025 · /features/human-handoff · keyword: sales handoff automation */
export default {
  slug: 'human-handoff',
  icon: UserRound,
  meta: {
    title: 'Human handoff for AI sales outreach | 247Meetings',
    description:
      'Legal threats, call requests and pricing questions outside your playbook go to a person, not an automatic reply. Take or close each one.',
  },
  hero: {
    description:
      'Nova knows when not to answer. Legal threats, requests for a call and pricing questions outside your playbook are paused and sent to your team, with the full thread attached.',
    visual: 'handoff',
  },
  problem: {
    title: 'An AI that answers everything is a liability',
    description: 'Some replies need judgement, a phone call or a person with authority. Automating those does damage.',
    before: {
      title: 'Automation without handoff',
      points: [
        'A legal complaint gets a cheerful follow-up',
        '“Call me” gets another email',
        'Discount requests get a made-up answer',
        'Sensitive threads hide in a busy inbox',
      ],
    },
    after: {
      title: 'With human handoff',
      points: [
        'Legal threats stop the thread at once',
        'Call requests go straight to a rep',
        'Pricing outside the playbook is escalated',
        'One queue for everything that needs a person',
      ],
    },
  },
  benefitsTitle: 'Know exactly when a person steps in',
  benefits: [
    {
      eyebrow: 'Detect',
      title: 'Spotted as the reply arrives',
      text: 'Reply handling flags legal threats and call requests the moment they arrive, and flags pricing questions your playbook does not cover.',
      bullets: ['Legal threat detection', '“Call me” detection', 'Playbook limits for pricing'],
      link: { label: 'More about reply handling', href: '/features/reply-handling' },
      visual: 'replies',
    },
    {
      eyebrow: 'Take',
      title: 'Take it, or close it',
      text: 'Each handoff shows the lead, the reason and the whole thread. Take it to handle yourself, or close it once it is dealt with.',
      bullets: ['Full thread context', 'Take or close actions', 'Nova stays quiet on that thread'],
      visual: 'activity',
    },
    {
      eyebrow: 'Route',
      title: 'Handoffs reach the right person',
      text: 'Roles decide who can work the handoff queue, so call requests reach a rep and legal issues reach someone with authority.',
      bullets: ['Role-based access', 'Every action logged', 'Works at every autonomy level'],
      link: { label: 'More about team roles', href: '/features/team-roles' },
      visual: 'team',
    },
  ],
  steps: {
    title: 'How a handoff works',
    items: [
      { title: 'Reply arrives', text: 'Nova reads and classifies it.' },
      { title: 'Flagged', text: 'Sensitive types are not answered automatically.' },
      { title: 'Queued', text: 'The thread joins the handoff queue.' },
      { title: 'Handled', text: 'A teammate takes it, then closes it.' },
    ],
  },
  faqs: [
    {
      question: 'Which replies are handed off?',
      answer: 'Legal threats, requests for a call, and pricing questions outside your playbook. Any reply can also be handed off manually.',
    },
    {
      question: 'Does handoff still happen at autonomy Level 4?',
      answer: 'Yes. Handoffs happen at every level. Full autopilot never answers a legal threat or a call request on its own.',
    },
    {
      question: 'Does Nova keep emailing a lead after a handoff?',
      answer: 'No. The thread stays with your team until someone closes the handoff.',
    },
    {
      question: 'What counts as “outside the playbook” for pricing?',
      answer: 'Anything your company profile and product details do not cover, such as discounts or custom terms.',
    },
  ],
  related: ['reply-handling', 'autonomy-levels', 'team-roles'],
  cta: { title: 'Automation with a human safety net', description: 'See how handoffs reach your team in a 30-minute demo.' },
}
