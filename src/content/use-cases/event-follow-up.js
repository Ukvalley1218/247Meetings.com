import { CalendarCheck, Inbox, LayoutDashboard, Repeat, Send, Ticket, Upload } from 'lucide-react'

/** P059 · /use-cases/event-follow-up · template T6 · sample names are fictional */
export default {
  slug: 'event-follow-up',
  icon: Ticket,
  meta: {
    title: 'Event and trade show follow-up | 247Meetings',
    description:
      'Turn conference and trade show contacts into meetings. Import the list the same day, send personal follow-ups that mention the event, and book calls.',
  },
  hero: {
    eyebrow: 'Use case',
    title: 'Turn event contacts into meetings, while they still remember you',
    description:
      'Most event leads go cold in a spreadsheet. Nova follows up with every contact personally, mentions the event, answers the replies and books meetings for your team, starting the day after the show.',
    scenario: {
      who: 'A team back from a trade show with a stack of badge scans',
      start: '350 contacts from the event, exported as CSV',
      goal: 'Meetings booked within two weeks of the event',
      nova: 'Personal follow-ups, replies and booking',
    },
  },
  timeline: {
    title: 'What Nova does, day by day',
    description: 'An example event follow-up campaign at autonomy Level 2.',
    items: [
      { icon: Upload, label: 'Day 0', title: 'Contacts imported', text: 'You upload the badge-scan export. Nova maps the columns and verifies addresses the same day.' },
      { icon: Send, label: 'Day 1', title: 'Personal follow-ups', text: 'Each email mentions the event and the contact’s role, sent in their business hours.' },
      { icon: Repeat, label: 'Day 4', title: 'Second touch', text: 'A short follow-up in the same thread for anyone who has not replied.' },
      { icon: Inbox, tone: 'ok', label: 'Days 1–8', title: 'Replies handled', text: 'Interested contacts get slots; questions about pricing go to your team.' },
      { icon: CalendarCheck, tone: 'ok', label: 'Days 2–10', title: 'Meetings booked', text: 'Booked onto the routed rep’s calendar with a Meet link.' },
      { icon: LayoutDashboard, label: 'Day 14', title: 'Event ROI, counted', text: 'Run the event as its own campaign and see meetings booked from it.' },
    ],
  },
  thread: {
    title: 'One contact from the show',
    description: 'A sample event follow-up thread. Names and companies are fictional.',
    subject: 'Following up from the Supply Chain Summit',
    email: {
      from: 'Hannah at Brightway Logistics',
      to: 'Victor N., Supply Chain Director',
      body: [
        'Hi Victor,',
        'Thanks for stopping by our stand at the Supply Chain Summit. You mentioned capacity gets tight on your Midwest lanes before peak.',
        'Worth a 20-minute call to look at options before your next carrier review?',
        'Hannah',
      ],
    },
    reply: { from: 'Victor N.', body: 'Good to hear from you. Yes, let us talk next week.' },
    nova: {
      from: 'Hannah at Brightway Logistics',
      body: ['Great, Victor. Here are some times for Hannah next week (your time zone):'],
      slots: ['Mon 09:30', 'Wed 14:00', 'Thu 10:00'],
      close: 'Choose one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Wed 14:00 with Hannah · Google Meet link sent',
    notes: [
      { title: 'Mentions the event', text: 'Context from the stand conversation makes the email feel personal.' },
      { title: 'Sent the next day', text: 'Interest is highest right after the event.' },
      { title: 'One clear next step', text: 'A short call, tied to something Victor already said.' },
      { title: 'Tracked as its own campaign', text: 'Meetings from this event are counted separately.' },
    ],
  },
  kpis: {
    title: 'What to measure',
    description: 'Numbers from one example event campaign. Your results will differ.',
    items: [
      { value: '350', label: 'Event contacts', note: 'Verified and imported the same day' },
      { value: '41', label: 'Replies', note: 'Read and classified' },
      { value: '16', label: 'Interested', note: 'Offered times in the thread' },
      { value: '11', label: 'Meetings booked', note: 'Counted against the event' },
    ],
    disclaimer: 'Illustrative example only. Not a benchmark or a guarantee of results.',
  },
  features: ['lead-import', 'follow-up-sequences', 'analytics'],
  faqs: [
    { question: 'Can the emails mention what we talked about at the stand?', answer: 'Yes, if you add notes as a column in your import or describe the event in the campaign. Nova uses that context.' },
    { question: 'How soon after the event can we start?', answer: 'As soon as the list is imported and verified. Many teams launch the next working day.' },
    { question: 'Can we see meetings per event?', answer: 'Yes. Run each event as its own campaign and compare meetings booked on the dashboard.' },
  ],
  related: ['webinar-follow-up', 'outbound-meeting-booking', 'lead-reactivation'],
  cta: { title: 'Make your next event pay for itself', description: 'Bring an event list to the demo and see the follow-up Nova would send.' },
}
