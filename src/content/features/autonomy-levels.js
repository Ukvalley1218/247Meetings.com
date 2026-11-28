import { SlidersHorizontal } from 'lucide-react'

/** P017 · /features/autonomy-levels · keyword: ai approval workflow */
export default {
  slug: 'autonomy-levels',
  icon: SlidersHorizontal,
  meta: {
    title: 'AI approval workflow with four autonomy levels | 247Meetings',
    description:
      'Choose how much Nova does alone, from reviewing every email to full autopilot. Start at Level 1 and move up as you trust the drafts.',
  },
  hero: {
    description:
      'Four levels, from “I approve everything” to “Nova runs it”. Most teams start at Level 1, review a week of drafts, then move up one level at a time. You can step back down whenever you like.',
    visual: 'autonomy',
  },
  problem: {
    title: 'AI outreach should not be all or nothing',
    description: 'Most tools give you two options: write everything yourself, or let the AI loose on your domain.',
    before: {
      title: 'All or nothing',
      points: [
        'Full manual: AI only suggests, you do the work',
        'Full auto: emails go out unseen on day one',
        'No middle ground while you build trust',
        'One setting for every campaign',
      ],
    },
    after: {
      title: 'With autonomy levels',
      points: [
        'Four clear steps between manual and automatic',
        'Start safe, move up when the drafts earn it',
        'Handoffs to a person at every level',
        'Step back down at any time',
      ],
    },
  },
  benefitsTitle: 'Trust, earned one level at a time',
  benefits: [
    {
      eyebrow: 'Levels 1 and 2',
      title: 'Review while Nova learns',
      text: 'At Level 1 you approve every email. At Level 2 you approve first emails only, and follow-ups and replies send on their own. Your edits and rejections improve the drafts.',
      bullets: ['Every email reviewed at Level 1', 'First emails reviewed at Level 2', 'Edits and rejections teach Nova'],
      link: { label: 'More about approvals', href: '/features/approvals' },
      visual: 'approvals',
    },
    {
      eyebrow: 'Levels 3 and 4',
      title: 'Let Nova run',
      text: 'At Level 3 Nova sends freely from templates you have approved. At Level 4 it sends, replies and books on its own, and every action is logged.',
      bullets: ['Approved templates at Level 3', 'Full autopilot at Level 4', 'Every action in the activity feed'],
      link: { label: 'More about Autopilot', href: '/features/autopilot' },
      visual: 'activity',
    },
    {
      eyebrow: 'Always',
      title: 'Some things always come to you',
      text: 'Whatever the level, legal threats, call requests and pricing outside your playbook are handed to a person, and the auto-brake still protects your domain.',
      bullets: ['Human handoff at every level', 'Auto-brake at every level', 'Change the level whenever you like'],
      link: { label: 'More about human handoff', href: '/features/human-handoff' },
      visual: 'handoff',
    },
  ],
  table: {
    eyebrow: 'The four levels',
    title: 'What each level means',
    columns: ['Level', 'You review', 'Nova does alone', 'Good for'],
    rows: [
      [{ text: 'Level 1', tone: 'accent' }, 'Every email', 'Drafts and queues', 'Your first week'],
      [{ text: 'Level 2', tone: 'accent' }, 'First emails only', 'Follow-ups and replies', 'Once first emails look right'],
      [{ text: 'Level 3', tone: 'accent' }, 'New templates', 'Sends from approved templates', 'Steady, proven campaigns'],
      [{ text: 'Level 4', tone: 'ok' }, 'Handoffs only', 'Sends, replies and books', 'Teams that trust the drafts'],
    ],
  },
  steps: {
    title: 'The recommended path',
    items: [
      { title: 'Start at Level 1', text: 'Approve every draft for about a week.' },
      { title: 'Move to Level 2', text: 'Keep reviewing first emails only.' },
      { title: 'Try Level 3', text: 'Let approved templates send freely.' },
      { title: 'Reach Level 4', text: 'Full autopilot, with handoffs to you.' },
    ],
  },
  faqs: [
    {
      question: 'Can I go back down a level?',
      answer: 'Yes, at any time. Changing the level affects what happens from that point on.',
    },
    {
      question: 'Who can change the autonomy level?',
      answer: 'People whose role allows it, typically owners and admins.',
    },
    {
      question: 'Does Level 4 mean no human ever checks anything?',
      answer: 'No. Legal threats, call requests and pricing outside your playbook are still handed to a person, and every action is logged.',
    },
    {
      question: 'How long should we stay at Level 1?',
      answer: 'Until you are approving most drafts without edits. For many teams that is about a week.',
    },
  ],
  related: ['approvals', 'autopilot', 'human-handoff'],
  cta: { title: 'Start safe. Scale when you are ready.', description: 'See all four levels in a 30-minute demo.' },
}
