/**
 * P069 · /compare/hiring-an-sdr · template T7
 * Compares against a role, not a company. No salary or ramp-time figures are
 * claimed; costs vary by market (WEBSITE_SPEC.md §13: factual, dated claims only).
 */
export default {
  slug: 'hiring-an-sdr',
  name: 'Hiring an SDR',
  card: 'What an SDR does best, what Nova does best, and why many teams use both.',
  meta: {
    title: 'AI vs hiring an SDR: an honest comparison | 247Meetings',
    description:
      'Should you hire an SDR or use an AI agent? An honest comparison of what each does well, what each costs you, and how many teams use both.',
  },
  hero: {
    title: '247Meetings vs hiring an SDR',
    description:
      'An SDR and an AI agent are good at different things. Here is an honest look at both, including where a person is the better choice, so you can decide what your team actually needs.',
  },
  summary: {
    them: {
      label: 'Hire an SDR if',
      points: [
        'You need live discovery and qualification on the phone',
        'Your deals depend on building relationships across many people',
        'You want someone who can grow into an account executive',
      ],
    },
    us: {
      label: 'Choose 247Meetings if',
      points: [
        'Follow-ups, reply sorting and scheduling eat your team’s week',
        'You want outbound running before you can justify headcount',
        'You need consistent output that does not depend on one person',
      ],
    },
    verdict: 'Many teams use both: Nova does the repetitive work, people do the conversations.',
  },
  table: {
    title: 'Side by side',
    columns: ['247Meetings', 'Hiring an SDR'],
    rows: [
      { label: 'Writes and sends personalised first emails', us: true, them: true },
      { label: 'Sends every follow-up on schedule', us: true, them: 'Depends on the week' },
      { label: 'Reads and sorts every reply', us: 'Yes, nine reply types', them: true },
      { label: 'Books meetings without back-and-forth', us: 'Slots from real calendars', them: 'Usually by email or a booking link' },
      { label: 'Live phone calls and discovery', us: false, them: true },
      { label: 'Judgement in unusual situations', us: 'Hands off to your team', them: true },
      { label: 'Consistent tone and timing', us: true, them: 'Varies by person' },
      { label: 'Affected by holidays, sickness or turnover', us: 'No', them: 'Yes' },
      { label: 'Every action recorded', us: true, them: 'What they log in the CRM' },
      { label: 'Getting started', us: 'One-time setup, then a first campaign', them: 'Recruiting, onboarding and ramp time' },
      { label: 'What you pay for', us: 'A software subscription', them: 'Salary, benefits, tools and management time' },
    ],
  },
  wins: {
    them: {
      title: 'Where an SDR wins',
      points: [
        { title: 'Live conversations', text: 'A person can call, listen, read tone and qualify in real time. Nova works by email.' },
        { title: 'Relationship-heavy deals', text: 'Complex sales with many stakeholders benefit from someone building trust over months.' },
        { title: 'Judgement calls', text: 'Unusual situations, sensitive accounts and creative approaches still need a human.' },
        { title: 'A career path', text: 'A great SDR learns your market and can become your next account executive.' },
      ],
    },
    us: {
      title: 'Where 247Meetings wins',
      points: [
        { title: 'Never forgets a follow-up', text: 'Every step goes out on time and stops the moment someone replies.' },
        { title: 'Every reply handled', text: 'Interested, “not now”, out-of-office, opt-out: each type gets the right action, straight away.' },
        { title: 'No scheduling ping-pong', text: 'Slots come from real calendar availability and meetings are booked with a Meet link.' },
        { title: 'Consistent and logged', text: 'Same quality every day, with every action in the activity feed and guardrails on your domain.' },
      ],
    },
  },
  together: {
    title: 'Better together',
    text: 'The strongest setup for many teams: Nova handles volume, follow-up, reply sorting and scheduling. Your SDRs take the handoffs, the calls and the conversations that need judgement.',
    link: { label: 'Nova for SDR teams', href: '/solutions/sdr-teams' },
  },
  steps: {
    title: 'How to try it without risk',
    items: [
      { title: 'Connect Workspace', text: 'Authorise once, check your domain.' },
      { title: 'Describe what you sell', text: 'Company profile, products and personas.' },
      { title: 'Run at Level 1', text: 'Approve every email while you compare.' },
      { title: 'Decide with data', text: 'Use meetings booked to plan headcount.' },
    ],
  },
  faqs: [
    { question: 'Will 247Meetings replace my SDRs?', answer: 'It replaces repetitive parts of the role: follow-ups, reply sorting and scheduling. Calls, discovery and judgement stay with people.' },
    { question: 'Is it cheaper than an SDR?', answer: 'It depends on your market and plan. An SDR costs salary, benefits, tools, management time and ramp time; 247Meetings is a subscription. See pricing for current plans.' },
    { question: 'Can Nova make phone calls?', answer: 'No. Nova works by email. When a lead asks for a call, the thread is handed to a person.' },
    { question: 'How quickly will I see meetings?', answer: 'We do not promise a number. Results depend on your offer, your list and your market; the dashboard shows exactly what each campaign books.' },
  ],
  disclaimer: 'This comparison describes typical SDR roles; responsibilities and costs vary by company and market. Information as of November 2026.',
  related: [
    { label: 'Nova for founders', title: 'Outbound without an SDR hire', href: '/solutions/founders' },
    { label: 'Nova for SDR teams', title: 'Stop doing follow-up by hand', href: '/solutions/sdr-teams' },
    { label: 'Outbound meeting booking', title: 'How a campaign runs, day by day', href: '/use-cases/outbound-meeting-booking' },
  ],
  cta: { title: 'Try Nova before you hire', description: 'See what it would do for your team in a 30-minute demo.' },
}
