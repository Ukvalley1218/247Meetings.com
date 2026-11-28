import { Building2, LayoutDashboard, Target, Users } from 'lucide-react'

/** P043 · /solutions/agencies · template T4 · angle: multi-client workspaces (company switcher exists in app) */
export default {
  slug: 'agencies',
  meta: {
    title: 'Outbound for agencies: one login, every client | 247Meetings',
    description:
      'Run outbound for every client from one login. Separate workspaces per client, each with its own mailboxes, personas, campaigns and results.',
  },
  hero: {
    eyebrow: 'For agencies',
    description:
      'Run outbound for every client from one login. Switch between client workspaces in a click, each with its own mailboxes, personas, campaigns and results, while Nova does the daily work across all of them.',
    pains: ['A different tool setup per client', 'Follow-ups slipping as clients grow', 'Reporting stitched together by hand'],
    visual: 'campaign',
  },
  beforeAfter: {
    title: 'More clients, same team',
    description: 'Agency margins depend on how much one person can run. Nova takes the repetitive work in every account.',
    before: {
      title: 'Agency outbound today',
      points: [
        'Separate logins and tools for each client',
        'Account managers chasing replies across inboxes',
        'Client domains at risk from one bad list',
        'Monthly reports built by hand',
      ],
    },
    after: {
      title: 'Agency outbound with 247Meetings',
      points: [
        'One login, a workspace per client',
        'Replies handled and meetings booked in every account',
        'Guardrails on every client’s domain',
        'Dashboards per client, ready when you need them',
      ],
    },
  },
  workflows: {
    title: 'Four workflows agencies hand to Nova',
    description: 'What triggers each one, what Nova does, and what stays with your team.',
    items: [
      {
        icon: Building2,
        title: 'Onboard a new client',
        text: 'Each client gets their own workspace, mailboxes and settings.',
        steps: [
          { who: 'trigger', text: 'You sign a new client' },
          { who: 'nova', text: 'Checks their domain and ramps their mailboxes' },
          { who: 'you', text: 'Add their profile, products and personas' },
        ],
      },
      {
        icon: Target,
        title: 'Write in each client’s voice',
        text: 'Personas and products are set per workspace, so emails never mix.',
        steps: [
          { who: 'trigger', text: 'A campaign launches for a client' },
          { who: 'nova', text: 'Drafts from that client’s profile and personas' },
          { who: 'you', text: 'Approve first emails while the client builds trust' },
        ],
      },
      {
        icon: Users,
        title: 'Book onto the client’s calendars',
        text: 'Meetings land with the client’s own reps, not yours.',
        steps: [
          { who: 'trigger', text: 'A lead says yes' },
          { who: 'nova', text: 'Books on the client’s routed calendar with a Meet link' },
          { who: 'you', text: 'Nothing, unless the client wants a handoff' },
        ],
      },
      {
        icon: LayoutDashboard,
        title: 'Report without spreadsheets',
        text: 'Each workspace has its own dashboard and activity feed.',
        steps: [
          { who: 'trigger', text: 'Monthly client review' },
          { who: 'nova', text: 'Has sends, replies and meetings logged per campaign' },
          { who: 'you', text: 'Walk the client through the dashboard' },
        ],
      },
    ],
  },
  recommended: ['campaign-builder', 'deliverability-guardrails', 'team-roles'],
  quote: {
    text: 'We used to need a coordinator per three clients just to keep follow-ups moving. Now one account manager runs eight, and each client sees their own dashboard.',
    name: 'Tom Becker',
    role: 'Managing Director, Kestrel Growth',
    placeholder: true,
  },
  faqs: [
    {
      question: 'Are client workspaces separate?',
      answer: 'Yes. Each client has its own workspace with its own mailboxes, personas, campaigns and results. You switch between them from one login.',
    },
    {
      question: 'Can clients log in to see their results?',
      answer: 'You can invite people into a client’s workspace and choose their role, so they see what you want them to see.',
    },
    {
      question: 'Does one client’s problem affect the others?',
      answer: 'Each client sends from their own domain and mailboxes, with guardrails on each, so a problem in one workspace stays there.',
    },
    {
      question: 'Do you have a partner program?',
      answer: 'Yes, we are building one for agencies. See the partners page for details.',
    },
  ],
  cta: { title: 'Run more clients with the same team', description: 'See the workspace switcher and client dashboards in a demo.' },
}
