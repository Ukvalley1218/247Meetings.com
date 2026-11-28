import { FileText, Handshake, ShieldCheck } from 'lucide-react'

/**
 * P095 · /trust · template T14 · trust center
 * PLACEHOLDERS: AI provider, hosting, data location, retention and analytics
 * vendors are not decided in WEBSITE_SPEC.md. Confirm with counsel before launch.
 * Note: subprocessor lists normally must name the AI provider; decide with counsel.
 */
export const trustPage = {
  meta: {
    title: 'Trust center: subprocessors and data | 247Meetings',
    description:
      'The 247Meetings trust center: security posture, subprocessors, data location, legal documents and how to report a security concern.',
  },
  hero: {
    eyebrow: 'Trust center',
    title: 'Trust center',
    description:
      'Everything your security, legal and procurement teams need in one place: how we protect data, who processes it, where it lives and the documents that govern it.',
  },
  pillars: [
    { icon: ShieldCheck, title: 'Security', text: 'Scopes, roles, 2FA, audit trail and domain safety.', href: '/security', link: 'Read the security overview' },
    { icon: FileText, title: 'Legal documents', text: 'Privacy policy, terms, DPA, cookies and acceptable use.', href: '#documents', link: 'See the documents' },
    { icon: Handshake, title: 'Responsible AI', text: 'Autonomy levels, human handoff and a full action log.', href: '/features/autonomy-levels', link: 'About autonomy levels' },
  ],
  subprocessors: {
    title: 'Subprocessors',
    description: 'Third parties that process customer data on our behalf.',
    columns: ['Subprocessor', 'Purpose', 'Data involved', 'Location'],
    rows: [
      ['Google LLC', 'Gmail and Google Calendar APIs through your Workspace', 'Emails, replies, calendar events, directory users', 'Per your Google Workspace settings'],
      [{ text: 'AI model provider (to confirm)', tone: 'warn' }, 'Drafting emails and classifying replies', 'Email content, persona and lead details', { text: 'To confirm', tone: 'warn' }],
      [{ text: 'Hosting provider (to confirm)', tone: 'warn' }, 'Application hosting and database', 'All customer data', { text: 'To confirm', tone: 'warn' }],
      [{ text: 'Email provider (to confirm)', tone: 'warn' }, 'Product and newsletter emails', 'Name and email address', { text: 'To confirm', tone: 'warn' }],
      [{ text: 'Analytics (after consent)', tone: 'warn' }, 'Website analytics, only after cookie consent', 'Usage data', { text: 'To confirm', tone: 'warn' }],
    ],
    note: 'This list is a placeholder until finalised with counsel. We will notify customers of changes as described in the DPA.',
  },
  data: [
    { term: 'Data location', value: 'To confirm with engineering', placeholder: true },
    { term: 'Data retention', value: 'To confirm; described in the privacy policy and DPA', placeholder: true },
    { term: 'Access to customer data', value: 'Scoped to your organisation; Google access granted and revocable by your admin' },
    { term: 'Deletion requests', value: 'Contact us; handled as described in the DPA', placeholder: true },
  ],
  documents: [
    { label: 'Privacy policy', href: '/privacy' },
    { label: 'Terms of service', href: '/terms' },
    { label: 'Data processing agreement (DPA)', href: '/dpa' },
    { label: 'Cookie policy', href: '/cookies' },
    { label: 'Acceptable use policy', href: '/acceptable-use' },
  ],
  faqs: [
    { question: 'Can you sign our DPA or questionnaire?', answer: 'Contact us with your documents and we will review them with our legal team.' },
    { question: 'Do you use customer data to train AI models?', answer: 'To be confirmed with our AI provider’s terms before launch. Ask us for the current position.' },
    { question: 'How will we hear about subprocessor changes?', answer: 'As described in the data processing agreement.' },
  ],
  cta: { title: 'Need something for your review?', description: 'Talk to our team about documentation, questionnaires and your requirements.' },
  labels: {
    home: 'Home',
    trustCenter: 'Trust center',
    subprocessors: 'Subprocessors',
    yourData: 'Your data',
    dataTitle: 'Where it lives and who can see it',
    documents: 'Documents',
    legalTitle: 'Legal documents',
    faqTitle: 'Trust questions',
    toConfirm: 'To confirm',
  },
}
