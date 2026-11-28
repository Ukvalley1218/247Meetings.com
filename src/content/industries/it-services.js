import { Server } from 'lucide-react'

/** P048 · /industries/it-services · template T5 · fictional sample company "Northgate IT" */
export default {
  slug: 'it-services',
  icon: Server,
  meta: {
    title: 'Cold email for IT services and MSPs | 247Meetings',
    description:
      'Outbound for IT service providers and MSPs: emails that speak to IT leaders’ real problems, steady follow-up, and discovery calls booked automatically.',
  },
  hero: {
    eyebrow: 'For IT services',
    title: 'Outbound for IT services and MSPs',
    description:
      'IT leaders are wary of vendors and short on time. Nova writes plain, specific emails about the problems they actually have, follows up patiently, and books discovery calls when they are ready to talk.',
    pains: ['Referrals are not enough to grow', 'Engineers doing sales on the side', 'Long cycles, forgotten follow-ups'],
    visual: 'campaign',
  },
  personas: {
    title: 'Two buyers an IT services firm might target',
    description: 'Example personas for a managed IT and security provider.',
    items: [
      {
        title: 'IT Director',
        company: 'Mid-size company, 200–1,000 employees',
        pain: 'A small team stretched across support tickets, security and projects.',
        tone: 'Technical and plain. No buzzwords; they will spot them.',
        angle: 'Taking a specific workload off their team, such as patching or after-hours monitoring.',
      },
      {
        title: 'COO or Operations Director',
        company: 'Growing business without a full IT department',
        pain: 'IT problems interrupting operations, and no clear owner for security.',
        tone: 'Business-first. Explain outcomes, not technology.',
        angle: 'Fewer interruptions and one accountable partner.',
      },
    ],
  },
  thread: {
    title: 'A sample IT services thread',
    description: 'Written by Nova for the IT Director persona. Names and companies are fictional.',
    subject: 'After-hours monitoring for a team of three',
    email: {
      from: 'Ravi at Northgate IT',
      to: 'Helen K., IT Director',
      body: [
        'Hi Helen,',
        'With three people covering support for 400 staff, after-hours alerts usually land on whoever is least asleep. We run overnight monitoring and patching for teams your size, so your people start the day with a report instead of an incident.',
        'Open to a short call to see if it fits?',
        'Ravi',
      ],
    },
    reply: { from: 'Helen K.', body: 'This is a real problem for us. Can we talk after our audit, the week of the 20th?' },
    nova: {
      from: 'Ravi at Northgate IT',
      body: ['Of course, Helen. Here are a few times that week (your time zone):'],
      slots: ['Mon 20th 14:00', 'Tue 21st 10:30', 'Wed 22nd 16:00'],
      close: 'Choose one and I will send the invite with a Meet link.',
    },
    outcome: 'Classified as Interested · booked Tue 21st 10:30 with Ravi · Google Meet link sent',
    notes: [
      { title: 'Specific, not generic', text: 'It names a real situation for a three-person team instead of “IT solutions”.' },
      { title: 'Respects their timing', text: 'Helen asked for a later week, so Nova offered slots in that week.' },
      { title: 'Short and plain', text: 'Technical buyers trust emails that sound like an engineer wrote them.' },
      { title: 'Booked on the right calendar', text: 'Routing sent the meeting to Ravi, who covers that region.' },
    ],
  },
  plays: {
    title: 'Three plays that work in IT services',
    items: [
      { title: 'Lead with one workload', text: 'Offer to take one clear job off their plate, then expand once you are trusted.' },
      { title: 'Patient follow-up', text: 'Buying cycles are long. Snooze “not now” replies and come back when budgets reset.' },
      { title: 'Route by region or specialism', text: 'Send security leads to security specialists and local leads to local account managers.' },
    ],
  },
  compliance: {
    title: 'Compliance notes for IT services outreach',
    points: [
      'Do not reference existing clients, their systems or incidents without written permission.',
      'Keep security claims accurate; avoid words like “guaranteed” or “unhackable”.',
      'Every email carries an unsubscribe link, List-Unsubscribe header and your postal address.',
      'B2B email rules differ by country in the EU and UK; check where your leads are based.',
    ],
    note: 'General information, not legal advice.',
  },
  faqs: [
    { question: 'Can engineers approve emails before they go out?', answer: 'Yes. At autonomy Level 1 every email waits for approval, and anyone with the right role can review them.' },
    { question: 'Our sales cycle is months long. Does Nova keep up?', answer: 'Yes. “Not now” replies are snoozed and re-engaged later, and sequences can run over weeks.' },
    { question: 'Can we target only companies of a certain size?', answer: 'Yes. Import lists filtered by size and describe the company size in the persona, so emails fit.' },
  ],
  related: ['saas', 'consulting', 'manufacturing'],
  cta: { title: 'More discovery calls, fewer cold calls', description: 'See Nova write for an IT services firm in a demo.' },
}
