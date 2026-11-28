import { HeartPulse } from 'lucide-react'

/** P050 · /industries/healthcare · template T5 · fictional sample company "Tendrix" · compliance: no PHI */
export default {
  slug: 'healthcare',
  icon: HeartPulse,
  meta: {
    title: 'Cold email for healthcare vendors, without PHI | 247Meetings',
    description:
      'B2B outbound for companies selling to healthcare organisations: no patient data in outreach, every email reviewable, meetings booked automatically.',
  },
  hero: {
    eyebrow: 'For healthcare',
    title: 'Outbound to healthcare organisations, done carefully',
    description:
      'Selling to clinics, hospitals and care providers means busy buyers and strict rules. Nova writes respectful B2B emails to operational leaders, never uses patient information, and lets you review every message.',
    pains: ['Buyers buried in clinical priorities', 'Strict rules on data and claims', 'Gatekeepers and long approvals'],
    visual: 'autonomy',
  },
  personas: {
    title: 'Two buyers a healthcare vendor might target',
    description: 'Example personas for a company selling scheduling software to clinics. Business roles only, never patients.',
    items: [
      {
        title: 'Practice Manager',
        company: 'Multi-site outpatient clinic group',
        pain: 'Missed appointments and staff time lost to phone scheduling.',
        tone: 'Respectful and brief. They are interrupted all day.',
        angle: 'Fewer no-shows and less time on the phone, in operational terms.',
      },
      {
        title: 'Director of Operations',
        company: 'Regional care provider, 5–20 locations',
        pain: 'Inconsistent processes across sites and little visibility.',
        tone: 'Measured and factual. Avoid clinical claims.',
        angle: 'One consistent process across every site.',
      },
    ],
  },
  thread: {
    title: 'A sample healthcare thread',
    description: 'Written by Nova for the Practice Manager persona. No patient information is used. Names are fictional.',
    subject: 'Fewer missed appointments across your clinics',
    email: {
      from: 'Nina at Tendrix',
      to: 'James O., Practice Manager',
      body: [
        'Hi James,',
        'Clinic groups with several sites often lose hours each week to phone rescheduling. Tendrix lets patients confirm or move appointments themselves, and gives your team one view across locations.',
        'Would a 20-minute walkthrough be useful?',
        'Nina',
      ],
    },
    reply: { from: 'James O.', body: 'Yes, rescheduling is a constant headache. Early mornings work best for me.' },
    nova: {
      from: 'Nina at Tendrix',
      body: ['Thanks, James. Here are some early slots (your time zone):'],
      slots: ['Tue 08:00', 'Wed 08:30', 'Fri 08:00'],
      close: 'Choose one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Wed 08:30 with Nina · Google Meet link sent',
    notes: [
      { title: 'No patient data', text: 'The email talks about operations, never individuals or health information.' },
      { title: 'No clinical claims', text: 'It describes scheduling, not health outcomes.' },
      { title: 'Listens to preferences', text: 'James asked for early mornings, so Nova offered early slots.' },
      { title: 'Reviewable', text: 'Healthcare teams usually run at Level 1 so every email is approved.' },
    ],
  },
  plays: {
    title: 'Three plays that work in healthcare',
    items: [
      { title: 'Target operational roles', text: 'Write to practice managers and operations leaders, not clinicians mid-shift.' },
      { title: 'Review before sending', text: 'Use Level 1 approvals so every message is checked by your team.' },
      { title: 'Respect timing', text: 'Snooze “after our inspection” replies and come back when things are calmer.' },
    ],
  },
  compliance: {
    title: 'Compliance notes for healthcare outreach',
    points: [
      'Never include protected health information (PHI) or any patient details in outreach or lead lists.',
      'Email business contacts in their professional role only; do not email patients.',
      'Avoid clinical or outcome claims unless your regulatory team has approved them.',
      'Rules such as HIPAA in the US apply to patient data; keep it out of your sales tools entirely.',
    ],
    note: 'General information, not legal or regulatory advice.',
  },
  faqs: [
    { question: 'Can patient information end up in emails?', answer: 'Only if it is in your lead list or persona, so keep it out. Import business contacts only, and use Level 1 review to check every email.' },
    { question: 'Can we review every email before it sends?', answer: 'Yes. Autonomy Level 1 holds every email for approval.' },
    { question: 'Can Nova avoid medical claims?', answer: 'Yes. Add “no clinical or outcome claims” to the persona’s topics to avoid.' },
  ],
  related: ['education', 'consulting', 'saas'],
  cta: { title: 'Careful outbound for healthcare markets', description: 'See the review flow and guardrails in a 30-minute demo.' },
}
