import { Ban, CalendarCheck, Send, Target } from 'lucide-react'

/** P044 · /solutions/recruiters · template T4 · angle: candidate and client outreach */
export default {
  slug: 'recruiters',
  meta: {
    title: 'AI outreach for recruiters | 247Meetings',
    description:
      'Reach candidates and hiring managers with personal emails, follow up automatically, and book screening and intro calls straight onto your calendar.',
  },
  hero: {
    eyebrow: 'For recruiters',
    description:
      'Recruiting runs on two kinds of outreach: candidates for the roles you are filling, and clients who might hire. Nova writes to both in the right tone, follows up, and books the calls onto your calendar.',
    pains: ['Too many roles, too few hours', 'Candidates who reply and then go quiet', 'Business development always comes last'],
    visual: 'slots',
  },
  beforeAfter: {
    title: 'Fill roles and win clients at the same time',
    description: 'When the desk is busy, business development stops. With Nova, both run every day.',
    before: {
      title: 'Recruiting outreach today',
      points: [
        'Candidate messages copied and tweaked by hand',
        'Follow-ups forgotten as new roles arrive',
        'Screening calls scheduled over several emails',
        'Client outreach squeezed into Friday afternoons',
      ],
    },
    after: {
      title: 'Recruiting outreach with Nova',
      points: [
        'Personal emails per candidate and per client persona',
        'Follow-ups sent until they reply',
        'Screening calls booked straight onto your calendar',
        'Client campaigns running alongside candidate ones',
      ],
    },
  },
  workflows: {
    title: 'Four workflows recruiters hand to Nova',
    description: 'What triggers each one, what Nova does, and what stays with you.',
    items: [
      {
        icon: Target,
        title: 'Candidate outreach per role',
        text: 'Set up a persona per role, and Nova writes to each candidate about what they do.',
        steps: [
          { who: 'trigger', text: 'You import candidates for a new role' },
          { who: 'nova', text: 'Writes a personal first email about the role' },
          { who: 'you', text: 'Approve first emails at the start' },
        ],
      },
      {
        icon: CalendarCheck,
        title: 'Book screening calls',
        text: 'Interested candidates get times to talk in the same thread.',
        steps: [
          { who: 'trigger', text: 'A candidate replies with interest' },
          { who: 'nova', text: 'Offers slots and books a Google Meet call' },
          { who: 'you', text: 'Run the screening call' },
        ],
      },
      {
        icon: Send,
        title: 'Keep business development running',
        text: 'A separate campaign reaches hiring managers at target companies.',
        steps: [
          { who: 'trigger', text: 'A client campaign is live' },
          { who: 'nova', text: 'Sends, follows up and answers replies' },
          { who: 'you', text: 'Take the intro calls it books' },
        ],
      },
      {
        icon: Ban,
        title: 'Respect every “not interested”',
        text: 'Candidates who say no are never emailed again.',
        steps: [
          { who: 'trigger', text: 'A candidate opts out' },
          { who: 'nova', text: 'Suppresses them across every campaign' },
          { who: 'you', text: 'Nothing to track by hand' },
        ],
      },
    ],
  },
  recommended: ['icp-personas', 'auto-booking', 'compliance-suppression'],
  quote: {
    text: 'Nova books my screening calls while I am in interviews, and our client campaign finally runs every week instead of when I find time.',
    name: 'Aisha Mensah',
    role: 'Partner, Fernhill & Co',
    placeholder: true,
  },
  faqs: [
    {
      question: 'Can I run candidate and client outreach at once?',
      answer: 'Yes. Use separate personas and campaigns for candidates and clients. Each is written in its own tone.',
    },
    {
      question: 'Is cold emailing candidates allowed?',
      answer: 'Rules depend on where you and your candidates are. 247Meetings handles opt-outs, unsubscribe links and suppression, but check local rules with your legal advisor.',
    },
    {
      question: 'Can I import candidates from my ATS?',
      answer: 'Export a CSV from your ATS and use the import wizard. It verifies addresses and applies your suppression list.',
    },
    {
      question: 'What if a candidate wants a phone call?',
      answer: 'Call requests are handed to you instead of getting an automatic reply.',
    },
  ],
  cta: { title: 'Spend your time on placements, not follow-ups', description: 'See candidate and client campaigns side by side in a demo.' },
}
