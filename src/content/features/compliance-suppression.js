import { Ban } from 'lucide-react'

/** P026 · /features/compliance-suppression · keyword: cold email compliance */
export default {
  slug: 'compliance-suppression',
  icon: Ban,
  meta: {
    title: 'Cold email compliance and suppression lists | 247Meetings',
    description:
      'Opt-outs, unsubscribes and bounces suppressed automatically, domain blocks with *@domain, List-Unsubscribe headers and a footer address.',
  },
  hero: {
    description:
      'When someone says stop, they never hear from you again. Opt-outs, unsubscribes and bounces are suppressed automatically, and every email carries the unsubscribe details inbox providers expect.',
    visual: 'suppression',
  },
  problem: {
    title: 'Ignoring an opt-out costs more than a lead',
    description: 'Emailing someone who asked you to stop damages trust, invites complaints and can break the law.',
    before: {
      title: 'Opt-outs by hand',
      points: [
        '“Remove me” replies buried in an inbox',
        'Suppression lists differ between tools',
        'Competitors and customers emailed by mistake',
        'Unsubscribe links missing from some emails',
      ],
    },
    after: {
      title: 'With 247Meetings',
      points: [
        'Opt-out replies detected and suppressed',
        'One suppression list for every campaign',
        'Whole domains blocked with *@domain',
        'Unsubscribe link and header on every email',
      ],
    },
  },
  benefitsTitle: 'Compliance handled for you',
  benefits: [
    {
      eyebrow: 'Detect',
      title: 'Opt-outs in plain words',
      text: 'People rarely click unsubscribe. They reply “take me off your list”. Nova reads those replies and suppresses the address straight away.',
      bullets: ['Opt-out replies detected', 'Unsubscribe clicks recorded', 'Hard bounces suppressed'],
      link: { label: 'More about reply handling', href: '/features/reply-handling' },
      visual: 'replies',
    },
    {
      eyebrow: 'Block',
      title: 'Suppress people or whole companies',
      text: 'Add single addresses, or block a whole domain such as *@yourcustomer.com. Imports and campaigns skip everything on the list.',
      bullets: ['Email-level suppression', 'Domain-level suppression with *@domain', 'Applied to imports and campaigns'],
      link: { label: 'More about lead import', href: '/features/lead-import' },
      visual: 'import',
    },
    {
      eyebrow: 'Every email',
      title: 'Unsubscribe details built in',
      text: 'Each email includes an unsubscribe link, a List-Unsubscribe header for one-click unsubscribe in the inbox, and your company’s postal address in the footer.',
      bullets: ['Unsubscribe link', 'List-Unsubscribe header', 'Footer postal address'],
      link: { label: 'More about tracking', href: '/features/tracking' },
      visual: 'tracking',
    },
  ],
  steps: {
    title: 'What happens when someone opts out',
    items: [
      { title: 'They say stop', text: 'By reply, unsubscribe link or inbox button.' },
      { title: 'Detected', text: 'Nova recognises the request.' },
      { title: 'Suppressed', text: 'The address joins your suppression list.' },
      { title: 'Respected', text: 'No campaign emails them again.' },
    ],
  },
  faqs: [
    {
      question: 'Does 247Meetings make my cold email legally compliant?',
      answer: 'It handles the mechanics: opt-outs, unsubscribe headers and footer details. The laws that apply depend on where you and your leads are, so check with your legal advisor.',
    },
    {
      question: 'Can I import an existing suppression list?',
      answer: 'Yes. Add addresses and domains to your suppression list, and they apply to every campaign.',
    },
    {
      question: 'Can I block a whole company?',
      answer: 'Yes. Use *@domain to suppress every address at a domain, for example your existing customers or competitors.',
    },
    {
      question: 'Is suppression shared across campaigns?',
      answer: 'Yes. There is one suppression list for your organisation, and every campaign respects it.',
    },
  ],
  related: ['reply-handling', 'deliverability-guardrails', 'lead-import'],
  cta: { title: 'Respect every “no”, automatically', description: 'See suppression and unsubscribe handling in the demo.' },
}
