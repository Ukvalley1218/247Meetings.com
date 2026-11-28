import { Upload } from 'lucide-react'

/** P020 · /features/lead-import · keyword: cold email lead import */
export default {
  slug: 'lead-import',
  icon: Upload,
  meta: {
    title: 'Import, map and verify cold email leads | 247Meetings',
    description:
      'A three-step CSV import: upload, map columns with confidence scores, then verify. Only clean, unsuppressed leads reach your campaigns.',
  },
  hero: {
    description:
      'Upload a CSV, check the column mapping Nova suggests, and watch the verification funnel remove bad and suppressed addresses before a single email is sent.',
    visual: 'import',
  },
  problem: {
    title: 'Bad lists burn good domains',
    description: 'Every invalid address that bounces counts against your sending reputation. Cleaning a list should happen before the first send, not after.',
    before: {
      title: 'Importing leads by hand',
      points: [
        'Columns mapped wrong, so names land in the wrong field',
        'Typos and dead addresses go straight to sending',
        'People who opted out get emailed again',
        'Nobody knows how many rows were usable',
      ],
    },
    after: {
      title: 'Importing with 247Meetings',
      points: [
        'Suggested mapping with a confidence score per column',
        'Invalid and undeliverable addresses filtered out',
        'Suppressed emails and domains removed automatically',
        'A funnel shows exactly what made it through',
      ],
    },
  },
  benefitsTitle: 'Clean leads in three steps',
  benefits: [
    {
      eyebrow: 'Map',
      title: 'Column mapping you can trust',
      text: 'Nova suggests how each column in your file maps to lead fields, with a confidence score. Low-confidence matches are flagged for you to check.',
      bullets: ['Suggested mapping per column', 'Confidence scores', 'Low-confidence matches flagged'],
      visual: 'persona',
    },
    {
      eyebrow: 'Verify',
      title: 'A funnel, not a black box',
      text: 'After mapping, leads pass through verification: valid format, deliverability and your suppression list. You see how many rows survived each stage.',
      bullets: ['Format and deliverability checks', 'Suppression list applied', 'Counts at every stage'],
      link: { label: 'More about compliance and suppression', href: '/features/compliance-suppression' },
      visual: 'suppression',
    },
    {
      eyebrow: 'Use',
      title: 'Lists ready for campaigns',
      text: 'Imported leads are saved as lead lists you can target from the campaign builder. Lead-data providers such as Apollo and ZoomInfo are in the catalog, with direct fetch coming soon.',
      bullets: ['Reusable lead lists', 'Target lists by persona', 'Provider fetch coming soon'],
      link: { label: 'More about the campaign builder', href: '/features/campaign-builder' },
      visual: 'campaign',
    },
  ],
  steps: {
    title: 'The import wizard',
    items: [
      { title: 'Upload', text: 'Drop in a CSV export from any tool.' },
      { title: 'Map', text: 'Confirm the suggested column mapping.' },
      { title: 'Verify', text: 'Bad and suppressed addresses are removed.' },
      { title: 'Save', text: 'Use the list in any campaign.' },
    ],
  },
  faqs: [
    {
      question: 'What file formats can I import?',
      answer: 'CSV files. Most CRMs and lead-data tools can export to CSV.',
    },
    {
      question: 'What happens to leads that fail verification?',
      answer: 'They are kept out of your campaigns. The funnel shows how many were removed at each stage.',
    },
    {
      question: 'Can I pull leads straight from Apollo or ZoomInfo?',
      answer: 'Providers including Apollo, ZoomInfo, Lusha, Hunter, Clearbit, Cognism and Seamless are in the catalog. Direct fetch is coming soon; for now, export a CSV and import it.',
    },
    {
      question: 'Will someone who opted out be imported again?',
      answer: 'No. Imports check your suppression list, including whole blocked domains, and skip those contacts.',
    },
  ],
  related: ['compliance-suppression', 'icp-personas', 'campaign-builder'],
  cta: { title: 'Bring your list to the demo', description: 'We will import it with you and show what survives verification.' },
}
