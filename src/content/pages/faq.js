import { homeFaqs, pricingFaqs } from '@/content/faqs'

/**
 * P010 · /faq · template T14 · FAQPage JSON-LD (WEBSITE_SPEC.md §10: ≥40 Q&A, grouped)
 * Billing answers are SAMPLE until billing is built and pricing is decided (§2, §17).
 */
export const faqPage = {
  meta: {
    title: 'Frequently asked questions | 247Meetings',
    description:
      'Answers about Nova, deliverability, security, billing and MCP: how 247Meetings sends, replies, books meetings and protects your domain.',
  },
  hero: {
    title: 'Frequently asked questions',
    description: 'Everything people ask before and after they start with 247Meetings. Search, or browse by topic.',
  },
  groups: [
    {
      id: 'product',
      label: 'Product',
      items: [
        ...homeFaqs.slice(0, 3),
        { question: 'What is an autonomy level?', answer: 'A setting that decides how much Nova does without your approval: Level 1 reviews every email, Level 2 first emails only, Level 3 approved templates only, and Level 4 is full autopilot.' },
        { question: 'Which reply types does Nova recognise?', answer: 'Nine: interested, objection, not now, out of office, opt-out, legal threat, call me, forwarded and bounce. Each has its own action.' },
        { question: 'How does Nova book meetings?', answer: 'It reads free time from the routed rep’s Google Calendar, proposes slots in its reply, and books the one the lead picks with a Google Meet link and reminders.' },
        { question: 'Can I import my own leads?', answer: 'Yes. Upload a CSV, confirm the suggested column mapping, and verification removes invalid and suppressed addresses.' },
        { question: 'Does it work with my CRM?', answer: 'You can connect HubSpot, Salesforce or Pipedrive today. Pushing meetings and activity into the CRM is coming soon.' },
        { question: 'Can several people use one account?', answer: 'Yes. Invite teammates and give each a role that decides what they can do.' },
        { question: 'Does it work for agencies with several clients?', answer: 'Yes. Each client can have its own workspace, and you switch between them from one login.' },
      ],
    },
    {
      id: 'deliverability',
      label: 'Deliverability',
      items: [
        homeFaqs[3],
        { question: 'Do you guarantee inbox placement?', answer: 'No. Nobody can honestly guarantee that. We keep volumes sensible, check your setup and stop sending quickly when something looks wrong.' },
        { question: 'When are emails sent?', answer: 'On weekdays between 9:00 and 17:00 in each lead’s own time zone, with natural spacing between sends.' },
        { question: 'What is the auto-brake?', answer: 'An organisation-wide stop that pauses sending if bounce or complaint rates cross the limits you set, and opens an incident.' },
        { question: 'Do you run a warm-up network?', answer: 'No. New mailboxes follow a ramp-up schedule that grows real sending volume gradually.' },
        { question: 'Which DNS records do you check?', answer: 'SPF, DKIM and DMARC for each sending domain, plus your custom tracking domain’s CNAME and blacklist checks.' },
        { question: 'Can I use my own tracking domain?', answer: 'Yes, and we recommend it. Point a CNAME such as track.yourcompany.com at 247Meetings, or turn open and click tracking off.' },
        { question: 'How are opt-outs handled?', answer: 'Opt-out replies, unsubscribe clicks and hard bounces are added to your suppression list, which every campaign respects.' },
        { question: 'Can I block a whole company from being emailed?', answer: 'Yes. Add *@domain to your suppression list to block every address at that domain.' },
      ],
    },
    {
      id: 'security',
      label: 'Security',
      items: [
        { question: 'What access does 247Meetings need to Google Workspace?', answer: 'Four scopes: send email, read and organise email, manage calendar events, and read your user directory. Your admin grants them through domain-wide delegation.' },
        { question: 'Can we remove access?', answer: 'Yes. A Workspace admin can remove 247Meetings from domain-wide delegation in Google Admin at any time.' },
        { question: 'Do you support two-factor authentication?', answer: 'Yes. Authenticator-app (TOTP) codes with backup codes.' },
        { question: 'Do you support single sign-on?', answer: 'SSO is not part of the product today. Tell us if it is a requirement.' },
        { question: 'Is there an audit trail?', answer: 'Yes. Every agent action is recorded in the activity feed, and approvals and changes are tied to the person who made them.' },
        { question: 'Who can change safety settings?', answer: 'Only roles you allow. Raising the autonomy level or releasing the auto-brake is typically limited to admins.' },
        { question: 'Where can I find subprocessors?', answer: 'In the trust center, alongside our privacy policy and data processing agreement.' },
        { question: 'How do I report a security issue?', answer: 'Use the contact page and choose “Security & compliance”.' },
      ],
    },
    {
      id: 'billing',
      label: 'Billing',
      placeholder: true,
      items: [
        ...pricingFaqs.slice(0, 3),
        { question: 'Is there an annual discount?', answer: 'Sample answer: annual billing saves about 20%. Final terms are being decided.' },
        { question: 'What payment methods do you accept?', answer: 'Sample answer: major credit cards, with invoicing for annual and enterprise plans.' },
        { question: 'Can I cancel at any time?', answer: 'Sample answer: monthly plans can be cancelled before the next billing date.' },
        pricingFaqs[3],
      ],
    },
    {
      id: 'mcp',
      label: 'MCP & AI',
      items: [
        { question: 'What is MCP?', answer: 'The Model Context Protocol, an open standard that lets AI assistants use tools and data from other software.' },
        { question: 'Is the 247Meetings MCP server available?', answer: 'Not yet. It is in early access. Join the waitlist on the MCP page.' },
        { question: 'What will an AI assistant be able to do through MCP?', answer: 'The plan includes listing campaigns and replies, approving drafts, launching campaigns and booking meetings, gated by your autonomy level.' },
        { question: 'Will MCP actions be logged?', answer: 'Yes. They are planned to appear in the same activity feed as everything else.' },
        { question: 'Does Nova write emails with AI?', answer: 'Yes. Nova uses a leading large language model, guided by your company profile, products, personas and spam checks.' },
        { question: 'Can the AI say something we do not want?', answer: 'Personas set tone and topics to avoid, and at Levels 1 and 2 you approve emails before they send.' },
        { question: 'Is there a REST API?', answer: 'Yes. The same API the product runs on, with organisation-scoped tokens. See the API docs.' },
      ],
    },
  ],
  cta: { title: 'Still have a question?', description: 'Ask us directly in a 30-minute demo.' },
  labels: {
    home: 'Home',
    faq: 'FAQ',
    searchLabel: 'Search questions',
    searchPlaceholder: 'Search questions, e.g. “opt-out” or “2FA”',
    clearSearch: 'Clear search',
    topicsLabel: 'FAQ topics',
    allTopics: 'All topics',
    questionOne: 'question',
    questionMany: 'questions',
    noMatch: 'No questions match “{query}”.',
    tryAnother: 'Try another word, or',
    askDirectly: 'ask us directly',
    sampleAnswers: 'Sample answers',
  },
}

export const allFaqs = faqPage.groups.flatMap((group) => group.items)
