import { Sparkles } from 'lucide-react'

/** P012 · /features/ai-email-drafting · keyword: ai cold email writer */
export default {
  slug: 'ai-email-drafting',
  icon: Sparkles,
  meta: {
    title: 'AI cold email writer | 247Meetings',
    description:
      'Nova writes every cold email from your company, product, persona, the lead and the thread so far, then checks it for spam triggers before it sends.',
  },
  hero: {
    description:
      'Every email Nova writes starts from what you told it: your company, your product, the persona, the lead, the sequence step and the thread so far. Then it is checked for spam triggers before anything sends.',
    visual: 'draft',
  },
  problem: {
    title: 'Generic AI emails get generic results',
    description: 'A template with a first-name variable is not personal, and neither is an AI that knows nothing about your business.',
    before: {
      title: 'Typical AI writing tools',
      points: [
        'One prompt, the same email for everyone',
        'No idea what was already said in the thread',
        'Hype words and dashes that read like a bot',
        'Edits you make are forgotten next time',
      ],
    },
    after: {
      title: 'Drafting with Nova',
      points: [
        'Written from your profile, product and persona',
        'Aware of the sequence step and earlier emails',
        'Spam-checked, plain wording, no em or en dashes',
        'Your edits and rejection reasons improve later drafts',
      ],
    },
  },
  benefitsTitle: 'Emails that sound like your best rep',
  benefits: [
    {
      eyebrow: 'Context',
      title: 'Six inputs behind every email',
      text: 'Nova combines your company profile, the product you are selling, the persona, details about the lead, the step in the sequence and the thread so far. A follow-up never repeats the first email.',
      bullets: ['Company profile and product', 'Persona pains and tone', 'Lead details, step and thread history'],
      link: { label: 'More about ICP and personas', href: '/features/icp-personas' },
      visual: 'persona',
    },
    {
      eyebrow: 'Quality',
      title: 'Checked before it can send',
      text: 'Each draft runs through a spam lint that flags trigger words and patterns. Replies keep the exact original subject, so they thread as “Re:” in the lead’s inbox.',
      bullets: ['Spam-trigger check on every draft', 'No em or en dashes', 'Exact “Re:” subject threading'],
      link: { label: 'More about deliverability guardrails', href: '/features/deliverability-guardrails' },
      visual: 'sequence',
    },
    {
      eyebrow: 'Learning',
      title: 'Gets better as you review',
      text: 'When you edit a draft or reject it with a reason, Nova takes that feedback into later drafts. Teams usually review closely in week one and much less after.',
      bullets: ['Edit before you approve', 'Reject with a reason', 'Feedback shapes future drafts'],
      link: { label: 'More about approvals', href: '/features/approvals' },
      visual: 'approvals',
    },
  ],
  steps: {
    title: 'How a draft is made',
    items: [
      { title: 'Gather context', text: 'Profile, product, persona, lead, step and thread.' },
      { title: 'Write the draft', text: 'A short, plain email in the persona’s tone.' },
      { title: 'Check it', text: 'Spam lint, formatting rules and threading.' },
      { title: 'Approve or send', text: 'Queued for review or sent, based on your autonomy level.' },
    ],
  },
  faqs: [
    {
      question: 'Can I control the tone of the emails?',
      answer: 'Yes. Tone is set per persona, along with the pains to focus on and topics to avoid. Change the persona and future drafts follow.',
    },
    {
      question: 'Does every lead get a different email?',
      answer: 'Yes. Each draft uses the lead’s details and where they are in the sequence, so no two emails are copies.',
    },
    {
      question: 'Can I see a draft before it is sent?',
      answer: 'At autonomy Levels 1 and 2, drafts wait in the approval queue. You can edit, approve or reject each one.',
    },
    {
      question: 'Do I need to write prompts?',
      answer: 'No. Nova uses a leading large language model, guided by your company profile, products, personas and the checks above. You fill in plain fields; Nova does the prompting.',
    },
  ],
  related: ['icp-personas', 'approvals', 'follow-up-sequences'],
  cta: { title: 'See Nova write for your market', description: 'Bring a persona to the demo and watch Nova draft for it live.' },
}
