import { CalendarCheck, Inbox, Send, ShieldCheck, SlidersHorizontal } from 'lucide-react'

/** P002 · /product · keyword: sales outreach automation platform · template T14 */
export const productPage = {
  breadcrumb: 'Product',
  actions: { secondary: 'How it works' },
  faqTitle: 'Product questions',
  meta: {
    title: 'Sales outreach automation platform | 247Meetings',
    description:
      'One AI agent for every step of outbound: drafting, sending, follow-ups, reply handling, booking and domain protection, with you in control.',
  },
  hero: {
    eyebrow: 'Product',
    title: 'One AI agent for every step of outbound',
    description:
      'Most outbound stacks are five tools held together by a busy person. 247Meetings replaces the busy person: Nova writes, sends, follows up, reads replies, answers them and books the meeting, while guardrails protect your domain.',
  },
  map: {
    eyebrow: 'Everything Nova does',
    title: 'Five jobs, one agent',
    description: 'Every feature, grouped by the job it does. Each links to its own page.',
    groups: {
      Send: { icon: Send, label: 'Send', text: 'Write and send first emails and follow-ups that sound like your best rep.' },
      Reply: { icon: Inbox, label: 'Reply', text: 'Read every reply, decide what it means and act on it, or hand it to a person.' },
      Book: { icon: CalendarCheck, label: 'Book', text: 'Turn “interested” into a meeting on the right rep’s calendar.' },
      Protect: { icon: ShieldCheck, label: 'Protect', text: 'Keep your sending domain healthy and every opt-out respected.' },
      Control: { icon: SlidersHorizontal, label: 'Control', text: 'Decide how much Nova does alone, who can do what, and see every action.' },
    },
  },
  /** "The loop" pinned tour: one example lead through the four jobs (example data). */
  loop: {
    eyebrow: 'The loop',
    title: 'From first email to booked meeting, on its own',
    description: 'Scroll through one example lead. Every step below is something Nova does without you.',
    progressLabel: 'Loop progress',
    chapters: [
      { id: 'Send', label: 'Send', day: 'Mon', time: '09:42', color: 'var(--stage-email)', title: 'Nova writes and sends', text: 'Write and send first emails and follow-ups that sound like your best rep, at 09:42 in each lead’s own time zone.', screen: 'draft' },
      { id: 'Reply', label: 'Reply', day: 'Wed', time: '14:05', color: 'var(--stage-reply)', title: 'Every reply read and answered', text: 'Read every reply, decide what it means and act on it, or hand it to a person.', screen: 'replies' },
      { id: 'Book', label: 'Book', day: 'Tue', time: '10:00', color: 'var(--stage-meet)', title: 'Meetings on the right calendar', text: 'Turn “interested” into a meeting on the right rep’s calendar, with a Meet link and reminders.', screen: 'bookings' },
      { id: 'Protect', label: 'Protect', day: '24/7', time: '', color: 'var(--stage-lead)', title: 'Your domain, kept healthy', text: 'Keep your sending domain healthy and every opt-out respected, around the clock.', screen: 'domainHealth' },
    ],
  },
  comparison: {
    eyebrow: 'Why it is different',
    title: 'Not another sending tool',
    description: 'Sending tools stop when the email leaves. That is where the work starts.',
    before: {
      title: 'A typical sending tool',
      points: [
        'Sends emails and follow-ups',
        'Leaves replies for you to read and answer',
        'Leaves scheduling to you',
        'Reports opens and clicks',
      ],
    },
    after: {
      title: '247Meetings',
      points: [
        'Sends emails and follow-ups that stop on reply',
        'Reads, classifies and answers every reply',
        'Proposes slots and books the meeting',
        'Reports meetings, with every action logged',
      ],
    },
  },
  faqs: [
    {
      question: 'Who is Nova?',
      answer: 'Nova is the AI agent inside 247Meetings. It runs your outbound: writing and sending emails, handling replies and booking meetings.',
    },
    {
      question: 'What do I need to get started?',
      answer: 'A Google Workspace account for your sending domain, a description of what you sell and who buys it, and a list of leads.',
    },
    {
      question: 'Do I still need a CRM?',
      answer: 'Yes, 247Meetings works alongside your CRM. HubSpot, Salesforce and Pipedrive can be connected today, and pushing activity to them is coming soon.',
    },
    {
      question: 'How much control do I keep?',
      answer: 'As much as you want. Four autonomy levels range from approving every email to full autopilot, and sensitive replies always come to a person.',
    },
    {
      question: 'Is my sending domain safe?',
      answer: 'Guardrails ramp up new mailboxes, check your DNS records, and stop sending automatically if bounce or complaint rates cross your limits.',
    },
  ],
  cta: {
    title: 'See the whole loop in 30 minutes',
    description: 'From first email to booked meeting, live, on a real calendar.',
  },
}
