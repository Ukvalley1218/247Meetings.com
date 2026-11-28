import { BookOpen, Building, Building2, CalendarCheck, Code2, Reply, Send, ShieldCheck, SlidersHorizontal, Target, Users, Wrench } from 'lucide-react'
/**
 * Site map for navigation (WEBSITE_SPEC.md §7). `title` is the page H1 from
 * the spec; pages without a built component render it on a "Coming soon" page.
 */

export const corePages = [
  { label: 'Product overview', href: '/product', title: 'One AI agent for every step of outbound' },
  { label: 'How it works', href: '/how-it-works', title: 'How 247Meetings works, step by step' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Book a demo', href: '/demo' },
]

export const features = [
  { group: 'Send', label: 'Autopilot', href: '/features/autopilot', title: 'Autopilot: outreach that runs itself' },
  { group: 'Send', label: 'Campaign builder', href: '/features/campaign-builder', title: 'Launch a campaign in four steps' },
  { group: 'Send', label: 'AI email drafting', href: '/features/ai-email-drafting', title: 'Emails written from your company, product and persona' },
  { group: 'Send', label: 'Follow-up sequences', href: '/features/follow-up-sequences', title: 'Follow-ups that stop the moment someone replies' },
  { group: 'Send', label: 'Lead import', href: '/features/lead-import', title: 'Import, map and verify leads in minutes' },
  { group: 'Send', label: 'ICP & personas', href: '/features/icp-personas', title: 'Define who you sell to once' },
  { group: 'Reply', label: 'Reply handling', href: '/features/reply-handling', title: 'Every reply read, classified and answered' },
  { group: 'Reply', label: 'Approvals', href: '/features/approvals', title: 'Approve, edit or reject in one click' },
  { group: 'Reply', label: 'Human handoff', href: '/features/human-handoff', title: 'Hand off to a human at the right moment' },
  { group: 'Book', label: 'Auto-booking', href: '/features/auto-booking', title: 'From "interested" to a calendar invite, automatically' },
  { group: 'Book', label: 'Calendar routing', href: '/features/calendar-routing', title: 'Route meetings to the right rep' },
  { group: 'Protect', label: 'Deliverability guardrails', href: '/features/deliverability-guardrails', title: 'Protect your domain automatically' },
  { group: 'Protect', label: 'Mailbox warm-up', href: '/features/mailbox-warmup', title: 'Ramp-up schedules that build sender reputation' },
  { group: 'Protect', label: 'Incidents & auto-brake', href: '/features/incidents-auto-brake', title: 'Incidents opened before you notice' },
  { group: 'Protect', label: 'Compliance & suppression', href: '/features/compliance-suppression', title: 'Opt-outs and suppression handled for you' },
  { group: 'Protect', label: 'Tracking', href: '/features/tracking', title: 'Opens, clicks and unsubscribes on your own domain' },
  { group: 'Control', label: 'Autonomy levels', href: '/features/autonomy-levels', title: 'You choose how much Nova does alone' },
  { group: 'Control', label: 'Analytics', href: '/features/analytics', title: 'Know what the agent did and what it earned' },
  { group: 'Control', label: 'Team & roles', href: '/features/team-roles', title: 'Teams, roles and permissions' },
  { group: 'Control', label: 'MCP AI connect', href: '/features/mcp-ai-connect', title: 'Connect your AI assistant to your outbound (MCP)', badge: 'Early access' },
]

export const roles = [
  { label: 'Founders', href: '/solutions/founders', title: 'Outbound for founders, without an SDR hire' },
  { label: 'SDR teams', href: '/solutions/sdr-teams', title: 'Stop doing follow-up by hand' },
  { label: 'Sales leaders', href: '/solutions/sales-leaders', title: 'Predictable pipeline, with you in control' },
  { label: 'RevOps', href: '/solutions/revops', title: 'Deliverability, data hygiene and CRM in one place' },
  { label: 'Agencies', href: '/solutions/agencies', title: 'Run outbound for every client from one login' },
  { label: 'Recruiters', href: '/solutions/recruiters', title: 'Candidate and client outreach on autopilot' },
  { label: 'Marketing teams', href: '/solutions/marketing-teams', title: 'Event and webinar follow-up that books meetings' },
  { label: 'Enterprise', href: '/solutions/enterprise', title: 'Roles, 2FA and security for large teams' },
]

export const industries = [
  { label: 'SaaS', href: '/industries/saas' },
  { label: 'IT services', href: '/industries/it-services' },
  { label: 'Fintech', href: '/industries/fintech' },
  { label: 'Healthcare', href: '/industries/healthcare' },
  { label: 'Real estate', href: '/industries/real-estate' },
  { label: 'Manufacturing', href: '/industries/manufacturing' },
  { label: 'Consulting', href: '/industries/consulting' },
  { label: 'E-commerce', href: '/industries/ecommerce' },
  { label: 'Education', href: '/industries/education' },
  { label: 'Logistics', href: '/industries/logistics' },
].map((item) => ({ ...item, title: `Outbound meetings for ${item.label}` }))

export const useCases = [
  { label: 'Outbound meeting booking', href: '/use-cases/outbound-meeting-booking' },
  { label: 'Lead reactivation', href: '/use-cases/lead-reactivation' },
  { label: 'Event follow-up', href: '/use-cases/event-follow-up' },
  { label: 'No-show recovery', href: '/use-cases/no-show-recovery' },
  { label: 'Webinar follow-up', href: '/use-cases/webinar-follow-up' },
  { label: 'Partnership outreach', href: '/use-cases/partnership-outreach' },
]

export const integrationPages = [
  { label: 'All integrations', href: '/integrations', title: 'Integrations' },
  { label: 'Gmail', href: '/integrations/gmail', title: 'Gmail integration' },
  { label: 'Google Calendar', href: '/integrations/google-calendar', title: 'Google Calendar integration' },
  { label: 'Google Workspace', href: '/integrations/google-workspace', title: 'Google Workspace integration' },
  { label: 'HubSpot', href: '/integrations/hubspot', title: 'HubSpot integration' },
  { label: 'Salesforce', href: '/integrations/salesforce', title: 'Salesforce integration' },
  { label: 'Pipedrive', href: '/integrations/pipedrive', title: 'Pipedrive integration' },
  { label: 'Apollo & data providers', href: '/integrations/apollo', title: 'Apollo and lead-data providers' },
]

export const resources = [
  { label: 'Blog', href: '/blog' },
  { label: 'Guides', href: '/guides' },
  { label: 'Cold email playbook', href: '/guides/cold-email-playbook', title: 'The cold email playbook' },
  { label: 'Cold email templates', href: '/templates/cold-email-templates', title: 'Cold email template library' },
  { label: 'Subject line library', href: '/templates/subject-lines' },
  { label: 'ROI calculator', href: '/tools/roi-calculator', title: 'Outbound ROI calculator' },
  { label: 'Deliverability checker', href: '/tools/deliverability-checker', title: 'Free SPF, DKIM and DMARC checker' },
  { label: 'Glossary', href: '/glossary', title: 'Cold email & sales glossary' },
  { label: 'Customers', href: '/customers', title: 'Customer stories' },
  { label: 'Compare', href: '/compare', title: 'How 247Meetings compares' },
  { label: 'FAQ', href: '/faq', title: 'Frequently asked questions' },
]

export const developers = [
  { label: 'Docs', href: '/docs', title: 'Documentation' },
  { label: 'Getting started', href: '/docs/getting-started' },
  { label: 'API reference', href: '/docs/api' },
  { label: 'MCP server', href: '/docs/mcp', badge: 'Early access' },
  { label: 'MCP recipes', href: '/docs/mcp-recipes', badge: 'Early access' },
  { label: 'Authentication', href: '/docs/authentication' },
  { label: 'Status', href: '/status', title: 'System status' },
]

export const company = [
  { label: 'About', href: '/about', title: 'Why we built 247Meetings' },
  { label: 'Careers', href: '/careers' },
  { label: 'Partners', href: '/partners', title: 'Partner and affiliate program' },
  { label: 'Security', href: '/security', title: 'Security built for sending on your domain' },
  { label: 'Trust center', href: '/trust' },
  { label: 'Changelog', href: '/changelog', title: "What's new" },
  { label: 'Contact', href: '/contact' },
]

export const legal = [
  { label: 'Privacy', href: '/privacy', title: 'Privacy policy' },
  { label: 'Terms', href: '/terms', title: 'Terms of service' },
  { label: 'DPA', href: '/dpa', title: 'Data processing agreement' },
  { label: 'Cookies', href: '/cookies', title: 'Cookie policy' },
  { label: 'Acceptable use', href: '/acceptable-use', title: 'Acceptable use policy' },
]

const byGroup = (group) => features.filter((f) => f.group === group)

/** Header navigation. Items with `menu` open a mega-menu. */
export const mainNav = [
  {
    label: 'Product',
    menu: {
      columns: [
        { title: 'Send', icon: Send, description: 'First emails and follow-ups', links: byGroup('Send') },
        { title: 'Reply', icon: Reply, description: 'Every reply read and answered', links: byGroup('Reply') },
        { title: 'Book', icon: CalendarCheck, description: 'Meetings on the right calendar', links: byGroup('Book') },
        { title: 'Protect', icon: ShieldCheck, description: 'Your domain, kept healthy', links: byGroup('Protect') },
        { title: 'Control', icon: SlidersHorizontal, description: 'Autonomy, analytics and roles', links: byGroup('Control') },
      ],
      layout: 'split',
      footer: corePages.slice(0, 2),
    },
  },
  {
    label: 'Solutions',
    menu: {
      columns: [
        { title: 'By role', icon: Users, description: 'For founders, SDR teams and leaders', links: roles },
        { title: 'By industry', icon: Building2, description: 'Built for how your market buys', links: industries, span: 2 },
        { title: 'Use cases', icon: Target, description: 'The jobs teams hire Nova for', links: useCases },
      ],
      layout: 'split',
    },
  },
  { label: 'Integrations', href: '/integrations' },
  {
    label: 'Resources',
    menu: {
      columns: [
        { title: 'Learn', icon: BookOpen, description: 'Guides, articles and templates', links: resources.slice(0, 5) },
        { title: 'Tools', icon: Wrench, description: 'Free calculators and checkers', links: [...resources.slice(5, 7), resources[7]] },
        { title: 'Company', icon: Building, description: 'Customers, compare and FAQ', links: [resources[8], resources[9], company[5], resources[10]] },
        { title: 'Developers', icon: Code2, description: 'Docs, API and MCP', links: developers.slice(0, 4) },
      ],
      layout: 'split',
    },
  },
  { label: 'Pricing', href: '/pricing' },
]

export const footerColumns = [
  {
    title: 'Product',
    links: [
      ...corePages.slice(0, 2),
      features[0],
      features[6],
      features[9],
      features[16],
      features[11],
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  { title: 'Solutions', links: [...roles.slice(0, 5), roles[7], integrationPages[0]] },
  { title: 'Resources', links: [resources[0], resources[1], resources[3], resources[5], resources[6], resources[7], resources[9], resources[10]] },
  { title: 'Developers', links: developers },
  { title: 'Company', links: [company[0], resources[8], ...company.slice(1)] },
]

/** Flat list of every nav/footer link, used to generate placeholder routes. */
export const allNavLinks = [
  ...corePages,
  ...features,
  ...roles,
  ...industries,
  ...useCases,
  ...integrationPages,
  ...resources,
  ...developers,
  ...company,
  ...legal,
]
