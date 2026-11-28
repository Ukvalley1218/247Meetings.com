import { Target } from 'lucide-react'

/** P021 · /features/icp-personas · keyword: ideal customer profile generator */
export default {
  slug: 'icp-personas',
  icon: Target,
  meta: {
    title: 'Ideal customer profile and persona builder | 247Meetings',
    description:
      'Describe your company, products and personas once. Nova writes every email from them and can suggest new ICPs and personas.',
  },
  hero: {
    description:
      'Tell Nova about your company, what you sell and who buys it. Every email, follow-up and reply is written from that, and Nova can suggest personas you have not thought of.',
    visual: 'persona',
  },
  problem: {
    title: 'Good outbound starts before the first email',
    description: 'When targeting lives in someone’s head, every rep writes for a different buyer.',
    before: {
      title: 'Targeting today',
      points: [
        'The ideal customer is a slide nobody opens',
        'Each rep pitches a different angle',
        'Prompts are rewritten for every campaign',
        'New segments are guessed, not explored',
      ],
    },
    after: {
      title: 'With profiles and personas',
      points: [
        'One company profile shared by every email',
        'Personas set pains, tone and topics to avoid',
        'Campaigns reuse them in one click',
        'AI suggestions for new ICPs and personas',
      ],
    },
  },
  benefitsTitle: 'Define it once, use it everywhere',
  benefits: [
    {
      eyebrow: 'Company and products',
      title: 'What you sell, in your words',
      text: 'Your company profile and product descriptions are the facts Nova works from. Update them and every future email reflects the change.',
      bullets: ['Company profile', 'Multiple products', 'One source for every draft'],
      link: { label: 'More about AI email drafting', href: '/features/ai-email-drafting' },
      visual: 'draft',
    },
    {
      eyebrow: 'Personas',
      title: 'Who you are writing to',
      text: 'Each persona captures a buyer’s role, industry, pains, preferred tone and topics to avoid. Campaigns target personas, so the right message reaches the right person.',
      bullets: ['Pains and priorities', 'Tone and topics to avoid', 'Reusable across campaigns'],
      visual: 'campaign',
    },
    {
      eyebrow: 'Suggestions',
      title: 'AI-suggested ICPs and personas',
      text: 'From your profile and products, Nova can suggest ideal customer profiles and related personas. Accept the ones that fit and build campaigns around them.',
      bullets: ['Suggested ICPs', 'Suggested related personas', 'You decide what to keep'],
      link: { label: 'More about lead import', href: '/features/lead-import' },
      visual: 'import',
    },
  ],
  steps: {
    title: 'Setting up your targeting',
    items: [
      { title: 'Company profile', text: 'Who you are and why customers choose you.' },
      { title: 'Products', text: 'What you sell and the problem each solves.' },
      { title: 'Personas', text: 'Who buys, what they care about, how to talk to them.' },
      { title: 'Campaigns', text: 'Target personas with matching lead lists.' },
    ],
  },
  faqs: [
    {
      question: 'How many personas can I create?',
      answer: 'As many as you need. Most teams start with two or three and add more as campaigns show what works.',
    },
    {
      question: 'Do I need to write prompts?',
      answer: 'No. You fill in plain fields about your company, products and personas. Nova turns them into emails.',
    },
    {
      question: 'Can one campaign target several personas?',
      answer: 'Yes. Each lead is written to using the persona that matches them.',
    },
    {
      question: 'Where do the AI suggestions come from?',
      answer: 'They are generated from your company profile and products. Treat them as a starting point to review.',
    },
  ],
  related: ['ai-email-drafting', 'campaign-builder', 'lead-import'],
  cta: { title: 'Show Nova who you sell to', description: 'We will set up your first personas together in the demo.' },
}
