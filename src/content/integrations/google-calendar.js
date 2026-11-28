import { Calendar } from 'lucide-react'

/** P033 · /integrations/google-calendar · template T3 */
export default {
  slug: 'google-calendar',
  icon: Calendar,
  status: 'available',
  meta: {
    title: 'Google Calendar integration for sales booking | 247Meetings',
    description:
      'Nova reads your reps’ real availability in Google Calendar, proposes slots in its replies and books meetings with a Google Meet link.',
  },
  hero: {
    description:
      'Nova books meetings straight onto your reps’ Google Calendars. It reads real availability, offers slots in its reply, and creates the event with a Google Meet link once the lead picks a time.',
    flows: ['Free time in', 'Meetings out', 'Meet links'],
  },
  rowsTitle: 'What Nova does with Google Calendar',
  rows: [
    {
      eyebrow: 'Availability',
      title: 'Slots from real free time',
      text: 'Before proposing times, Nova checks the routed rep’s calendar for free slots. It checks again before booking, so the same slot is never booked twice.',
      bullets: ['Free time read from the calendar', 'Double-book protection', 'Slots shown in the lead’s time zone'],
      link: { label: 'About auto-booking', href: '/features/auto-booking' },
      visual: 'slots',
    },
    {
      eyebrow: 'Events',
      title: 'Invites with Google Meet built in',
      text: 'Booked meetings appear on the rep’s calendar with a Google Meet link, and reminders go out 24 hours and 1 hour before.',
      bullets: ['Calendar event created', 'Google Meet link included', 'Reminders at 24h and 1h'],
      link: { label: 'About calendar routing', href: '/features/calendar-routing' },
      visual: 'bookings',
    },
  ],
  syncs: {
    title: 'What moves between Google Calendar and 247Meetings',
    columns: ['Data', 'Direction', 'What it is used for'],
    rows: [
      ['Free and busy time', { text: 'Calendar → 247Meetings', tone: 'ok' }, 'Finding slots to propose to interested leads'],
      ['Meeting events', { text: '247Meetings → Calendar', tone: 'accent' }, 'Booked meetings with the lead as a guest'],
      ['Google Meet links', { text: '247Meetings → Calendar', tone: 'accent' }, 'Added to every meeting Nova books'],
      ['Cancellations made in Calendar', { text: 'Coming soon', tone: 'neutral' }, 'Syncing changes made directly in Google Calendar back to 247Meetings'],
    ],
  },
  setup: {
    title: 'Connect Google Calendar in three steps',
    steps: [
      { title: 'Connect Workspace', text: 'Calendar access comes with your Google Workspace authorisation.' },
      { title: 'Add closers', text: 'Choose whose calendars Nova may book on.' },
      { title: 'Set routing', text: 'Pick a routing mode and weekly caps per person.' },
    ],
  },
  permissions: {
    title: 'The calendar permission we ask for, and why',
    description: 'Calendar access is granted through Google Workspace domain-wide delegation.',
    items: [
      {
        scope: 'calendar',
        name: 'See and edit calendars',
        why: 'To read free time for the closers you choose and create meeting events with Google Meet links.',
      },
    ],
    note: 'All four Google permissions are explained on the Google Workspace page.',
    noteLink: { label: 'Google Workspace integration', href: '/integrations/google-workspace' },
  },
  faqs: [
    {
      question: 'Whose calendars can Nova book on?',
      answer: 'Only the closers you add for routing. Each one is a calendar in your Google Workspace.',
    },
    {
      question: 'Does the lead get a normal calendar invite?',
      answer: 'Yes. The lead is invited to a regular Google Calendar event with a Google Meet link.',
    },
    {
      question: 'What if a rep moves or cancels the meeting in Google Calendar?',
      answer: 'Syncing changes made directly in the calendar is coming soon. For now, update the booking in 247Meetings too.',
    },
    {
      question: 'Do you support Outlook or other calendars?',
      answer: 'Not today. 247Meetings works with Google Calendar through Google Workspace.',
    },
  ],
  related: ['gmail', 'google-workspace', 'hubspot'],
  cta: { title: 'Meetings straight onto the right calendar', description: 'See a real booking happen in a 30-minute demo.' },
}
