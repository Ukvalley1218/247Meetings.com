import { Rocket } from 'lucide-react'

/** P030 · /features/campaign-builder · keyword: cold email campaign builder */
export default {
  slug: 'campaign-builder',
  icon: Rocket,
  meta: {
    title: 'Cold email campaign builder | 247Meetings',
    description:
      'Launch an outbound campaign in four steps: goal and targeting, sequence, tracking, then review and launch. Nova runs it from there.',
  },
  hero: {
    description:
      'Four steps from idea to live campaign: choose who you are targeting, pick a sequence, set tracking, then review and launch. Nova takes it from the first email to the booked meeting.',
    visual: 'campaign',
  },
  problem: {
    title: 'Setting up outbound should not take a week',
    description: 'Most campaign tools ask for twenty settings before the first email. Most of those choices should be defaults.',
    before: {
      title: 'Campaign setup today',
      points: [
        'Lists, templates and schedules live in different tools',
        'Sending limits are guessed, then broken',
        'Nobody checks the whole setup before it goes live',
        'Launching means copying the last campaign and hoping',
      ],
    },
    after: {
      title: 'With the campaign builder',
      points: [
        'Targeting, sequence and tracking in one flow',
        'Mailbox caps and send windows applied for you',
        'A review step shows exactly what will happen',
        'One click to launch, pause or resume',
      ],
    },
  },
  benefitsTitle: 'Four steps, then Nova runs it',
  benefits: [
    {
      eyebrow: 'Step 1 · Goal and targeting',
      title: 'Start from who you sell to',
      text: 'Pick the personas and lead lists for this campaign. Nova already knows your company profile and products, so every email is written for the people you choose.',
      bullets: ['Target one or more personas', 'Use imported, verified lead lists', 'Suppressed contacts are excluded automatically'],
      link: { label: 'More about ICP and personas', href: '/features/icp-personas' },
      visual: 'persona',
    },
    {
      eyebrow: 'Step 2 · Sequence',
      title: 'Choose how the follow-ups run',
      text: 'Use a built-in sequence or your own. Set the number of steps and the days between them. Every step threads under the first email and stops on reply.',
      bullets: ['Built-in and custom sequences', 'Timing per step', 'Stop-on-reply always on'],
      link: { label: 'More about follow-up sequences', href: '/features/follow-up-sequences' },
      visual: 'sequence',
    },
    {
      eyebrow: 'Step 3 · Tracking',
      title: 'Decide what you measure',
      text: 'Turn open and click tracking on or off per campaign. Tracking runs on your own domain, and every email carries an unsubscribe link.',
      bullets: ['Open and click tracking toggles', 'Custom tracking domain', 'Unsubscribe link on every email'],
      link: { label: 'More about tracking', href: '/features/tracking' },
      visual: 'tracking',
    },
  ],
  steps: {
    title: 'From blank page to live campaign',
    items: [
      { title: 'Goal and targeting', text: 'Choose personas and the lead lists to reach.' },
      { title: 'Sequence', text: 'Pick a built-in or custom sequence and its timing.' },
      { title: 'Tracking', text: 'Set open, click and unsubscribe options.' },
      { title: 'Review and launch', text: 'Check the summary, choose an autonomy level and launch.' },
    ],
  },
  faqs: [
    {
      question: 'How long does it take to launch a campaign?',
      answer: 'Once your mailboxes, company profile and leads are in place, building a campaign is four short steps. Most of the work is choosing who to target.',
    },
    {
      question: 'Can I edit a campaign after launch?',
      answer: 'You can pause and resume a campaign at any time. Pause first if you want to change the audience or sequence, so nothing sends mid-change.',
    },
    {
      question: 'Which autonomy level should a new campaign use?',
      answer: 'Start at Level 1 so you approve every email. After a week of good drafts, move to Level 2 or higher.',
    },
    {
      question: 'Will a new campaign hurt my sending domain?',
      answer: 'Campaigns respect each mailbox’s ramp-up cap and send window, and the auto-brake pauses sending if bounce or complaint rates spike.',
    },
  ],
  related: ['follow-up-sequences', 'icp-personas', 'autonomy-levels'],
  cta: { title: 'Launch your first campaign with Nova', description: 'We will build one with you, live, in the demo.' },
}
