import { BellRing, CalendarCheck, Inbox, Plug, Repeat, Send, ShieldCheck, Target, Upload, Video } from 'lucide-react'

/** P003 · /how-it-works · keyword: how ai email outreach works · template T14 */
export const howItWorksPage = {
  breadcrumb: { product: 'Product', self: 'How it works' },
  actions: { setup: 'Start with setup' },
  faqTitle: 'Questions about getting started',
  meta: {
    title: 'How AI email outreach works, step by step | 247Meetings',
    description:
      'From connecting Google Workspace to a booked meeting: how 247Meetings sets up, launches and runs your outbound, and where you stay in control.',
  },
  hero: {
    title: 'How 247Meetings works, step by step',
    description:
      'You set things up once. After that, Nova runs the daily work of outbound and you step in where you choose. Here is exactly what happens, in order.',
  },
  setup: {
    eyebrow: 'Part 1 · Setup',
    title: 'Before the first email',
    description: 'Four things to do once. Our team can do them with you during onboarding.',
    dialOf: 'of {n} · set up once',
    /** Words in the small example panels next to each step. */
    visuals: {
      example: 'Example',
      connect: {
        title: 'Google Workspace connection',
        scopes: ['Send email as your team', 'Read replies in the same threads', 'See free/busy on calendars', 'Create calendar events'],
      },
      domain: {
        title: 'Domain health · yourcompany.com',
        blacklists: 'Blacklists',
        pass: 'Pass',
        clear: 'Clear',
        ramp: 'Mailbox ramp-up',
        week: 'Week 1 of 4',
      },
      persona: {
        title: 'Personas Nova writes for',
        pain: 'Pain:',
        tone: 'Tone:',
        items: [
          { name: 'VP Finance', pain: 'Month-end close takes too long', tone: 'Direct' },
          { name: 'Head of Ops', pain: 'Manual work slows the team', tone: 'Practical' },
          { name: 'Founder', pain: 'No time for outbound', tone: 'Brief' },
        ],
      },
      import: {
        title: 'leads.csv · verification',
        mapped: 'Columns mapped: email, first name, company, title',
        funnel: ['Rows uploaded', 'Valid email addresses', 'Not on suppression list', 'Ready to contact'],
      },
    },
    items: [
      {
        icon: Plug,
        label: 'Step 1',
        title: 'Connect Google Workspace',
        text: 'Authorise 247Meetings with domain-wide delegation. Nova then sends from your own mailboxes, reads replies in the same threads and books on Google Calendar.',
        bullets: ['Send and read email as your team', 'Book on your reps’ calendars', 'Four narrow permission scopes'],
        link: { label: 'About the Google Workspace connection', href: '/integrations/google-workspace' },
      },
      {
        icon: ShieldCheck,
        label: 'Step 2',
        title: 'Check your domain',
        text: 'Nova checks your SPF, DKIM and DMARC records and your tracking domain, and every mailbox starts on a ramp-up schedule.',
        bullets: ['DNS and blacklist checks', 'Ramp-up curve per mailbox', 'Bounce and complaint limits set'],
        link: { label: 'About deliverability guardrails', href: '/features/deliverability-guardrails' },
      },
      {
        icon: Target,
        label: 'Step 3',
        title: 'Describe what you sell',
        text: 'Fill in your company profile, your products and the personas you sell to. Every email Nova writes starts from these.',
        bullets: ['Company profile and products', 'Personas with pains and tone', 'AI-suggested personas to consider'],
        link: { label: 'About ICP and personas', href: '/features/icp-personas' },
      },
      {
        icon: Upload,
        label: 'Step 4',
        title: 'Import your leads',
        text: 'Upload a CSV, confirm the column mapping, and let verification remove invalid and suppressed addresses.',
        bullets: ['Mapping with confidence scores', 'Verification funnel', 'Suppression list applied'],
        link: { label: 'About lead import', href: '/features/lead-import' },
      },
    ],
  },
  launch: {
    eyebrow: 'Part 2 · Launch',
    title: 'Build a campaign and choose your level of control',
    rows: [
      {
        eyebrow: 'Campaign builder',
        title: 'Four steps to a live campaign',
        text: 'Pick personas and lead lists, choose a sequence, set tracking, then review the summary and launch.',
        bullets: ['Built-in or custom sequences', 'Tracking on your own domain', 'Review before launch'],
        link: { label: 'About the campaign builder', href: '/features/campaign-builder' },
        visual: 'campaign',
      },
      {
        eyebrow: 'Autonomy level',
        title: 'Decide what Nova does alone',
        text: 'Start at Level 1 and approve every email. Move up as the drafts earn your trust, all the way to full autopilot.',
        bullets: ['Four levels', 'Change at any time', 'Handoffs to a person at every level'],
        link: { label: 'About autonomy levels', href: '/features/autonomy-levels' },
        visual: 'autonomy',
      },
    ],
  },
  lifecycle: {
    eyebrow: 'Part 3 · Every day',
    title: 'One lead, from first email to meeting',
    description: 'An example of what Nova does for a single lead. Dana is fictional; the steps are real.',
    items: [
      { icon: Send, label: 'Day 0 · 09:42 her time', title: 'First email sent', text: 'Written for Dana’s persona and sent inside her business hours, within the mailbox’s daily cap.' },
      { icon: Repeat, label: 'Day 3', title: 'Follow-up in the same thread', text: 'No reply yet, so the next step goes out as “Re:” with a fresh angle.' },
      { icon: Inbox, tone: 'ok', label: 'Day 5 · 10:36', title: 'Dana replies: “Looks relevant. Could we talk next week?”', text: 'Nova classifies the reply as interested and cancels the remaining follow-ups.' },
      { icon: CalendarCheck, tone: 'ok', label: 'Day 5 · 10:39', title: 'Three slots proposed', text: 'Free times come from the routed rep’s Google Calendar and go out in the same thread.' },
      { icon: Video, tone: 'ok', label: 'Day 5 · 11:02', title: 'Meeting booked', text: 'Dana picks Tuesday. The invite goes out with a Google Meet link, protected from double-booking.' },
      { icon: BellRing, label: 'Day 9 and Day 10', title: 'Reminders sent', text: 'Reminders at 24 hours and 1 hour before the call. If Dana does not show, Nova follows up to rebook.' },
    ],
  },
  yourRole: {
    eyebrow: 'Part 4 · Your part',
    title: 'Where you step in',
    description: 'Nova does the repetitive work. These stay with you.',
    items: [
      { title: 'Review drafts early on', text: 'At Levels 1 and 2, approve, edit or reject drafts. Your feedback shapes the next ones.', href: '/features/approvals', link: 'About approvals' },
      { title: 'Handle handoffs', text: 'Legal threats, call requests and pricing outside your playbook come to your queue.', href: '/features/human-handoff', link: 'About human handoff' },
      { title: 'Run the meetings', text: 'Nova books them. Your team wins them. Watch results on the dashboard.', href: '/features/analytics', link: 'About analytics' },
    ],
  },
  faqs: [
    {
      question: 'What do I need before I start?',
      answer: 'Google Workspace for your sending domain, access to your DNS settings, a description of what you sell, and a list of leads.',
    },
    {
      question: 'When does Nova send emails?',
      answer: 'On weekdays between 9:00 and 17:00 in each lead’s own time zone, with natural spacing between sends.',
    },
    {
      question: 'What if I want to stop everything?',
      answer: 'Pause any campaign at any time. The auto-brake also stops all sending on its own if bounce or complaint rates cross your limits.',
    },
    {
      question: 'Can your team help with setup?',
      answer: 'Yes. Book a demo and we will walk through connecting Workspace, checking your domain and building your first campaign.',
    },
  ],
  cta: {
    title: 'Ready to see it with your own leads?',
    description: 'Book a demo and we will run the first steps with you.',
  },
}
