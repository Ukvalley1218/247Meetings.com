import { CalendarCheck, Inbox, LayoutDashboard, MonitorPlay, Send, Upload, Users } from 'lucide-react'

/** P061 · /use-cases/webinar-follow-up · template T6 · sample names are fictional */
export default {
  slug: 'webinar-follow-up',
  icon: MonitorPlay,
  meta: {
    title: 'Webinar follow-up that books sales meetings | 247Meetings',
    description:
      'Follow up with webinar attendees and no-shows separately, answer their questions and book meetings for sales, starting the morning after.',
  },
  hero: {
    eyebrow: 'Use case',
    title: 'Turn webinar sign-ups into sales conversations',
    description:
      'Webinars bring two lists: people who attended and people who registered but missed it. Nova follows up with each group differently, answers their replies and books meetings for sales.',
    scenario: {
      who: 'A marketing team after a product webinar',
      start: '420 registrants: 180 attended, 240 missed it',
      goal: 'Sales meetings with the most interested registrants',
      nova: 'Two follow-up tracks, replies and booking',
    },
  },
  timeline: {
    title: 'What Nova does, day by day',
    description: 'An example webinar follow-up with two campaigns at autonomy Level 2.',
    items: [
      { icon: Upload, label: 'Day 0', title: 'Lists imported', text: 'You import attendees and no-shows as separate lists, each verified and checked against suppression.' },
      { icon: Users, label: 'Day 1', title: 'Two different first emails', text: 'Attendees hear a follow-up on a point from the session; no-shows hear what they missed.' },
      { icon: Send, label: 'Day 4', title: 'Follow-ups', text: 'A second touch in the same thread for anyone who has not replied.' },
      { icon: Inbox, tone: 'ok', label: 'Days 1–8', title: 'Replies handled', text: 'Questions are answered or handed to sales; interested registrants get times to meet.' },
      { icon: CalendarCheck, tone: 'ok', label: 'Days 2–10', title: 'Meetings booked', text: 'Booked onto sales calendars via routing, with Meet links.' },
      { icon: LayoutDashboard, label: 'Day 14', title: 'Compare the tracks', text: 'See meetings booked from attendees versus no-shows on the dashboard.' },
    ],
  },
  thread: {
    title: 'One attendee, one meeting',
    description: 'A sample webinar follow-up for the attendee track. Names and companies are fictional.',
    subject: 'Your question from Tuesday’s webinar',
    email: {
      from: 'Jonas at Orbitly',
      to: 'Lisa M., Head of Customer Success',
      body: [
        'Hi Lisa,',
        'Thanks for joining Tuesday’s session on churn signals. A few people asked how this works with an existing helpdesk, and it is easier to show than to explain.',
        'Want a 20-minute walkthrough with your own setup in mind?',
        'Jonas',
      ],
    },
    reply: { from: 'Lisa M.', body: 'Yes, that was my question too. Can we do it this week?' },
    nova: {
      from: 'Jonas at Orbitly',
      body: ['Of course, Lisa. Here are times this week (your time zone):'],
      slots: ['Wed 11:00', 'Thu 14:30', 'Fri 10:00'],
      close: 'Pick one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Thu 14:30 with Jonas · Google Meet link sent',
    notes: [
      { title: 'Different tracks', text: 'Attendees and no-shows get different emails, because their context differs.' },
      { title: 'Picks up the session', text: 'It continues a question raised in the webinar.' },
      { title: 'Next morning', text: 'Sent while the session is still fresh.' },
      { title: 'Booked for sales', text: 'Routing put the meeting on the right rep’s calendar.' },
    ],
  },
  kpis: {
    title: 'What to measure',
    description: 'Numbers from one example webinar. Your results will differ.',
    items: [
      { value: '420', label: 'Registrants', note: 'Split into attendee and no-show tracks' },
      { value: '52', label: 'Replies', note: 'Read and classified' },
      { value: '19', label: 'Interested', note: 'Offered times in the thread' },
      { value: '12', label: 'Meetings booked', note: 'Compared by track on the dashboard' },
    ],
    disclaimer: 'Illustrative example only. Not a benchmark or a guarantee of results.',
  },
  features: ['lead-import', 'ai-email-drafting', 'calendar-routing'],
  faqs: [
    { question: 'Can attendees and no-shows get different emails?', answer: 'Yes. Import them as separate lists and run a campaign for each, with its own angle.' },
    { question: 'Does this replace our webinar email platform?', answer: 'No. Keep recordings and reminders where they are. Nova handles one-to-one follow-up that aims for a meeting.' },
    { question: 'Can marketing see the meetings it sourced?', answer: 'Yes. Each campaign shows meetings booked on the dashboard.' },
  ],
  related: ['event-follow-up', 'outbound-meeting-booking', 'partnership-outreach'],
  cta: { title: 'Make your next webinar book meetings', description: 'Bring a registrant list to the demo and see both tracks.' },
}
