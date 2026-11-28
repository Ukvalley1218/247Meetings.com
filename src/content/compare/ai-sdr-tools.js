import { CHECKED } from './shared'

/**
 * P070 · /compare/ai-sdr-tools · template T7
 * Category page: names no vendors, so it makes no competitor claims. Instead it
 * lists the questions to ask any AI SDR tool and gives our own answers.
 */
export default {
  slug: 'ai-sdr-tools',
  name: 'AI SDR tools',
  checked: CHECKED,
  card: 'Questions to ask any AI SDR tool, with our honest answers.',
  meta: {
    title: 'How to compare AI SDR tools: 10 questions | 247Meetings',
    description:
      'Choosing an AI SDR? Ten questions to ask any vendor about control, deliverability, replies and booking, with 247Meetings’ own answers.',
  },
  hero: {
    title: 'How to compare AI SDR tools',
    description:
      'AI SDR tools promise a lot, and they work in very different ways. Instead of ranking vendors, here are the questions worth asking any of them, and how 247Meetings answers each one.',
  },
  summary: {
    them: {
      label: 'Be careful if a tool',
      points: [
        'Sends on its own from day one with no review option',
        'Cannot tell you which mailboxes and domains it sends from',
        'Promises guaranteed meetings or inbox placement',
      ],
    },
    us: {
      label: 'Look for a tool that',
      points: [
        'Lets you choose how much it does alone',
        'Hands sensitive replies to a person',
        'Stops sending automatically when something looks wrong',
      ],
    },
    verdict: 'The right AI SDR is the one you can control, audit and trust with your domain.',
  },
  table: {
    title: 'Ten questions to ask, with our answers',
    columns: ['247Meetings', 'Ask any vendor'],
    rows: [
      { label: 'Can I review emails before they send?', us: 'Yes, four autonomy levels', them: 'Is review optional, required or missing?' },
      { label: 'Which mailboxes does it send from?', us: 'Your own Google Workspace mailboxes', them: 'Your domain, or separate domains it manages?' },
      { label: 'What happens to replies?', us: 'Nine reply types, each with an action', them: 'Does it answer, or just label and forward?' },
      { label: 'How are meetings booked?', us: 'Slots from Google Calendar, booked in the thread', them: 'Booking link, calendar access or a person?' },
      { label: 'Who gets the meeting?', us: 'Routing across reps with weekly caps', them: 'Can it route across your team?' },
      { label: 'What about sensitive replies?', us: 'Legal threats and call requests go to a person', them: 'Which replies does it never answer?' },
      { label: 'What protects my domain?', us: 'Ramp-up, DNS checks and an org-wide auto-brake', them: 'Does sending stop automatically on bad rates?' },
      { label: 'Can I see everything it did?', us: 'Every action in the activity feed', them: 'Is there a full audit trail?' },
      { label: 'What access does it need?', us: 'Four listed Google scopes', them: 'Which permissions, and why?' },
      { label: 'Does it guarantee results?', us: 'No, and we explain why', them: 'Be wary of guaranteed meeting counts' },
    ],
  },
  wins: {
    them: {
      title: 'Where other AI SDR tools may fit better',
      points: [
        { title: 'Phone and LinkedIn', text: 'Some tools work across phone and LinkedIn. 247Meetings is email only.' },
        { title: 'Built-in lead data', text: 'Some tools include a contact database; with us, you import your own lists.' },
        { title: 'Outside Google Workspace', text: 'If you do not use Google Workspace, 247Meetings is not a fit today.' },
      ],
    },
    us: {
      title: 'Where 247Meetings is strongest',
      points: [
        { title: 'Control', text: 'Autonomy levels from review-everything to full autopilot.' },
        { title: 'After the reply', text: 'Answering, booking on real calendars and routing across reps.' },
        { title: 'Safety', text: 'Guardrails that protect your sending domain automatically.' },
        { title: 'Honesty', text: 'No guaranteed meetings or inbox placement, ever.' },
      ],
    },
  },
  steps: {
    title: 'How to evaluate any AI SDR',
    items: [
      { title: 'Shortlist', text: 'Pick two or three tools that fit your channels.' },
      { title: 'Ask the ten questions', text: 'Use the list above in every demo.' },
      { title: 'Pilot with review on', text: 'Approve every email for the first week.' },
      { title: 'Compare meetings booked', text: 'Judge on meetings, not opens.' },
    ],
  },
  faqs: [
    { question: 'What is an AI SDR?', answer: 'Software that does work a sales development rep would do, such as writing outreach, following up and booking meetings.' },
    { question: 'Will an AI SDR replace my team?', answer: 'It can take on repetitive work. Calls, judgement and complex conversations still need people.' },
    { question: 'Why does 247Meetings not name other tools here?', answer: 'Features change quickly. Questions you can ask any vendor stay useful longer than a ranking.' },
  ],
  disclaimer: `This page does not describe any specific vendor. Information about 247Meetings is current as of ${CHECKED}.`,
  related: [
    { label: 'vs hiring an SDR', title: 'An honest comparison with a human hire', href: '/compare/hiring-an-sdr' },
    { label: 'Autonomy levels', title: 'You choose how much Nova does alone', href: '/features/autonomy-levels' },
    { label: 'Security', title: 'Access, roles and audit trail', href: '/security' },
  ],
  cta: { title: 'Ask us the ten questions', description: 'Bring this list to a 30-minute demo.' },
}
