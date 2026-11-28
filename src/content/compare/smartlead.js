import { CHECKED, NOT_STATED, switchingSteps, trademarkDisclaimer } from './shared'

/** P066 · /compare/smartlead · template T7 · LEGAL REVIEW REQUIRED before publishing (§13, §17.4) */
export default {
  slug: 'smartlead',
  name: 'Smartlead',
  legalReview: true,
  checked: CHECKED,
  card: 'Unlimited mailboxes, warmup and a master inbox, with AI reply drafts.',
  meta: {
    title: '247Meetings vs Smartlead: an honest comparison',
    description:
      'Smartlead vs 247Meetings: unlimited mailboxes, warmup and a master inbox, compared with autonomous replies, calendar booking and domain brakes.',
  },
  hero: {
    title: '247Meetings vs Smartlead',
    description:
      'Smartlead is built for sending at scale, with unlimited mailboxes, warmup and a master inbox where its Reply Agent drafts answers for you to send. 247Meetings can answer replies and book meetings on its own, at the approval level you choose.',
  },
  summary: {
    them: {
      label: 'Choose Smartlead if',
      points: [
        'You send from many mailboxes and want them all in one inbox',
        'You want warmup included in your plan',
        'You prefer to send every reply yourself',
      ],
    },
    us: {
      label: 'Choose 247Meetings if',
      points: [
        'You want replies answered and meetings booked without manual work',
        'You need meetings routed across reps on Google Calendar',
        'You want approval levels you can raise over time',
      ],
    },
    verdict: 'Smartlead drafts; Nova can draft or act, depending on the level you set.',
  },
  table: {
    title: 'Side by side',
    columns: ['247Meetings', 'Smartlead'],
    rows: [
      { label: 'Connected sending mailboxes', us: 'Google Workspace mailboxes, each with a ramp-up cap', them: 'Unlimited on all plans [1]' },
      { label: 'Mailbox warmup', us: 'Ramp-up schedules on real sending', them: 'Included, with warmup pools by plan [1]' },
      { label: 'Unified reply inbox', us: true, them: 'Yes, Master Inbox [1]' },
      { label: 'AI reply handling', us: 'Classifies, answers and acts by reply type', them: 'Reply Agent drafts replies you review and send [2]' },
      { label: 'Meeting booking', us: 'Slots from Google Calendar, booked automatically', them: 'Drafts can include calendar links [2]' },
      { label: 'Routing meetings across reps', us: 'Round robin, weighted, sequential, soonest, by owner', them: NOT_STATED },
      { label: 'Approval levels', us: 'Four autonomy levels', them: 'Draft-and-review for replies [2]' },
      { label: 'Org-wide auto-brake on bounce and complaint rates', us: true, them: NOT_STATED },
      { label: 'Legal threats handed to a person', us: true, them: NOT_STATED },
    ],
  },
  wins: {
    them: {
      title: 'Where Smartlead wins',
      points: [
        { title: 'Mailbox scale', text: 'Unlimited mailboxes on every plan, all feeding one Master Inbox.' },
        { title: 'Warmup included', text: 'Warmup is part of every plan, which 247Meetings does not offer.' },
        { title: 'Agencies at volume', text: 'Built for sending large volumes across many clients and inboxes.' },
      ],
    },
    us: {
      title: 'Where 247Meetings wins',
      points: [
        { title: 'Replies handled end to end', text: 'Nova classifies each reply into nine types and acts: books, snoozes, suppresses or hands off.' },
        { title: 'Booking without links', text: 'Slots come from Google Calendar in the reply itself, and the meeting is booked with a Meet link.' },
        { title: 'Routing and caps', text: 'Meetings go to the right rep with weekly caps per person.' },
        { title: 'Safety brakes', text: 'An org-wide auto-brake and incidents protect your domain.' },
      ],
    },
  },
  steps: switchingSteps('Smartlead'),
  faqs: [
    { question: 'Does Smartlead have AI replies?', answer: 'Its Reply Agent drafts replies in the Master Inbox, which you review and send. Nova can draft for review or send on its own, depending on your autonomy level.' },
    { question: 'Does 247Meetings include warmup?', answer: 'It uses ramp-up schedules on real sending rather than a warmup network.' },
    { question: 'Can agencies use 247Meetings?', answer: 'Yes, with a separate workspace for each client.' },
  ],
  disclaimer: trademarkDisclaimer('Smartlead'),
  sources: [
    { label: 'Smartlead pricing and plans', url: 'https://www.smartlead.ai/pricing' },
    { label: 'Smartlead help center: Reply Agent overview', url: 'https://helpcenter.smartlead.ai/en/articles/431-reply-agent-overview-and-setup-guide' },
  ],
  related: [
    { label: 'Reply handling', title: 'Every reply read, classified and answered', href: '/features/reply-handling' },
    { label: 'Autonomy levels', title: 'You choose how much Nova does alone', href: '/features/autonomy-levels' },
    { label: 'vs Instantly', title: 'Another high-volume sending tool, compared', href: '/compare/instantly' },
  ],
  cta: { title: 'See replies handled end to end', description: 'Watch Nova answer and book in a 30-minute demo.' },
}
