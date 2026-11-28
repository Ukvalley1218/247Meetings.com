import { Ban, CalendarCheck, Inbox, LayoutDashboard, Repeat, Rocket, Send } from 'lucide-react'

/** P057 · /use-cases/outbound-meeting-booking · template T6 · sample names are fictional */
export default {
  slug: 'outbound-meeting-booking',
  icon: CalendarCheck,
  meta: {
    title: 'Book meetings from cold outbound, end to end | 247Meetings',
    description:
      'How Nova turns a list of verified leads into meetings on your calendar: first emails, follow-ups, reply handling and booking, day by day.',
  },
  hero: {
    eyebrow: 'Use case',
    title: 'Book meetings from cold outbound, end to end',
    description:
      'You bring a target list and a clear offer. Nova sends the first emails, follows up, reads every reply and books the interested leads onto your team’s calendars. Here is what that looks like, day by day.',
    scenario: {
      who: 'A B2B sales team with a target market and no time for manual follow-up',
      start: '1,000 verified leads, one persona, two ramped mailboxes',
      goal: 'Qualified meetings on account executives’ calendars',
      nova: 'First emails, follow-ups, replies and booking',
    },
  },
  timeline: {
    title: 'What Nova does, day by day',
    description: 'An example two-week campaign at autonomy Level 2.',
    items: [
      { icon: Rocket, label: 'Day 0', title: 'Campaign launches', text: 'You approve the first emails for the persona and launch at Level 2. Follow-ups and replies will send on their own.' },
      { icon: Send, label: 'Days 0–2', title: 'First emails go out', text: 'Sent in each lead’s business hours, spread across both mailboxes within their daily caps.' },
      { icon: Repeat, label: 'Day 3', title: 'First follow-up', text: 'Leads who have not replied get a fresh angle in the same “Re:” thread.' },
      { icon: Inbox, tone: 'ok', label: 'Days 3–6', title: 'Replies are handled', text: 'Interested leads get meeting slots, “not now” is snoozed, out-of-office is paused and opt-outs are suppressed.' },
      { icon: CalendarCheck, tone: 'ok', label: 'Days 4–8', title: 'Meetings are booked', text: 'Booked on the routed rep’s Google Calendar with a Meet link, then reminders at 24 hours and 1 hour.' },
      { icon: Ban, label: 'Day 12', title: 'Sequence ends', text: 'The final follow-up goes out. Anyone who never replied stops receiving emails.' },
      { icon: LayoutDashboard, label: 'Day 14', title: 'You review results', text: 'The dashboard shows sends, replies and meetings booked, with every action in the activity feed.' },
    ],
  },
  thread: {
    title: 'One lead from that campaign',
    description: 'A sample thread from the example campaign. Names and companies are fictional.',
    subject: 'Approvals at quarter-end',
    email: {
      from: 'Sam at Ledgerline',
      to: 'Ana P., Operations Director',
      body: [
        'Hi Ana,',
        'Operations teams your size often lose the last days of each quarter to chasing approvals. Ledgerline routes every approval to the right person and keeps an audit trail.',
        'Worth a 20-minute look?',
        'Sam',
      ],
    },
    reply: { from: 'Ana P.', body: 'Good timing, quarter-end was painful. Next week works.' },
    nova: {
      from: 'Sam at Ledgerline',
      body: ['Glad it is timely, Ana. Here are a few times for Sam next week (your time zone):'],
      slots: ['Mon 14:00', 'Tue 10:30', 'Thu 16:00'],
      close: 'Pick one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Tue 10:30 with Sam · reminders scheduled',
    notes: [
      { title: 'Follow-ups stopped', text: 'Ana replied on day 4, so her remaining follow-ups were cancelled automatically.' },
      { title: 'Answered in the same thread', text: 'Nova replied to Ana directly, while her interest was fresh.' },
      { title: 'Real availability', text: 'Slots came from Sam’s calendar, protected from double-booking.' },
      { title: 'Nothing for Sam to do', text: 'Sam’s first touch is the meeting itself.' },
    ],
  },
  kpis: {
    title: 'What to measure',
    description: 'Numbers from one example campaign, to show what each metric means. Your results will differ.',
    items: [
      { value: '1,000', label: 'Leads contacted', note: 'Verified leads that received a first email' },
      { value: '48', label: 'Replies', note: 'Every one read and classified' },
      { value: '14', label: 'Interested', note: 'Offered times in the same thread' },
      { value: '9', label: 'Meetings booked', note: 'The number that matters most' },
    ],
    disclaimer: 'Illustrative example only. Not a benchmark or a guarantee of results.',
  },
  features: ['autopilot', 'follow-up-sequences', 'auto-booking'],
  faqs: [
    {
      question: 'How many leads should a first campaign have?',
      answer: 'Enough to learn from, within your mailboxes’ ramp-up caps. Nova spreads sends across days so caps are never exceeded.',
    },
    {
      question: 'Do I have to approve every email?',
      answer: 'Only if you choose Level 1. In this example the team approved first emails only (Level 2).',
    },
    {
      question: 'What happens to leads who never reply?',
      answer: 'They receive the last step of the sequence and then nothing more. You can re-engage them later with a new campaign.',
    },
  ],
  related: ['lead-reactivation', 'event-follow-up', 'no-show-recovery'],
  cta: { title: 'Run this campaign with your own leads', description: 'We will set it up with you in a 30-minute demo.' },
}
