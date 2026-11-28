import { CalendarCheck } from 'lucide-react'

/** P015 · /features/auto-booking · keyword: automatic meeting scheduling */
export default {
  slug: 'auto-booking',
  icon: CalendarCheck,
  meta: {
    title: 'Automatic meeting scheduling from replies | 247Meetings',
    description:
      'Nova proposes real free slots in its reply and books the meeting with a Google Meet link, double-book protection and reminders.',
  },
  hero: {
    description:
      'When a lead says yes, Nova replies with times your rep is actually free, books the one they pick, and sends a Google Meet invite. No scheduling links, no ping-pong.',
    visual: 'slots',
  },
  problem: {
    title: 'Interested is not the same as booked',
    description: 'Every email spent agreeing on a time is a chance for a warm lead to go cold.',
    before: {
      title: 'Scheduling by hand',
      points: [
        'Five emails to agree on one time',
        'Slots offered that are no longer free',
        'Invites sent without a video link',
        'No reminder, so the lead forgets',
      ],
    },
    after: {
      title: 'Booking with Nova',
      points: [
        'Slots proposed in the first reply',
        'Real availability, with double-book protection',
        'Google Meet link on every invite',
        'Reminders at 24 hours and 1 hour',
      ],
    },
  },
  benefitsTitle: 'From reply to calendar invite',
  benefits: [
    {
      eyebrow: 'Book',
      title: 'Booked on the right calendar',
      text: 'Free slots come from your reps’ Google Calendars. When the lead picks one, the meeting is booked with a Google Meet link, and the slot is protected from double-booking.',
      bullets: ['Real Google Calendar availability', 'Double-book protection', 'Google Meet link included'],
      visual: 'bookings',
    },
    {
      eyebrow: 'Route',
      title: 'The right rep, every time',
      text: 'Routing decides whose calendar the slots come from: round robin, weighted, sequential, soonest available, or by owner.',
      bullets: ['Several routing modes', 'Weekly caps per rep', 'Set per campaign'],
      link: { label: 'More about calendar routing', href: '/features/calendar-routing' },
      visual: 'routing',
    },
    {
      eyebrow: 'Show up',
      title: 'Reminders and no-show follow-up',
      text: 'Nova sends reminders 24 hours and 1 hour before the meeting. If the lead does not show, Nova follows up to rebook.',
      bullets: ['24-hour reminder', '1-hour reminder', 'No-show follow-up'],
      visual: 'activity',
    },
  ],
  steps: {
    title: 'How a meeting gets booked',
    items: [
      { title: 'Lead says yes', text: 'The reply is classified as interested.' },
      { title: 'Slots found', text: 'Free times are read from the routed rep’s calendar.' },
      { title: 'Slots proposed', text: 'Nova replies in the same thread.' },
      { title: 'Lead picks', text: 'The meeting is booked with a Meet link.' },
      { title: 'Reminders', text: 'Sent at 24 hours and 1 hour before.' },
    ],
  },
  faqs: [
    {
      question: 'Do leads have to use a booking link?',
      answer: 'No. Nova offers times in a normal email reply, and the lead simply answers with the one they want. A public self-serve booking page is planned.',
    },
    {
      question: 'Which calendars are supported?',
      answer: 'Google Calendar, through your Google Workspace connection.',
    },
    {
      question: 'What if the slot is taken before the lead replies?',
      answer: 'Double-book protection checks the calendar again before booking, so a taken slot is not booked twice.',
    },
    {
      question: 'What happens if a meeting is cancelled in Google Calendar?',
      answer: 'Syncing cancellations made directly in the calendar is on the roadmap. Today, update the booking status in 247Meetings.',
    },
  ],
  related: ['calendar-routing', 'reply-handling', 'autopilot'],
  cta: { title: 'Let Nova handle the scheduling', description: 'Reply “interested” to a test email in the demo and get a real invite.' },
}
