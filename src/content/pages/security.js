import { Activity, Ban, Building2, KeyRound, Lock, Users } from 'lucide-react'
import googleWorkspace from '@/content/integrations/google-workspace'

/**
 * P008 · /security · template T14 · keyword: email platform security
 * Only controls listed in WEBSITE_SPEC.md §2. Do not add certifications or
 * encryption claims until security/engineering confirm them.
 */
export const securityPage = {
  meta: {
    title: 'Security for sending on your domain | 247Meetings',
    description:
      'How 247Meetings protects your data and your domain: narrow Google Workspace scopes, roles, two-factor authentication, an audit trail and safety brakes.',
  },
  hero: {
    eyebrow: 'Security',
    title: 'Security built for sending on your domain',
    description:
      'An AI that sends from your domain has to earn trust. 247Meetings asks for only four Google scopes, puts every action in an audit trail, protects logins with two-factor authentication and stops sending automatically when something looks wrong.',
  },
  controls: {
    eyebrow: 'At a glance',
    title: 'The controls in place today',
    items: [
      { icon: Building2, title: 'Four narrow Google scopes', text: 'Send email, read replies, manage calendar events and read your user directory. Nothing else.' },
      { icon: Users, title: 'Roles and permissions', text: 'A permission matrix decides who launches campaigns, approves drafts or changes safety settings.' },
      { icon: Lock, title: 'Two-factor authentication', text: 'Authenticator-app (TOTP) codes with backup codes for every login.' },
      { icon: KeyRound, title: 'Organisation-scoped tokens', text: 'API access uses tokens scoped to your organisation, so data never crosses workspaces.' },
      { icon: Activity, title: 'Audit trail', text: 'Every email, classification, handoff and booking is recorded in the agent activity feed.' },
      { icon: Ban, title: 'Opt-outs respected', text: 'Opt-outs, unsubscribes and bounces are suppressed across every campaign.' },
    ],
  },
  scopes: {
    eyebrow: 'Google access',
    title: 'Exactly what we can access, and why',
    description: 'Granted by your Workspace admin through domain-wide delegation, and revocable at any time.',
    items: googleWorkspace.permissions.items,
  },
  domain: {
    eyebrow: 'Domain safety',
    title: 'Protecting your sending reputation',
    text: 'Security is also about your domain. Mailboxes ramp up gradually, DNS records are checked, and an auto-brake stops all sending if bounce or complaint rates cross your limits.',
    bullets: ['Ramp-up schedules per mailbox', 'SPF, DKIM, DMARC and blacklist checks', 'Org-wide auto-brake and incidents'],
    link: { label: 'About deliverability guardrails', href: '/features/deliverability-guardrails' },
    visual: 'domainHealth',
  },
  ai: {
    eyebrow: 'Responsible AI',
    title: 'Guardrails on the AI itself',
    points: [
      'Autonomy levels decide how much Nova does without a person approving it.',
      'Legal threats, call requests and pricing outside your playbook are handed to a person.',
      'Admin-only controls for raising autonomy and releasing the auto-brake.',
      'Every action Nova takes is logged with its reason.',
    ],
  },
  faqs: [
    { question: 'Can 247Meetings read my whole mailbox?', answer: 'Access is granted through the gmail.modify scope. Nova works with the threads its campaigns start and the replies to them. The scope does not allow permanent deletion.' },
    { question: 'How do we remove access?', answer: 'A Google Workspace admin can remove 247Meetings from domain-wide delegation in Google Admin, which stops all access immediately.' },
    { question: 'Do you have security certifications such as SOC 2?', answer: 'Contact us for our current security documentation and questionnaire answers.' },
    { question: 'Where can I find subprocessors and data location?', answer: 'In our trust center, along with links to our privacy policy and data processing agreement.' },
    { question: 'How do I report a vulnerability?', answer: 'Contact us through the contact page and choose “Security & compliance”. We will respond and keep you updated.' },
  ],
  related: [
    { label: 'Trust center', title: 'Subprocessors, data location and legal documents', href: '/trust' },
    { label: 'Google Workspace', title: 'The four scopes, explained in detail', href: '/integrations/google-workspace' },
    { label: 'Team & roles', title: 'Roles, permissions and two-factor authentication', href: '/features/team-roles' },
  ],
  cta: { title: 'Bring us your security questions', description: 'We will walk your IT team through access, roles and safety in a demo.' },
  labels: {
    home: 'Home',
    security: 'Security',
    talkToUs: 'Talk to us',
    trustCenter: 'Trust center',
    faqTitle: 'Security questions',
    learnMore: 'Learn more',
    relatedTitle: 'Related pages',
  },
}
