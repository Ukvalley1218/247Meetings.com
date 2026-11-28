import { Briefcase } from 'lucide-react'

/** P053 · /industries/consulting · template T5 · fictional sample firm "Halden Partners" */
export default {
  slug: 'consulting',
  icon: Briefcase,
  meta: {
    title: 'Cold email for consulting firms | 247Meetings',
    description:
      'Outbound for consultancies: thoughtful, partner-level emails, follow-up that never feels pushy, and introductory calls booked onto partners’ calendars.',
  },
  hero: {
    eyebrow: 'For consulting',
    title: 'Outbound for consulting firms, in a partner’s voice',
    description:
      'Consulting is sold by trust, and partners have no time to prospect. Nova writes thoughtful, peer-level emails, follows up without pushing, and books introductory calls straight onto partners’ calendars.',
    pains: ['Pipeline depends on a few partners’ networks', 'No time to prospect between engagements', 'Feast-and-famine utilisation'],
    visual: 'handoff',
  },
  personas: {
    title: 'Two buyers a consulting firm might target',
    description: 'Example personas for an operations consultancy.',
    items: [
      {
        title: 'Chief Operating Officer',
        company: 'Mid-market company, 500–5,000 employees',
        pain: 'A transformation programme that has stalled.',
        tone: 'Peer-to-peer and thoughtful. Insight first, services second.',
        angle: 'A specific observation about why programmes like theirs stall.',
      },
      {
        title: 'Head of Strategy',
        company: 'Fast-growing company planning its next phase',
        pain: 'Too many priorities and not enough capacity to evaluate them.',
        tone: 'Concise and analytical.',
        angle: 'A structured way to decide, not more slides.',
      },
    ],
  },
  thread: {
    title: 'A sample consulting thread',
    description: 'Written by Nova for the COO persona. Names and firms are fictional.',
    subject: 'Why operations programmes stall in year two',
    email: {
      from: 'Claire at Halden Partners',
      to: 'Peter M., COO',
      body: [
        'Hi Peter,',
        'Operations programmes often stall in their second year, when the quick wins are done and ownership gets blurry. We help COOs reset ownership and pace without starting over.',
        'Would a 30-minute conversation be useful?',
        'Claire',
      ],
    },
    reply: { from: 'Peter M.', body: 'That is exactly where we are. Happy to talk, but I would like to understand your approach first.' },
    nova: {
      from: 'Claire at Halden Partners',
      body: ['That makes sense, Peter. Claire can walk you through the approach on a short call. Here are some times (your time zone):'],
      slots: ['Mon 11:00', 'Tue 15:00', 'Fri 10:00'],
      close: 'Pick one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Tue 15:00 with Claire · Google Meet link sent',
    notes: [
      { title: 'Insight first', text: 'It opens with an observation, not a list of services.' },
      { title: 'Peer tone', text: 'Written like a partner, not a sales team.' },
      { title: 'Answers the concern', text: 'Peter wanted to understand the approach, so the call is framed that way.' },
      { title: 'Partner’s calendar', text: 'Routing books the partner who owns that sector.' },
    ],
  },
  plays: {
    title: 'Three plays that work in consulting',
    items: [
      { title: 'Partner-owned accounts', text: 'Route meetings by owner so each partner keeps their own relationships.' },
      { title: 'Content-led follow-up', text: 'Follow up with a perspective or point of view, not “just checking in”.' },
      { title: 'Hand off the nuanced replies', text: 'Pricing and scoping questions go to a partner, not an automatic reply.' },
    ],
  },
  compliance: {
    title: 'Compliance notes for consulting outreach',
    points: [
      'Never reference client engagements, names or results without permission.',
      'Some professions, such as law and accounting, have rules on soliciting clients. Check your professional body’s guidance.',
      'Avoid promising specific outcomes or savings.',
      'Every email includes an unsubscribe link and your postal address.',
    ],
    note: 'General information, not legal or professional advice.',
  },
  faqs: [
    { question: 'Will it sound like a sales email?', answer: 'Not if your persona says otherwise. Set a peer-level tone and topics to avoid, and approve early drafts until it sounds right.' },
    { question: 'Can each partner keep their own accounts?', answer: 'Yes. Routing by owner books meetings with the partner who owns the account.' },
    { question: 'What about scoping and pricing questions?', answer: 'They are handed to a person instead of getting an automatic reply.' },
  ],
  related: ['it-services', 'fintech', 'saas'],
  cta: { title: 'More introductions, without partners prospecting', description: 'See Nova write in a partner’s voice in a demo.' },
}
