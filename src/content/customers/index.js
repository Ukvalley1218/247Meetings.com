/**
 * P083 customers index + P084 case study template.
 * ALL STORIES ARE SAMPLE (WEBSITE_SPEC.md §13–14): fictional companies, people and
 * numbers, flagged `placeholder: true`. Replace with real, approved stories before launch.
 */
export const caseStudies = [
  {
    slug: 'northfield-analytics',
    company: 'Northfield Analytics',
    industry: 'SaaS',
    size: '120 employees',
    region: 'United Kingdom',
    headline: 'How Northfield Analytics stopped losing warm replies',
    summary: 'A sales team that handled replies by hand moved reply handling and booking to Nova, and kept approval over every first email.',
    placeholder: true,
    quote: {
      text: 'We used to lose warm replies in someone’s inbox. Now every reply gets an answer, and the meeting is already on the right rep’s calendar.',
      name: 'Maya Chen',
      role: 'Head of Sales',
    },
    challenge: [
      'Northfield’s three SDRs sent outbound by hand. Replies landed in individual inboxes, and interested leads sometimes waited a day or more for an answer.',
      'Scheduling took several emails per meeting, and follow-ups slipped whenever the team was busy with demos.',
    ],
    approach: [
      'The team connected Google Workspace, described its product and two personas, and launched at autonomy Level 2: first emails approved by a person, everything after sent by Nova.',
      'Calendar routing shared meetings across two account executives with weekly caps, and legal threats and call requests were handed to the sales lead.',
    ],
    results: [
      { value: '[X]', label: 'Meetings booked in the first 60 days' },
      { value: '[X] hrs', label: 'Saved per SDR each week' },
      { value: '[X]%', label: 'Of interested replies answered the same day' },
    ],
    features: ['reply-handling', 'auto-booking', 'calendar-routing'],
  },
  {
    slug: 'ledgerline',
    company: 'Ledgerline',
    industry: 'Fintech',
    size: '15 employees',
    region: 'United States',
    headline: 'How a founder ran outbound without hiring an SDR',
    summary: 'Ledgerline’s founder used Nova to run outbound to finance leaders while staying in control of every first email.',
    placeholder: true,
    quote: {
      text: 'I’m a solo founder with no SDR. Nova books my first calls every week, and I still approve the opening email of each sequence myself.',
      name: 'Daniel Okafor',
      role: 'Founder',
    },
    challenge: [
      'As a founder selling to finance teams, Daniel spent mornings on prospecting and follow-ups, and replies often waited until evening.',
      'Financial claims needed care, so fully automated sending felt risky.',
    ],
    approach: [
      'Daniel started at Level 1, approving every email, and listed claims to avoid in the persona. After a few weeks of good drafts he moved to Level 2.',
      'Nova offered slots from his Google Calendar and handed pricing questions outside his playbook back to him.',
    ],
    results: [
      { value: '[X]', label: 'First calls booked per month' },
      { value: '[X] hrs', label: 'Of prospecting time saved each week' },
      { value: '0', label: 'SDR hires needed to start outbound' },
    ],
    features: ['autonomy-levels', 'ai-email-drafting', 'human-handoff'],
  },
  {
    slug: 'brightway-logistics',
    company: 'Brightway Logistics',
    industry: 'Logistics',
    size: '400 employees',
    region: 'United States',
    headline: 'How Brightway Logistics protected its domain while scaling outbound',
    summary: 'A RevOps-led rollout that put deliverability guardrails first, then scaled sending across new mailboxes.',
    placeholder: true,
    quote: {
      text: 'The auto-brake paused a mailbox before our bounce rate became a problem. That is what made IT comfortable letting an AI send from our domain.',
      name: 'Priya Raman',
      role: 'RevOps Lead',
    },
    challenge: [
      'IT was wary of any tool sending from the company domain, and a previous campaign had caused a bounce spike.',
      'Sales wanted more volume before the peak season planning window.',
    ],
    approach: [
      'RevOps set bounce and complaint limits, ramped new mailboxes on a schedule and imported only verified leads.',
      'When one mailbox hit its bounce limit, it paused automatically and an incident showed the bad list segment, which was removed.',
    ],
    results: [
      { value: '[X]', label: 'Mailboxes ramped without incident' },
      { value: '[X]%', label: 'Bounce rate, kept under the team’s limit' },
      { value: '[X]', label: 'Meetings booked before peak season' },
    ],
    features: ['deliverability-guardrails', 'incidents-auto-brake', 'lead-import'],
  },
]

export const caseStudyBySlug = Object.fromEntries(caseStudies.map((c) => [c.slug, c]))
