import { BellRing, CalendarCheck, CalendarX, Inbox, Send } from 'lucide-react'

/** P060 · /use-cases/no-show-recovery · template T6 · sample names are fictional */
export default {
  slug: 'no-show-recovery',
  icon: CalendarX,
  meta: {
    title: 'No-show recovery: rebook missed sales meetings | 247Meetings',
    description:
      'Fewer no-shows with reminders at 24 hours and 1 hour, and automatic follow-up to rebook anyone who misses the call. No awkward chasing by hand.',
  },
  hero: {
    eyebrow: 'Use case',
    title: 'Rebook missed meetings without chasing',
    description:
      'A no-show is not a no. Nova sends reminders before every meeting, and when someone misses the call, it follows up politely with new times, so your reps never have to chase.',
    scenario: {
      who: 'An account executive with a full calendar of first meetings',
      start: 'Meetings booked by Nova, with a few no-shows each week',
      goal: 'Rebook missed meetings without manual chasing',
      nova: 'Reminders, no-show follow-up and rebooking',
    },
  },
  timeline: {
    title: 'What Nova does around every meeting',
    description: 'From booking to rebooking, for one meeting.',
    items: [
      { icon: CalendarCheck, label: 'Booking day', title: 'Meeting booked', text: 'The meeting lands on the rep’s Google Calendar with a Meet link.' },
      { icon: BellRing, label: '24 hours before', title: 'First reminder', text: 'A short reminder with the time and the Meet link.' },
      { icon: BellRing, label: '1 hour before', title: 'Second reminder', text: 'A final nudge just before the call.' },
      { icon: CalendarX, tone: 'warn', label: 'Meeting time', title: 'The lead does not show', text: 'The rep marks the meeting as a no-show in 247Meetings.' },
      { icon: Send, label: 'Same day', title: 'Polite follow-up', text: 'Nova writes in the same thread, assumes the best, and offers new times.' },
      { icon: Inbox, tone: 'ok', label: 'Next days', title: 'Rebooked', text: 'When the lead picks a time, the new meeting is booked with fresh reminders.' },
    ],
  },
  thread: {
    title: 'One missed meeting, rebooked',
    description: 'A sample no-show follow-up. Names and companies are fictional.',
    subject: 'Re: Approvals at quarter-end',
    email: {
      from: 'Sam at Ledgerline',
      to: 'Ana P., Operations Director',
      body: [
        'Hi Ana,',
        'Looks like today’s call did not work out, no problem at all; quarter-end weeks are busy.',
        'Would one of these times work better?',
        'Sam',
      ],
    },
    reply: { from: 'Ana P.', body: 'So sorry, I was pulled into a meeting. Thursday would be great.' },
    nova: {
      from: 'Sam at Ledgerline',
      body: ['No problem at all, Ana. Here are some Thursday times (your time zone):'],
      slots: ['Thu 10:00', 'Thu 13:30', 'Thu 16:00'],
      close: 'Pick one and I will send a new invite.',
    },
    outcome: 'Rebooked Thu 13:30 with Sam · reminders scheduled at 24h and 1h',
    notes: [
      { title: 'No guilt trip', text: 'The follow-up assumes the best, which makes a reply easy.' },
      { title: 'Same thread', text: 'It continues the original conversation, so context is kept.' },
      { title: 'New times, straight away', text: 'Ana did not have to ask; slots were offered in the reply.' },
      { title: 'Reminders reset', text: 'The new meeting gets its own 24-hour and 1-hour reminders.' },
    ],
  },
  kpis: {
    title: 'What to measure',
    description: 'Numbers from one example month. Your results will differ.',
    items: [
      { value: '80', label: 'Meetings booked', note: 'All with reminders' },
      { value: '9', label: 'No-shows', note: 'Marked by reps' },
      { value: '6', label: 'Rebooked', note: 'Without manual chasing' },
      { value: '0', label: 'Hours chasing', note: 'Nova sent every follow-up' },
    ],
    disclaimer: 'Illustrative example only. Not a benchmark or a guarantee of results.',
  },
  features: ['auto-booking', 'calendar-routing', 'reply-handling'],
  faqs: [
    { question: 'How does Nova know someone did not show?', answer: 'The rep updates the meeting status to no-show in 247Meetings, and the follow-up starts from there.' },
    { question: 'Do reminders go out for every meeting?', answer: 'Yes. Meetings Nova books get reminders 24 hours and 1 hour before.' },
    { question: 'What if the lead cancels in Google Calendar?', answer: 'Syncing cancellations made directly in the calendar is coming soon. Until then, update the booking status in 247Meetings.' },
  ],
  related: ['outbound-meeting-booking', 'lead-reactivation', 'webinar-follow-up'],
  cta: { title: 'Stop losing meetings to no-shows', description: 'See reminders and rebooking in a 30-minute demo.' },
}
