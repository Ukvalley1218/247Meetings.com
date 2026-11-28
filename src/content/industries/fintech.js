import { Landmark } from 'lucide-react'

/** P049 · /industries/fintech · template T5 · fictional sample company "Closeflow" · compliance: regulated claims */
export default {
  slug: 'fintech',
  icon: Landmark,
  meta: {
    title: 'Cold email for fintech companies | 247Meetings',
    description:
      'Outbound for fintech: careful, claim-safe emails to finance leaders, review before sending, and meetings booked straight onto your sales team’s calendars.',
  },
  hero: {
    eyebrow: 'For fintech',
    title: 'Outbound for fintech, with claims you can stand behind',
    description:
      'Finance buyers are sceptical and regulated claims need care. Nova writes plain emails to finance leaders, and approval levels let your team review every word before it sends.',
    pains: ['Every claim needs compliance review', 'CFOs ignore hype', 'Long, multi-person buying cycles'],
    visual: 'draft',
  },
  personas: {
    title: 'Two buyers a fintech company might target',
    description: 'Example personas for a company selling finance-operations software.',
    items: [
      {
        title: 'Head of Finance',
        company: 'Fintech or scale-up, 50–500 employees',
        pain: 'A slow month-end close and approvals chased over email.',
        tone: 'Direct and numbers-first. No hype, no exaggeration.',
        angle: 'Days saved at month-end, explained concretely.',
      },
      {
        title: 'Financial Controller',
        company: 'Mid-market company preparing for an audit',
        pain: 'Audit preparation that depends on spreadsheets and memory.',
        tone: 'Precise and careful. Accuracy matters more than enthusiasm.',
        angle: 'A clean audit trail for every approval.',
      },
    ],
  },
  thread: {
    title: 'A sample fintech thread',
    description: 'Written by Nova for the Head of Finance persona and approved at autonomy Level 1. Names are fictional.',
    subject: 'Month-end close at a 200-person fintech',
    email: {
      from: 'Sam at Closeflow',
      to: 'Dana R., Head of Finance',
      body: [
        'Hi Dana,',
        'Most finance teams your size still chase approvals by email in the last week of the month. Closeflow puts every sign-off in one queue with a full audit trail.',
        'Worth a 20-minute look next week?',
        'Sam',
      ],
    },
    reply: { from: 'Dana R.', body: 'Looks relevant. Could we talk next week? Our controller should join too.' },
    nova: {
      from: 'Sam at Closeflow',
      body: ['Happy to, Dana. These times work for Sam next week (your time zone), and you can add your controller to the invite:'],
      slots: ['Tue 10:00', 'Wed 14:30', 'Thu 11:00'],
      close: 'Pick one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Tue 10:00 with Sam · Google Meet link sent',
    notes: [
      { title: 'No promises', text: 'It describes what the product does, with no guaranteed savings or returns.' },
      { title: 'Reviewed first', text: 'At Level 1 the email was approved by the team before sending.' },
      { title: 'Handles the buying group', text: 'Nova made it easy to add the controller to the invite.' },
      { title: 'Plain language', text: 'Finance leaders trust specifics, not adjectives.' },
    ],
  },
  plays: {
    title: 'Three plays that work in fintech',
    items: [
      { title: 'Review everything at first', text: 'Run new campaigns at Level 1 so compliance can approve every email.' },
      { title: 'Topics to avoid, written down', text: 'Put banned claims and phrases in the persona so Nova never uses them.' },
      { title: 'Multi-threading', text: 'Reach the finance lead and the controller with separate personas and campaigns.' },
    ],
  },
  compliance: {
    title: 'Compliance notes for fintech outreach',
    points: [
      'Avoid promises about returns, savings or regulatory outcomes; describe what the product does.',
      'Some countries have financial promotion rules that apply to marketing messages. Check with your compliance team.',
      'Do not imply approval or endorsement by a regulator.',
      'Use autonomy Level 1 so every email can be reviewed before it is sent.',
    ],
    note: 'General information, not legal or regulatory advice.',
  },
  faqs: [
    { question: 'Can our compliance team approve every email?', answer: 'Yes. At autonomy Level 1 every email waits in the approval queue, and rejection reasons shape later drafts.' },
    { question: 'Can we stop Nova using certain words?', answer: 'Yes. List topics and phrases to avoid in each persona, and Nova follows them.' },
    { question: 'Is our data kept separate?', answer: 'Yes. Your workspace, mailboxes and leads belong to your organisation only. See our security page for details.' },
  ],
  related: ['saas', 'consulting', 'it-services'],
  cta: { title: 'Outbound your compliance team can approve', description: 'See the approval flow for regulated outreach in a demo.' },
}
