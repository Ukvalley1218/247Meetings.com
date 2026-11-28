import { Activity } from 'lucide-react'

/** P029 · /features/tracking · keyword: email tracking custom domain */
export default {
  slug: 'tracking',
  icon: Activity,
  meta: {
    title: 'Email tracking on your own custom domain | 247Meetings',
    description:
      'Track opens, clicks and unsubscribes through a tracking domain you own, with open and click tracking you can switch off per campaign.',
  },
  hero: {
    description:
      'See opens, clicks and unsubscribes without sharing a tracking domain with strangers. Tracking runs on a subdomain you own, and you choose what to track per campaign.',
    visual: 'tracking',
  },
  problem: {
    title: 'Shared tracking domains share their reputation',
    description: 'Many tools send every customer’s tracking links through the same domain. If someone else abuses it, your emails pay.',
    before: {
      title: 'Typical tracking',
      points: [
        'Links rewritten to a shared domain',
        'Tracking always on, whether you want it or not',
        'Open rates treated as the goal',
        'Unsubscribes counted in a separate tool',
      ],
    },
    after: {
      title: 'Tracking with 247Meetings',
      points: [
        'Links and pixels on your own subdomain',
        'Open and click tracking switchable per campaign',
        'Replies and meetings treated as the goal',
        'Unsubscribes counted alongside opens and clicks',
      ],
    },
  },
  benefitsTitle: 'Measure what matters, on your terms',
  benefits: [
    {
      eyebrow: 'Your domain',
      title: 'A tracking subdomain you own',
      text: 'Point a CNAME such as track.yourcompany.com at 247Meetings. Nova checks the record for you along with your SPF, DKIM and DMARC.',
      bullets: ['Custom tracking CNAME', 'Checked with your DNS records', 'No shared tracking domain'],
      link: { label: 'More about deliverability guardrails', href: '/features/deliverability-guardrails' },
      visual: 'domainHealth',
    },
    {
      eyebrow: 'Signals',
      title: 'Opens, clicks and unsubscribes',
      text: 'An open pixel and link redirect record engagement per campaign. Use them as hints, and judge campaigns by replies and meetings.',
      bullets: ['Open pixel', 'Click redirect', 'Unsubscribe tracking'],
      link: { label: 'More about analytics', href: '/features/analytics' },
      visual: 'dashboard',
    },
    {
      eyebrow: 'Privacy',
      title: 'Switch tracking off',
      text: 'Some teams prefer not to track opens at all. Turn open and click tracking on or off for each campaign. Unsubscribe links stay on regardless.',
      bullets: ['Per-campaign toggles', 'Fewer tracking elements when off', 'Unsubscribe always on'],
      link: { label: 'More about compliance and suppression', href: '/features/compliance-suppression' },
      visual: 'suppression',
    },
  ],
  steps: {
    title: 'Setting up tracking',
    items: [
      { title: 'Add a CNAME', text: 'Create track.yourcompany.com in your DNS.' },
      { title: 'Verify', text: 'Nova checks the record.' },
      { title: 'Choose', text: 'Turn open and click tracking on or off per campaign.' },
      { title: 'Measure', text: 'See results on the dashboard.' },
    ],
  },
  faqs: [
    {
      question: 'Are open rates reliable?',
      answer: 'Not fully. Some inboxes load images automatically and some block them. Treat opens as a rough signal and focus on replies and meetings.',
    },
    {
      question: 'Do I need a custom tracking domain?',
      answer: 'It is strongly recommended if you track opens or clicks, so your emails never share a tracking domain with anyone else.',
    },
    {
      question: 'Can I send without any tracking?',
      answer: 'Yes. Turn off open and click tracking for a campaign. The unsubscribe link remains.',
    },
    {
      question: 'Does tracking affect deliverability?',
      answer: 'Rewritten links and pixels can, especially on shared domains. Using your own domain, or turning tracking off, reduces that risk.',
    },
  ],
  related: ['analytics', 'deliverability-guardrails', 'compliance-suppression'],
  cta: { title: 'Track on your own terms', description: 'Set up your tracking domain with us in the demo.' },
}
