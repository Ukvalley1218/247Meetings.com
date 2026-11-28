import { Ban, Database, ShieldCheck, Upload } from 'lucide-react'

/** P042 · /solutions/revops · template T4 · angle: deliverability + data hygiene + CRM */
export default {
  slug: 'revops',
  meta: {
    title: 'Outbound for RevOps: deliverability and data | 247Meetings',
    description:
      'Domain protection, verified lead imports, suppression lists and an audit trail of every AI action. CRM connections today, push sync coming soon.',
  },
  hero: {
    eyebrow: 'For RevOps',
    description:
      'You own the domain reputation, the data and the systems. 247Meetings gives you guardrails on every mailbox, clean imports, one suppression list and a record of everything the AI does.',
    pains: ['A bounce spike nobody caught', 'Dirty lists from five sources', 'Tools nobody can audit'],
    visual: 'domainHealth',
  },
  beforeAfter: {
    title: 'Outbound you can actually govern',
    description: 'When sales tools multiply, RevOps inherits the risk. Here the controls are built in.',
    before: {
      title: 'Outbound ops today',
      points: [
        'Deliverability problems found after the damage',
        'Lead lists imported without verification',
        'Opt-outs tracked in three places',
        'No log of what the tools sent or why',
      ],
    },
    after: {
      title: 'Outbound ops with 247Meetings',
      points: [
        'Auto-brake and mailbox auto-pause on your limits',
        'Imports verified before anyone is emailed',
        'One suppression list, including whole domains',
        'Every agent action in an activity feed',
      ],
    },
  },
  workflows: {
    title: 'Four workflows RevOps hands to Nova',
    description: 'What triggers each one, what Nova does, and what stays with you.',
    items: [
      {
        icon: ShieldCheck,
        title: 'Protect the sending domain',
        text: 'Limits are enforced automatically, not by a weekly report.',
        steps: [
          { who: 'trigger', text: 'Bounce or complaint rate crosses your limit' },
          { who: 'nova', text: 'Pauses sending and opens an incident' },
          { who: 'you', text: 'Fix the cause and release the brake' },
        ],
      },
      {
        icon: Upload,
        title: 'Clean data on the way in',
        text: 'Every list passes the same checks, whatever its source.',
        steps: [
          { who: 'trigger', text: 'A rep uploads a CSV' },
          { who: 'nova', text: 'Maps columns, verifies and removes suppressed contacts' },
          { who: 'you', text: 'Check the funnel numbers' },
        ],
      },
      {
        icon: Ban,
        title: 'One source of truth for opt-outs',
        text: 'Opt-outs in replies, unsubscribe clicks and bounces all land in one list.',
        steps: [
          { who: 'trigger', text: 'Someone says stop, in any form' },
          { who: 'nova', text: 'Suppresses the address across every campaign' },
          { who: 'you', text: 'Add domain blocks for customers or competitors' },
        ],
      },
      {
        icon: Database,
        title: 'Get ready for CRM sync',
        text: 'Connect your CRM today so it is ready when push sync ships.',
        steps: [
          { who: 'trigger', text: 'You connect HubSpot, Salesforce or Pipedrive' },
          { who: 'nova', text: 'Keeps the connection ready for sync' },
          { who: 'you', text: 'Use the activity feed until sync is live' },
        ],
      },
    ],
  },
  recommended: ['deliverability-guardrails', 'compliance-suppression', 'lead-import'],
  quote: {
    text: 'The auto-brake and the activity feed are why IT signed off. I can see every action, and sending stops before a bad list becomes a reputation problem.',
    name: 'Priya Raman',
    role: 'RevOps Lead, Brightway Logistics',
    placeholder: true,
  },
  faqs: [
    {
      question: 'Which DNS records do you check?',
      answer: 'SPF, DKIM and DMARC for each sending domain, the CNAME for your custom tracking domain, plus blacklist checks.',
    },
    {
      question: 'Who can change limits and release the brake?',
      answer: 'Only roles you allow, typically admins. Changes are tied to the person who made them.',
    },
    {
      question: 'Is the suppression list shared across teams?',
      answer: 'Yes. One list per organisation, applied to every campaign and import.',
    },
    {
      question: 'When will CRM push sync be available?',
      answer: 'It is in development. You can connect HubSpot, Salesforce or Pipedrive today, and we will tell you when sync is switched on.',
    },
  ],
  cta: { title: 'Outbound your ops team can sign off on', description: 'Walk through guardrails, imports and the audit trail in a demo.' },
}
