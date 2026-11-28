import { Building2, Plug, Share2 } from 'lucide-react'

/**
 * P094 · /partners · template T14 · partner/affiliate program
 * SAMPLE: commission, discounts and program terms are placeholders until decided.
 */
export const partnersPage = {
  meta: {
    title: 'Partner program for agencies and resellers | 247Meetings',
    description:
      'Partner with 247Meetings: agencies running outbound for clients, referral partners and technology partners. Apply to the partner program.',
  },
  hero: {
    eyebrow: 'Partners',
    title: 'Grow with 247Meetings',
    description:
      'Agencies, consultants and technology companies help their clients book more meetings with Nova. Join the partner program and grow alongside us.',
  },
  types: {
    eyebrow: 'Partner types',
    title: 'Three ways to partner',
    items: [
      {
        icon: Building2,
        title: 'Agency partners',
        text: 'Run outbound for your clients from one login, with a workspace per client.',
        perks: ['Multi-client workspaces', 'Partner onboarding', 'Sample: partner pricing'],
      },
      {
        icon: Share2,
        title: 'Referral partners',
        text: 'Introduce companies that would benefit from Nova and earn for every customer you refer.',
        perks: ['Simple referral process', 'Sample: referral commission', 'Co-branded materials'],
      },
      {
        icon: Plug,
        title: 'Technology partners',
        text: 'Build integrations with the 247Meetings API, and MCP once it opens.',
        perks: ['API access', 'Integration listing', 'Joint announcements'],
      },
    ],
  },
  steps: {
    title: 'How it works',
    items: [
      { title: 'Apply', text: 'Tell us about your business and clients.' },
      { title: 'Intro call', text: 'We agree on fit and the right program.' },
      { title: 'Onboard', text: 'Training, materials and your partner setup.' },
      { title: 'Grow', text: 'Launch for clients and track results.' },
    ],
  },
  faqs: [
    { question: 'What are the commission and discount terms?', answer: 'Sample answer: terms depend on the partner type and are shared after the intro call.' },
    { question: 'Can agencies manage several clients?', answer: 'Yes. Each client can have its own workspace, and you switch between them from one login.' },
    { question: 'Do partners get a demo account?', answer: 'Sample answer: yes, approved partners get a workspace to learn and demo the product.' },
    { question: 'Can we build an integration?', answer: 'Yes. Start with the REST API docs and tell us what you want to build.' },
  ],
  cta: { title: 'Want to see Nova first?', description: 'Book a demo before you apply.' },
  labels: {
    home: 'Home',
    partners: 'Partners',
    applyNow: 'Apply now',
    novaForAgencies: 'Nova for agencies',
    process: 'Process',
    apply: 'Apply',
    applyTitle: 'Apply to the partner program',
    applyDescription: 'Tell us about your business. We reply to every application.',
    faqTitle: 'Partner questions',
  },
}
