import { CHECKED, NOT_STATED, switchingSteps, trademarkDisclaimer } from './shared'

/** P065 · /compare/instantly · template T7 · LEGAL REVIEW REQUIRED before publishing (§13, §17.4) */
export default {
  slug: 'instantly',
  name: 'Instantly',
  legalReview: true,
  checked: CHECKED,
  card: 'High-volume cold email with unlimited mailboxes and an AI Reply Agent.',
  meta: {
    title: '247Meetings vs Instantly: an honest comparison',
    description:
      'Instantly vs 247Meetings: unlimited mailboxes and warmup on one side, Google Calendar booking, routing, autonomy levels and domain brakes on the other.',
  },
  hero: {
    title: '247Meetings vs Instantly',
    description:
      'Instantly is built for sending cold email at volume, with unlimited mailboxes, a warmup network and an AI Reply Agent. 247Meetings is built around what happens after the reply: booking on your reps’ real calendars, with approval levels and safety brakes.',
  },
  summary: {
    them: {
      label: 'Choose Instantly if',
      points: [
        'You run very high volume across many mailboxes',
        'You want a large warmup network included',
        'You already book through Calendly',
      ],
    },
    us: {
      label: 'Choose 247Meetings if',
      points: [
        'You want meetings booked from real Google Calendar availability',
        'You need routing across reps and approval levels',
        'You want sending to stop automatically when rates spike',
      ],
    },
    verdict: 'Both automate replies. The difference is how meetings get booked and how much control you keep.',
  },
  table: {
    title: 'Side by side',
    columns: ['247Meetings', 'Instantly'],
    rows: [
      { label: 'Connected sending mailboxes', us: 'Google Workspace mailboxes, each with a ramp-up cap', them: 'Unlimited on all plans [1]' },
      { label: 'Mailbox warmup', us: 'Ramp-up schedules on real sending (no warmup network)', them: 'Warmup network included [1]' },
      { label: 'Unified reply inbox', us: true, them: 'Yes, Unibox with AI labels [1]' },
      { label: 'AI replies to leads', us: true, them: 'Yes, AI Reply Agent [2]' },
      { label: 'Reply types recognised', us: 'Nine, including legal threat and “call me”', them: 'Interested, not interested, out of office labels [1]' },
      { label: 'Human approval before sending', us: 'Four autonomy levels', them: 'Human-in-the-loop mode for replies [2]' },
      { label: 'Meeting booking', us: 'Slots from Google Calendar, proposed in the reply', them: 'Through Calendly [3]' },
      { label: 'Routing meetings across reps', us: 'Round robin, weighted, sequential, soonest, by owner', them: NOT_STATED },
      { label: 'Org-wide auto-brake on bounce and complaint rates', us: true, them: NOT_STATED },
      { label: 'Legal threats handed to a person', us: true, them: NOT_STATED },
    ],
  },
  wins: {
    them: {
      title: 'Where Instantly wins',
      points: [
        { title: 'Mailbox scale', text: 'Unlimited sending accounts on every plan suits teams that spread volume across many inboxes.' },
        { title: 'Warmup network', text: 'A built-in warmup network for new mailboxes, which 247Meetings does not offer.' },
        { title: 'Calendly users', text: 'If your team already lives in Calendly, Instantly’s agent works with it directly.' },
      ],
    },
    us: {
      title: 'Where 247Meetings wins',
      points: [
        { title: 'Booking on real calendars', text: 'Nova reads Google Calendar availability, proposes slots in the reply and books with double-book protection.' },
        { title: 'Routing across your team', text: 'Meetings go to the right rep with round robin, weighted or owner routing and weekly caps.' },
        { title: 'Control you can dial', text: 'Four autonomy levels, with legal threats and call requests always handed to a person.' },
        { title: 'Brakes on your domain', text: 'Sending stops across the org when bounce or complaint rates cross your limits.' },
      ],
    },
  },
  steps: switchingSteps('Instantly'),
  faqs: [
    { question: 'Does Instantly reply to leads with AI too?', answer: 'Yes. Instantly offers an AI Reply Agent. The main differences are how meetings are booked, routing across reps, and the controls around it.' },
    { question: 'Does 247Meetings offer a warmup network?', answer: 'No. New mailboxes ramp up real sending volume gradually instead.' },
    { question: 'Can I use both?', answer: 'Yes. Some teams keep high-volume sending in one tool and run reply handling and booking for priority campaigns in 247Meetings.' },
  ],
  disclaimer: trademarkDisclaimer('Instantly'),
  sources: [
    { label: 'Instantly help center: What is Instantly?', url: 'https://help.instantly.ai/en/articles/6221655-what-is-instantly' },
    { label: 'Instantly help center: AI Reply Agent', url: 'https://help.instantly.ai/en/articles/11774076-ai-reply-agent' },
    { label: 'Instantly help center: Calendly integration', url: 'https://help.instantly.ai/en/articles/13616389-calendly-integration' },
  ],
  related: [
    { label: 'Auto-booking', title: 'From “interested” to a calendar invite', href: '/features/auto-booking' },
    { label: 'Deliverability guardrails', title: 'Protect your domain automatically', href: '/features/deliverability-guardrails' },
    { label: 'vs Smartlead', title: 'Another high-volume sending tool, compared', href: '/compare/smartlead' },
  ],
  cta: { title: 'See the difference in a demo', description: 'Watch Nova book a meeting from a real reply in 30 minutes.' },
}
