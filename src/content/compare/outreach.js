import { CHECKED, NOT_STATED, switchingSteps, trademarkDisclaimer } from './shared'

/** P064 · /compare/outreach · template T7 · LEGAL REVIEW REQUIRED before publishing (§13, §17.4) */
export default {
  slug: 'outreach',
  name: 'Outreach',
  legalReview: true,
  checked: CHECKED,
  card: 'A broad sales execution platform with AI agents for large revenue teams.',
  meta: {
    title: '247Meetings vs Outreach: an honest comparison',
    description:
      'Outreach vs 247Meetings: a broad sales execution platform for large revenue teams, compared with a focused agent that answers replies and books meetings.',
  },
  hero: {
    title: '247Meetings vs Outreach',
    description:
      'Outreach is a broad sales execution platform for revenue teams, with sequences, a dialer, deal tools and a growing set of AI agents. 247Meetings does one job end to end: run outbound email from first message to booked meeting, with approval levels and domain safety built in.',
  },
  summary: {
    them: {
      label: 'Choose Outreach if',
      points: [
        'You need one platform for sequences, calls, deals and forecasting',
        'You run a large revenue team with complex admin needs',
        'You want an MCP server available today',
      ],
    },
    us: {
      label: 'Choose 247Meetings if',
      points: [
        'You want outbound email run end to end by one agent',
        'You want replies answered and meetings booked automatically',
        'You prefer pricing not tied to every seat',
      ],
    },
    verdict: 'Outreach is the wider platform; 247Meetings is the focused agent for getting meetings booked.',
  },
  table: {
    title: 'Side by side',
    columns: ['247Meetings', 'Outreach'],
    rows: [
      { label: 'Scope', us: 'Outbound email to booked meeting', them: 'Sequences, calls, deals and AI agents across the revenue cycle [1]' },
      { label: 'Multi-step sequences', us: true, them: true },
      { label: 'Out-of-office handling', us: 'Paused, resumed after return date', them: 'Detected; sequences paused until return [2]' },
      { label: 'AI prospecting and personalisation', us: 'Drafts from your profile, products and personas', them: 'Revenue Agent sources, enriches and sequences prospects [3]' },
      { label: 'AI answers replies and books meetings', us: 'Yes, at your chosen autonomy level', them: NOT_STATED },
      { label: 'Built-in dialer', us: false, them: 'Yes, billed separately [4]' },
      { label: 'MCP server', us: 'Early access (waitlist)', them: 'Available [2]' },
      { label: 'Pricing model', us: 'Based on sending mailboxes (plans to be confirmed)', them: 'Per-seat plus AI usage credits [4]' },
      { label: 'Org-wide auto-brake on bounce and complaint rates', us: true, them: NOT_STATED },
    ],
  },
  wins: {
    them: {
      title: 'Where Outreach wins',
      points: [
        { title: 'Breadth', text: 'One platform for sequences, calling, deal management and forecasting.' },
        { title: 'Enterprise depth', text: 'Mature admin and controls for large revenue organisations.' },
        { title: 'AI agents and MCP today', text: 'Several AI agents and an MCP server are already available.' },
      ],
    },
    us: {
      title: 'Where 247Meetings wins',
      points: [
        { title: 'One job, done end to end', text: 'From first email to a booked meeting with a Meet link, without stitching tools together.' },
        { title: 'Replies handled for you', text: 'Nine reply types, each with an action, and sensitive replies handed to a person.' },
        { title: 'Simpler to start', text: 'Connect Google Workspace, describe what you sell and launch a campaign.' },
        { title: 'Domain safety built in', text: 'Ramp-up caps, DNS checks and an org-wide auto-brake.' },
      ],
    },
  },
  steps: switchingSteps('Outreach'),
  faqs: [
    { question: 'Is 247Meetings a replacement for Outreach?', answer: 'For outbound email and meeting booking, it can be. Outreach covers more of the sales cycle, such as calling and forecasting, which 247Meetings does not.' },
    { question: 'Can we run both?', answer: 'Yes. Some teams keep Outreach for account executives and use 247Meetings for top-of-funnel outbound.' },
    { question: 'How is 247Meetings priced?', answer: 'Plans are based on sending mailboxes. See the pricing page for current details.' },
  ],
  disclaimer: trademarkDisclaimer('Outreach'),
  sources: [
    { label: 'Outreach: sales engagement platform', url: 'https://www.outreach.io/platform/sales-engagement' },
    { label: 'Outreach release notes, May 2026', url: 'https://support.outreach.io/support/solutions/articles/159000431194-outreach-product-release-notes-may-2026' },
    { label: 'Outreach support: Revenue Agent configuration overview', url: 'https://support.outreach.io/support/solutions/articles/159000425327-revenue-agent-configuration-overview' },
    { label: 'Outreach pricing and plans', url: 'https://www.outreach.io/pricing' },
  ],
  related: [
    { label: 'Autopilot', title: 'Outreach that runs itself', href: '/features/autopilot' },
    { label: 'Pricing', title: 'Plans that scale with meetings, not seats', href: '/pricing' },
    { label: 'vs Apollo sequences', title: 'Another all-in-one platform, compared', href: '/compare/apollo-sequences' },
  ],
  cta: { title: 'See a focused alternative', description: 'Watch Nova run outbound end to end in 30 minutes.' },
}
