import { CHECKED, NOT_STATED, switchingSteps, trademarkDisclaimer } from './shared'

/** P067 · /compare/lemlist · template T7 · LEGAL REVIEW REQUIRED before publishing (§13, §17.4) */
export default {
  slug: 'lemlist',
  name: 'lemlist',
  legalReview: true,
  checked: CHECKED,
  card: 'Multichannel sequences across email, LinkedIn, calls and more.',
  meta: {
    title: '247Meetings vs lemlist: an honest comparison',
    description:
      'lemlist vs 247Meetings: multichannel sequences across email, LinkedIn and calls, compared with email replies answered and meetings booked automatically.',
  },
  hero: {
    title: '247Meetings vs lemlist',
    description:
      'lemlist is a multichannel outreach platform: email, LinkedIn, calls, WhatsApp and SMS in one sequence, with a lead database and its own scheduler. 247Meetings focuses on email and goes deeper after the reply, answering it and booking the meeting on your reps’ Google Calendars.',
  },
  summary: {
    them: {
      label: 'Choose lemlist if',
      points: [
        'You want LinkedIn, calls and email in the same sequence',
        'You want a built-in lead database',
        'You need an MCP server today',
      ],
    },
    us: {
      label: 'Choose 247Meetings if',
      points: [
        'Email is your main channel and replies are the bottleneck',
        'You want meetings booked in the reply, routed across reps',
        'You want approval levels and automatic domain brakes',
      ],
    },
    verdict: 'lemlist goes wide across channels; 247Meetings goes deep on email replies and booking.',
  },
  table: {
    title: 'Side by side',
    columns: ['247Meetings', 'lemlist'],
    rows: [
      { label: 'Channels', us: 'Email', them: 'Email, LinkedIn, calls, WhatsApp, SMS [1]' },
      { label: 'Built-in lead database', us: 'Import CSV; provider fetch coming', them: 'Yes [1]' },
      { label: 'Mailbox warmup', us: 'Ramp-up schedules on real sending', them: 'lemwarm included [1]' },
      { label: 'Reply classification', us: 'Nine types, each with an action', them: 'Interested, objection, out of office, unsubscribe [2]' },
      { label: 'AI answers replies and books', us: 'Yes, at your chosen autonomy level', them: 'Interested replies routed to a rep [2]' },
      { label: 'Meeting scheduling', us: 'Slots proposed in the reply from Google Calendar', them: 'lemcal scheduling tool [2]' },
      { label: 'Routing meetings across reps', us: 'Round robin, weighted, sequential, soonest, by owner', them: NOT_STATED },
      { label: 'MCP server for AI assistants', us: 'Early access (waitlist)', them: 'Available [3]' },
      { label: 'Org-wide auto-brake on bounce and complaint rates', us: true, them: NOT_STATED },
    ],
  },
  wins: {
    them: {
      title: 'Where lemlist wins',
      points: [
        { title: 'Multichannel', text: 'LinkedIn steps, calls and messaging alongside email in one sequence. 247Meetings is email only.' },
        { title: 'Lead data built in', text: 'Find leads inside the product instead of importing them.' },
        { title: 'MCP today', text: 'lemlist’s MCP server is available now; ours is in early access.' },
      ],
    },
    us: {
      title: 'Where 247Meetings wins',
      points: [
        { title: 'Replies answered, not just routed', text: 'Nova answers interested leads with real calendar slots and books the meeting.' },
        { title: 'Routing across your team', text: 'Meetings land with the right rep, with weekly caps.' },
        { title: 'Four autonomy levels', text: 'From reviewing every email to full autopilot, with handoffs at every level.' },
        { title: 'Domain brakes', text: 'Sending stops across the org if bounce or complaint rates cross your limits.' },
      ],
    },
  },
  steps: switchingSteps('lemlist'),
  faqs: [
    { question: 'Does 247Meetings do LinkedIn outreach?', answer: 'No. 247Meetings is email-only. If LinkedIn steps are central to your process, lemlist covers them.' },
    { question: 'Can I keep lemlist for LinkedIn and use 247Meetings for email?', answer: 'Yes. Some teams run LinkedIn in one tool and email replies and booking in 247Meetings.' },
    { question: 'Is 247Meetings’ MCP server available?', answer: 'Not yet. It is in early access; join the waitlist on the MCP page.' },
  ],
  disclaimer: trademarkDisclaimer('lemlist'),
  sources: [
    { label: 'lemlist pricing and plans', url: 'https://www.lemlist.com/pricing' },
    { label: 'lemlist blog: AI agent workflow patterns for outbound', url: 'https://www.lemlist.com/blog/ai-agent-workflow' },
    { label: 'lemlist: official information page', url: 'https://www.lemlist.com/ai-info' },
  ],
  related: [
    { label: 'Auto-booking', title: 'From “interested” to a calendar invite', href: '/features/auto-booking' },
    { label: 'Calendar routing', title: 'Route meetings to the right rep', href: '/features/calendar-routing' },
    { label: 'MCP AI connect', title: 'Connect your AI assistant (early access)', href: '/features/mcp-ai-connect' },
  ],
  cta: { title: 'See email replies turned into meetings', description: 'Watch Nova handle a reply and book it in a demo.' },
}
