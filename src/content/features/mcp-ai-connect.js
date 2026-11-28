import { Plug } from 'lucide-react'

/**
 * P027 · /features/mcp-ai-connect · keyword: MCP sales automation
 * EARLY ACCESS (WEBSITE_SPEC.md §1.1, §8): the MCP server is not built yet.
 * Everything here is described as planned. Update wording when it ships.
 */
export default {
  slug: 'mcp-ai-connect',
  icon: Plug,
  meta: {
    title: 'MCP for sales automation (early access) | 247Meetings',
    description:
      'A planned MCP server will let AI assistants run your outbound: create campaigns, review replies, approve drafts and book meetings. Join the waitlist.',
  },
  hero: {
    description:
      'We are building an MCP server so the AI assistant you already use can run your outbound: “create a campaign for fintech CFOs, show me yesterday’s replies, approve the drafts.” It is in early access, and you can join the waitlist today.',
    visual: 'mcp',
    secondary: { label: 'Join the waitlist', href: '#waitlist' },
  },
  problem: {
    title: 'Your AI assistant cannot reach your outbound yet',
    description: 'You ask an assistant to plan a campaign, then copy its answer into another tool by hand.',
    before: {
      title: 'Today',
      points: [
        'The assistant writes, you copy and paste',
        'Checking replies means switching apps',
        'Approvals happen in a separate screen',
        'No shared context between tools',
      ],
    },
    after: {
      title: 'With MCP (planned)',
      points: [
        'Ask your assistant to create and launch campaigns',
        'Ask which replies need a person',
        'Approve drafts in the same conversation',
        'Every action logged and bound by your autonomy level',
      ],
    },
  },
  benefitsTitle: 'What the MCP server is designed to do',
  benefits: [
    {
      eyebrow: 'Safety',
      title: 'Your autonomy level still applies',
      text: 'Read tools, such as listing campaigns or replies, are safe by default. Write tools, such as launching a campaign or approving drafts, are gated by your autonomy level and ask for confirmation.',
      bullets: ['Read tools on by default', 'Write tools need confirmation', 'Admin-only tools for brake and autonomy'],
      link: { label: 'More about autonomy levels', href: '/features/autonomy-levels' },
      visual: 'autonomy',
    },
    {
      eyebrow: 'Audit',
      title: 'Every assistant action is logged',
      text: 'Actions taken through MCP will appear in the same agent activity feed as everything else, so you can always see what your assistant did.',
      bullets: ['Same activity feed', 'Organisation-scoped access tokens', 'Least-privilege by design'],
      link: { label: 'More about analytics', href: '/features/analytics' },
      visual: 'activity',
    },
    {
      eyebrow: 'Access',
      title: 'Scoped to your organisation',
      text: 'The server is planned to wrap the existing 247Meetings API with organisation-scoped tokens, so an assistant only ever sees your workspace and only does what its token allows.',
      bullets: ['Wraps the existing REST API', 'Org-scoped tokens', 'Works with any MCP client'],
      link: { label: 'More about team roles', href: '/features/team-roles' },
      visual: 'team',
    },
  ],
  table: {
    eyebrow: 'Planned tools',
    title: 'The proposed MCP tool list',
    description: 'This list is a proposal and may change before release.',
    columns: ['Tools', 'What they do', 'Type'],
    rows: [
      ['list_campaigns, get_campaign_stats', 'See campaigns and their results', { text: 'Read', tone: 'ok' }],
      ['create_campaign, launch_campaign, pause_campaign, resume_campaign', 'Build and control campaigns', { text: 'Write', tone: 'warn' }],
      ['import_leads, list_leads', 'Add and browse leads', { text: 'Read / write', tone: 'warn' }],
      ['list_pending_approvals, approve_draft, edit_draft, reject_draft', 'Work the approval queue', { text: 'Write', tone: 'warn' }],
      ['list_replies, reclassify_reply, list_handoffs, take_handoff', 'Review replies and handoffs', { text: 'Read / write', tone: 'warn' }],
      ['find_free_slots, book_meeting, list_bookings, update_booking_status', 'Manage meetings', { text: 'Write', tone: 'warn' }],
      ['get_dashboard, get_deliverability, list_incidents', 'Check performance and health', { text: 'Read', tone: 'ok' }],
      ['set_autonomy_level, engage_or_release_brake', 'Change safety settings', { text: 'Admin', tone: 'danger' }],
    ],
  },
  steps: {
    title: 'How it is planned to work',
    items: [
      { title: 'Connect', text: 'Add the 247Meetings MCP server to your AI client.' },
      { title: 'Authorise', text: 'Use an organisation-scoped token.' },
      { title: 'Ask', text: 'Talk to your assistant in plain language.' },
      { title: 'Confirm', text: 'Write actions ask before they run.' },
    ],
  },
  waitlist: {
    title: 'Get early access to MCP',
    description: 'Tell us which AI assistant you use. We will invite waitlist members as the MCP server opens up.',
  },
  faqs: [
    {
      question: 'Is the MCP server available now?',
      answer: 'Not yet. It is in early access planning. Join the waitlist and we will email you when it opens.',
    },
    {
      question: 'Which AI assistants will work with it?',
      answer: 'Any client that supports the Model Context Protocol, including Claude, ChatGPT-style clients and custom agents.',
    },
    {
      question: 'Could an assistant send emails without my approval?',
      answer: 'Only within the autonomy level you set. Write actions are planned to ask for confirmation, and safety settings are admin-only.',
    },
    {
      question: 'What kind of prompts will it handle?',
      answer: 'For example: “Show replies from the last 24h that need a human”, “Launch the fintech-CFO campaign at autonomy level 2”, or “Why is my brake engaged?”',
    },
  ],
  related: ['autopilot', 'autonomy-levels', 'analytics'],
  cta: {
    title: 'Want MCP sooner? Tell us how you would use it.',
    description: 'Book a demo to see what works today and share your MCP use case with the team.',
  },
}
