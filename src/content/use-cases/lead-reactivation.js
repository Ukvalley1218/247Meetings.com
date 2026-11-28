import { CalendarCheck, Inbox, LayoutDashboard, RefreshCw, Send, Upload } from 'lucide-react'

/** P058 · /use-cases/lead-reactivation · template T6 · sample names are fictional */
export default {
  slug: 'lead-reactivation',
  icon: RefreshCw,
  meta: {
    title: 'Reactivate old and “not now” leads | 247Meetings',
    description:
      'Turn old pipeline, closed-lost deals and “not now” replies into new meetings. Nova re-engages them with a fresh angle and books the ones who are ready.',
  },
  hero: {
    eyebrow: 'Use case',
    title: 'Bring old and “not now” leads back to life',
    description:
      'Every CRM is full of leads that said “not now”, went quiet or were lost months ago. Some of them are ready today. Nova re-engages them with a fresh angle, handles the replies and books the ones who are ready to talk.',
    scenario: {
      who: 'A sales team with a year of untouched pipeline',
      start: '600 old leads and closed-lost contacts, exported from the CRM',
      goal: 'Meetings with leads whose situation has changed',
      nova: 'A fresh first email, follow-ups, replies and booking',
    },
  },
  timeline: {
    title: 'What Nova does, day by day',
    description: 'An example reactivation campaign at autonomy Level 2.',
    items: [
      { icon: Upload, label: 'Day 0', title: 'Old leads imported', text: 'You export the list from your CRM. The import wizard verifies addresses and removes anyone who opted out.' },
      { icon: Send, label: 'Days 0–3', title: 'A fresh first email', text: 'Nova writes a new angle that acknowledges time has passed, instead of repeating the old pitch.' },
      { icon: Inbox, tone: 'ok', label: 'Days 2–8', title: 'Replies sorted', text: 'Interested leads get slots, “still not now” is snoozed again, forwarded replies continue with the new contact, and bounces are suppressed.' },
      { icon: CalendarCheck, tone: 'ok', label: 'Days 3–10', title: 'Meetings booked', text: 'Ready leads are booked onto the right rep’s calendar with a Meet link.' },
      { icon: LayoutDashboard, label: 'Day 14', title: 'Results reviewed', text: 'The dashboard shows which old leads came back, and the rest are snoozed for later.' },
    ],
  },
  thread: {
    title: 'One lead who came back',
    description: 'A sample reactivation thread. Names and companies are fictional.',
    subject: 'Six months on: still chasing approvals?',
    email: {
      from: 'Sam at Ledgerline',
      to: 'Ben C., Finance Director',
      body: [
        'Hi Ben,',
        'We spoke in the spring and the timing was not right. A lot of teams revisit approvals before year-end, so I thought it worth checking in once.',
        'Is it worth a short call now, or should I leave it?',
        'Sam',
      ],
    },
    reply: { from: 'Ben C.', body: 'Actually yes, we have new headcount and the problem got worse. Let us talk.' },
    nova: {
      from: 'Sam at Ledgerline',
      body: ['Good to hear from you, Ben. Here are a few times for Sam (your time zone):'],
      slots: ['Tue 09:30', 'Wed 13:00', 'Fri 11:00'],
      close: 'Pick one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Wed 13:00 with Sam · Google Meet link sent',
    notes: [
      { title: 'Acknowledges the past', text: 'It refers to the earlier conversation instead of pretending it never happened.' },
      { title: 'Easy to say no', text: '“Or should I leave it?” makes a reply more likely either way.' },
      { title: 'New context wins', text: 'Ben’s situation changed, which is exactly what reactivation looks for.' },
      { title: 'Suppression respected', text: 'Anyone who opted out earlier was removed before sending.' },
    ],
  },
  kpis: {
    title: 'What to measure',
    description: 'Numbers from one example reactivation campaign. Your results will differ.',
    items: [
      { value: '600', label: 'Old leads contacted', note: 'After verification and suppression' },
      { value: '31', label: 'Replies', note: 'Including “still not now”' },
      { value: '9', label: 'Interested', note: 'Situation had changed' },
      { value: '6', label: 'Meetings booked', note: 'From pipeline you already paid for' },
    ],
    disclaimer: 'Illustrative example only. Not a benchmark or a guarantee of results.',
  },
  features: ['lead-import', 'reply-handling', 'compliance-suppression'],
  faqs: [
    { question: 'Can I pull old leads straight from my CRM?', answer: 'Today, export them as CSV and use the import wizard. Pushing data back to the CRM is coming soon.' },
    { question: 'Will people who opted out be emailed again?', answer: 'No. Imports check your suppression list, including blocked domains.' },
    { question: 'What about leads who said “not now” to Nova earlier?', answer: 'They are snoozed automatically and re-engaged later, without a separate campaign.' },
  ],
  related: ['outbound-meeting-booking', 'no-show-recovery', 'event-follow-up'],
  cta: { title: 'Find the meetings hiding in your CRM', description: 'Bring an old list to the demo and see what Nova would send.' },
}
