import { Search } from 'lucide-react'

/**
 * P038 · /integrations/apollo · template T3
 * Status per WEBSITE_SPEC.md §2: providers are in the catalog; the fetch worker is not running yet.
 */
export const dataProviders = ['Apollo', 'ZoomInfo', 'Lusha', 'Hunter', 'Clearbit', 'Cognism', 'Seamless']

export default {
  slug: 'apollo',
  icon: Search,
  status: 'soon',
  meta: {
    title: 'Apollo, ZoomInfo and lead-data integrations | 247Meetings',
    description:
      'Apollo, ZoomInfo, Lusha, Hunter, Clearbit, Cognism and Seamless are in the 247Meetings catalog. Import their exports today; direct fetch is coming.',
  },
  hero: {
    description:
      'Bring leads from the data providers you already pay for. Apollo, ZoomInfo, Lusha, Hunter, Clearbit, Cognism and Seamless are in the catalog. Import their CSV exports today; fetching leads directly is coming soon.',
    flows: dataProviders.slice(0, 4).concat('+3 more'),
  },
  notice: {
    title: 'Available today: CSV import. Coming soon: direct fetch.',
    text: 'Providers are listed in the catalog, but leads are not fetched from them automatically yet. Export a CSV from your provider and the import wizard maps, verifies and cleans it.',
  },
  rowsTitle: 'From provider export to clean leads',
  rows: [
    {
      eyebrow: 'Today',
      title: 'Import any provider’s export',
      text: 'Export a CSV from your provider and upload it. Nova suggests the column mapping with confidence scores, so provider-specific column names are matched for you.',
      bullets: ['Works with any CSV export', 'Suggested column mapping', 'Low-confidence matches flagged'],
      link: { label: 'About lead import', href: '/features/lead-import' },
      visual: 'import',
    },
    {
      eyebrow: 'Every import',
      title: 'Verified before anyone is emailed',
      text: 'Provider data goes stale. The verification funnel removes invalid and undeliverable addresses and anyone on your suppression list, before a campaign can use them.',
      bullets: ['Format and deliverability checks', 'Suppression list applied', 'Counts at every stage'],
      link: { label: 'About compliance and suppression', href: '/features/compliance-suppression' },
      visual: 'suppression',
    },
  ],
  syncs: {
    title: 'Providers in the catalog',
    description: 'Direct fetch is planned for each provider. Use CSV import in the meantime.',
    columns: ['Provider', 'Today', 'Direct fetch'],
    rows: dataProviders.map((name) => [
      name,
      { text: 'CSV import', tone: 'ok' },
      { text: 'Coming soon', tone: 'warn' },
    ]),
  },
  setup: {
    title: 'Import provider leads in three steps',
    steps: [
      { title: 'Export', text: 'Export your list from the provider as a CSV.' },
      { title: 'Import', text: 'Upload it and confirm the suggested mapping.' },
      { title: 'Verify', text: 'Bad and suppressed addresses are removed.' },
    ],
  },
  permissions: {
    title: 'What we need from your provider',
    description: 'For CSV import, nothing: you upload the file yourself.',
    items: [
      {
        scope: 'Provider API key (planned)',
        name: 'For direct fetch, once released',
        why: 'To fetch only the leads you ask for, using your own provider account and credits.',
      },
    ],
  },
  faqs: [
    {
      question: 'Can 247Meetings pull leads from Apollo automatically?',
      answer: 'Not yet. Apollo and the other providers are in the catalog and direct fetch is coming soon. Today, export a CSV and import it.',
    },
    {
      question: 'Do I need my own provider subscription?',
      answer: 'Yes. You import data from your own provider account, and direct fetch will use your account and credits too.',
    },
    {
      question: 'Is provider data verified again?',
      answer: 'Yes. Every import goes through verification and your suppression list, whatever the source.',
    },
    {
      question: 'My provider is not listed. Can I still use it?',
      answer: 'Yes. Any tool that exports CSV works with the import wizard.',
    },
  ],
  related: ['hubspot', 'gmail', 'salesforce'],
  cta: { title: 'Bring your provider list to the demo', description: 'We will import it with you and show what survives verification.' },
}
