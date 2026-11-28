import { Code2, Plug } from 'lucide-react'

/** P031 · /integrations · hub (template T14) */
export const integrationsHubPage = {
  meta: {
    title: 'Integrations: Gmail, Google Calendar, CRMs | 247Meetings',
    description:
      'Connect 247Meetings to Google Workspace, Gmail, Google Calendar, HubSpot, Salesforce, Pipedrive and lead-data providers. Filter and search every integration.',
  },
  hero: {
    title: 'Integrations',
    description:
      'Google Workspace runs the sending and the booking. CRMs and lead-data providers plug in around it. Filter by category or search for your tool.',
  },
  legend: [
    { status: 'available', text: 'Works today.' },
    { status: 'connect', text: 'Connect your account today; data sync is being built.' },
    { status: 'soon', text: 'Listed in the catalog; import CSV exports today.' },
  ],
  builders: [
    {
      icon: Code2,
      title: 'REST API',
      text: 'The same API the product runs on, with organisation-scoped tokens.',
      href: '/docs/api',
      link: 'Read the API docs',
    },
    {
      icon: Plug,
      title: 'MCP server',
      text: 'Connect AI assistants to your outbound. In early access.',
      href: '/features/mcp-ai-connect',
      link: 'Join the waitlist',
      badge: 'Early access',
    },
  ],
  faqs: [
    {
      question: 'Do I need Google Workspace?',
      answer: 'Yes, today. Sending, reply reading and booking all run through Google Workspace. Support for Gmail accounts outside Workspace is in progress.',
    },
    {
      question: 'What does “Connect · sync coming” mean?',
      answer: 'You can link your CRM account now, but data does not flow into it yet. Push sync is being built.',
    },
    {
      question: 'Can I use a tool that is not listed?',
      answer: 'For leads, yes: any CSV export works with the import wizard. For other tools, tell us what you use and we will consider it.',
    },
    {
      question: 'Is there an API?',
      answer: 'Yes. A REST API with organisation-scoped tokens. An MCP server for AI assistants is in early access.',
    },
  ],
  cta: {
    title: 'Not sure what fits your stack?',
    description: 'Show us your tools in a demo and we will map out the setup.',
  },
  labels: {
    home: 'Home',
    integrations: 'Integrations',
    connectionEyebrow: 'Connection map',
    connectionTitle: 'Everything Nova connects to',
    connectionDescription: 'Solid lines are live today. Dashed lines connect now, with sync on the way. Dotted lines are coming.',
    developersEyebrow: 'For developers',
    buildTitle: 'Build your own connection',
    filterLabel: 'Filter by category',
    searchLabel: 'Search integrations',
    searchPlaceholder: 'Search integrations',
    clearSearch: 'Clear search',
    integrationOne: 'integration',
    integrationMany: 'integrations',
    noMatch: 'No integration matches “{query}”.',
    csvLead: 'Any lead source that exports CSV works with the',
    importWizard: 'import wizard',
    csvOther: 'For anything else,',
    tellUs: 'tell us what you use',
    dataProviderText: 'Import {name} exports today. Direct fetch is coming soon.',
    faqTitle: 'Integration questions',
  },
}
