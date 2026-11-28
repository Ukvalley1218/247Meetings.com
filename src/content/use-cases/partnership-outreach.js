import { CalendarCheck, Handshake, Inbox, Send, Target, UserRound } from 'lucide-react'

/** P062 · /use-cases/partnership-outreach · template T6 · sample names are fictional */
export default {
  slug: 'partnership-outreach',
  icon: Handshake,
  meta: {
    title: 'Partnership outreach: book partner intro calls | 247Meetings',
    description:
      'Reach agencies, resellers and integration partners with thoughtful emails, follow up patiently, and book intro calls with your partnerships team.',
  },
  hero: {
    eyebrow: 'Use case',
    title: 'Open partner conversations at scale',
    description:
      'Partnerships start with dozens of introductions, and most partnership teams are one or two people. Nova reaches potential partners with thoughtful emails, follows up patiently, and books intro calls, while terms stay with your team.',
    scenario: {
      who: 'A partnerships lead building an agency and reseller channel',
      start: '200 agencies and integration partners in target markets',
      goal: 'Intro calls with partners who serve your ideal customers',
      nova: 'Partner-specific emails, follow-ups and booking',
    },
  },
  timeline: {
    title: 'What Nova does, day by day',
    description: 'An example partner campaign at autonomy Level 1, so every email is reviewed.',
    items: [
      { icon: Target, label: 'Day 0', title: 'Partner persona defined', text: 'You describe the partner types you want, what they gain, and topics to avoid.' },
      { icon: Send, label: 'Days 1–3', title: 'First emails, reviewed', text: 'At Level 1 you approve each email; Nova learns from your edits.' },
      { icon: Inbox, tone: 'ok', label: 'Days 3–14', title: 'Patient follow-up', text: 'Partners reply slowly. Follow-ups are spaced out and stop on reply.' },
      { icon: UserRound, tone: 'warn', label: 'When asked', title: 'Terms go to you', text: 'Questions about commission or commercial terms are handed to the partnerships lead.' },
      { icon: CalendarCheck, tone: 'ok', label: 'Ongoing', title: 'Intro calls booked', text: 'Interested partners get times on the partnerships lead’s calendar.' },
    ],
  },
  thread: {
    title: 'One partner conversation',
    description: 'A sample partner outreach thread. Names and companies are fictional.',
    subject: 'Your clients and month-end approvals',
    email: {
      from: 'Maya at Northfield Analytics',
      to: 'Tom B., Managing Director, Kestrel Growth',
      body: [
        'Hi Tom,',
        'Kestrel works with a lot of finance teams at growing companies. Many of them ask us for help with reporting, and we would rather send them to a partner who knows their business.',
        'Open to a short call about how a partnership could work?',
        'Maya',
      ],
    },
    reply: { from: 'Tom B.', body: 'Interesting. Happy to talk; what does the partner model look like?' },
    nova: {
      from: 'Maya at Northfield Analytics',
      body: ['Good question, Tom. Maya will walk you through the model on a call. Here are some times (your time zone):'],
      slots: ['Tue 11:00', 'Wed 15:00', 'Thu 09:30'],
      close: 'Pick one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Wed 15:00 with Maya · Google Meet link sent',
    notes: [
      { title: 'Partner’s angle first', text: 'It starts with what is in it for Kestrel’s clients, not a pitch.' },
      { title: 'Terms stay human', text: 'Nova did not invent a commission model; it booked a call to discuss it.' },
      { title: 'Reviewed at Level 1', text: 'Partner emails were approved before sending.' },
      { title: 'Right calendar', text: 'Booked with the partnerships lead, not a sales rep.' },
    ],
  },
  kpis: {
    title: 'What to measure',
    description: 'Numbers from one example partner campaign. Your results will differ.',
    items: [
      { value: '200', label: 'Partners contacted', note: 'Every email reviewed first' },
      { value: '27', label: 'Replies', note: 'Partners reply slowly' },
      { value: '10', label: 'Interested', note: 'Terms questions handed off' },
      { value: '8', label: 'Intro calls booked', note: 'On the partnerships calendar' },
    ],
    disclaimer: 'Illustrative example only. Not a benchmark or a guarantee of results.',
  },
  features: ['icp-personas', 'human-handoff', 'approvals'],
  faqs: [
    { question: 'Will Nova discuss commission or terms?', answer: 'Not on its own. Pricing and terms outside your playbook are handed to a person.' },
    { question: 'Can partner meetings go to the partnerships team only?', answer: 'Yes. Set routing for the partner campaign to the partnerships lead’s calendar.' },
    { question: 'Should partner outreach run at full autopilot?', answer: 'Most teams keep it at Level 1 or 2, because partner relationships are high-value and fewer in number.' },
  ],
  related: ['outbound-meeting-booking', 'webinar-follow-up', 'lead-reactivation'],
  cta: { title: 'Build your partner channel faster', description: 'See a partner campaign set up in a 30-minute demo.' },
}
