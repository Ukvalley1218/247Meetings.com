import { ShieldCheck } from 'lucide-react'

/** P018 · /features/deliverability-guardrails · keyword: email deliverability protection */
export default {
  slug: 'deliverability-guardrails',
  icon: ShieldCheck,
  meta: {
    title: 'Email deliverability protection, built in | 247Meetings',
    description:
      'An org-wide auto-brake on bounce and complaint rates, mailbox auto-pause, DNS and blacklist checks, and suppression lists protect your domain.',
  },
  hero: {
    description:
      'Nova sends from your real domain, so it is built to protect it. Guardrails watch every mailbox and stop sending automatically before a bad day becomes a bad reputation.',
    visual: 'domainHealth',
  },
  problem: {
    title: 'One bad week can undo a year of reputation',
    description: 'Most teams find out about a deliverability problem when replies stop coming. By then the damage is done.',
    before: {
      title: 'Deliverability today',
      points: [
        'Bounce spikes noticed days later',
        'A broken DNS record goes unseen',
        'New mailboxes blast at full volume',
        'Nobody owns the problem when it happens',
      ],
    },
    after: {
      title: 'With built-in guardrails',
      points: [
        'Sending pauses when rates cross your limits',
        'SPF, DKIM, DMARC and tracking records checked',
        'New mailboxes ramp up gradually',
        'Every problem opens an incident',
      ],
    },
  },
  benefitsTitle: 'Protection that runs on its own',
  benefits: [
    {
      eyebrow: 'Ramp-up',
      title: 'New mailboxes start slow',
      text: 'Each mailbox follows a ramp-up curve with a daily cap that grows over weeks. Mailboxes that misbehave are paused on their own.',
      bullets: ['Ramp-up curves per mailbox', 'Daily caps', 'Mailbox auto-pause'],
      link: { label: 'More about mailbox warm-up', href: '/features/mailbox-warmup' },
      visual: 'rampUp',
    },
    {
      eyebrow: 'Auto-brake',
      title: 'An emergency brake for your whole org',
      text: 'Set limits for bounce and complaint rates. Cross them and sending stops across the organisation, an incident opens, and your team is told.',
      bullets: ['Bounce rate limit', 'Complaint rate limit', 'Incident opened automatically'],
      link: { label: 'More about incidents and auto-brake', href: '/features/incidents-auto-brake' },
      visual: 'incidents',
    },
    {
      eyebrow: 'Hygiene',
      title: 'Never email the wrong person twice',
      text: 'Opt-outs, unsubscribes and hard bounces go on a suppression list that every campaign respects. Block whole domains with *@domain.',
      bullets: ['Email and domain suppression', 'Opt-out replies detected', 'Applied to every campaign'],
      link: { label: 'More about compliance and suppression', href: '/features/compliance-suppression' },
      visual: 'suppression',
    },
  ],
  steps: {
    title: 'How your domain is protected',
    items: [
      { title: 'Check', text: 'DNS records and blacklists are checked.' },
      { title: 'Ramp', text: 'New mailboxes grow volume gradually.' },
      { title: 'Watch', text: 'Bounce and complaint rates are tracked.' },
      { title: 'Brake', text: 'Sending pauses if limits are crossed.' },
      { title: 'Recover', text: 'An incident guides the fix, then sending resumes.' },
    ],
  },
  faqs: [
    {
      question: 'Do you guarantee inbox placement?',
      answer: 'No one can honestly guarantee that. What we do is keep volumes sensible, check your setup and stop sending fast when something looks wrong.',
    },
    {
      question: 'Which DNS records are checked?',
      answer: 'SPF, DKIM and DMARC for your sending domain, plus the CNAME for your custom tracking domain.',
    },
    {
      question: 'What happens when the auto-brake engages?',
      answer: 'Sending pauses across your organisation and an incident opens with a timeline. Once the cause is fixed, an admin releases the brake.',
    },
    {
      question: 'Can I set my own limits?',
      answer: 'Yes. The bounce and complaint thresholds are settings you control.',
    },
  ],
  related: ['mailbox-warmup', 'incidents-auto-brake', 'compliance-suppression'],
  cta: { title: 'Protect your domain from day one', description: 'We will check your DNS setup live during the demo.' },
}
