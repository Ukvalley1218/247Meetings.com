import {
  CalendarCheck,
  CalendarClock,
  CirclePause,
  Clock,
  Ban,
  Gauge,
  Globe,
  Inbox,
  LayoutDashboard,
  ListChecks,
  MessageSquare,
  Plug,
  Repeat,
  Reply,
  Route,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TriangleAlert,
  Users,
} from 'lucide-react'
import { site } from './site'

export const hero = {
  eyebrow: `Meet ${site.agentName}, your AI outbound agent`,
  title: 'Meetings, booked around the clock.',
  /** Part of the title shown with the animated gradient. */
  highlight: 'booked meeting',
  description: 'Nova sends your cold emails, answers every reply and books the meeting, in each lead’s time zone.',
  points: [
    'Sends from your own Google Workspace mailboxes',
    'Review every email, or none. Your call.',
    'Safety brakes protect your sending domain',
  ],
}

/** The animated "email → reply → meeting" card in the hero. Example data only. */
export const heroFlow = [
  { icon: Send, title: 'First email sent', detail: 'To Dana R., VP Finance · 09:42 in her time zone', tone: 'accent' },
  { icon: Reply, title: 'Reply read: Interested', detail: '"Looks relevant. Could we talk next week?"', tone: 'ok' },
  { icon: CalendarClock, title: 'Three slots proposed', detail: 'Tue 10:00 · Wed 14:30 · Thu 11:00', tone: 'accent' },
  { icon: CalendarCheck, title: 'Meeting booked', detail: 'Google Meet link sent · reminders at 24h and 1h', tone: 'ok' },
]

export const howItWorks = {
  eyebrow: 'How it works',
  title: 'Set it up once. Nova runs the rest.',
  description: 'Four steps from a connected inbox to meetings on your calendar.',
  steps: [
    {
      icon: Plug,
      title: 'Connect Google Workspace',
      text: 'Authorize once. Nova sends from your own mailboxes and reads replies in the same threads.',
    },
    {
      icon: Users,
      title: 'Describe who you sell to',
      text: 'Add your company profile, products and personas, then import leads with the CSV wizard.',
    },
    {
      icon: SlidersHorizontal,
      title: 'Pick an autonomy level',
      text: 'Start by reviewing every email. Move to full auto when you trust the drafts.',
    },
    {
      icon: CalendarCheck,
      title: 'Nova books the meetings',
      text: "Replies get answered, slots get proposed and meetings land on your reps' calendars.",
    },
  ],
}

export const featureGrid = {
  eyebrow: 'Features',
  title: 'It does not stop at sending',
  description: 'Most tools send emails. Nova also handles the reply and books the meeting.',
  items: [
    {
      icon: Sparkles,
      title: 'AI email drafting',
      text: 'Each email is written from your company profile, product, persona, the lead and the thread so far, then checked for spam triggers.',
      href: '/features/ai-email-drafting',
    },
    {
      icon: Repeat,
      title: 'Follow-ups that stop on reply',
      text: 'Sequences with set timing send in the same "Re:" thread and stop the moment someone answers.',
      href: '/features/follow-up-sequences',
    },
    {
      icon: Inbox,
      title: 'Every reply handled',
      text: 'Nova sorts replies into nine types, from interested to out-of-office to legal threat, and takes the right action for each.',
      href: '/features/reply-handling',
    },
    {
      icon: CalendarCheck,
      title: 'Automatic booking',
      text: 'Free slots come from Google Calendar. Bookings include a Meet link, double-book protection and reminders.',
      href: '/features/auto-booking',
    },
    {
      icon: Route,
      title: 'Calendar routing',
      text: 'Send meetings to the right rep with round robin, weighted, sequential or soonest-available routing.',
      href: '/features/calendar-routing',
    },
    {
      icon: ShieldCheck,
      title: 'Deliverability guardrails',
      text: 'Ramp-up caps, DNS checks and an auto-brake on bounce and complaint rates protect your sending domain.',
      href: '/features/deliverability-guardrails',
    },
  ],
}

export const productTour = {
  eyebrow: 'Inside the product',
  title: 'See exactly what Nova is doing',
  description: 'Four screens your team will use every day.',
  tabs: [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      title: 'See what Nova did today',
      text: 'Sends, replies, meetings and every agent action, in one place.',
      bullets: ['Campaign stats and a yearly report', 'Activity feed of every agent action', 'Meetings booked per campaign'],
      href: '/features/analytics',
    },
    {
      id: 'approvals',
      label: 'Approvals',
      icon: ListChecks,
      title: 'Approve, edit or reject in one click',
      text: 'At the lower autonomy levels, drafts wait here for you.',
      bullets: ['Edit a draft before you approve it', 'Bulk-approve a whole persona', 'Rejection reasons teach the AI'],
      href: '/features/approvals',
    },
    {
      id: 'replies',
      label: 'Replies',
      icon: MessageSquare,
      title: 'Every reply sorted and answered',
      text: 'Each reply gets a type, and each type gets an action.',
      bullets: ['Nine reply types, one action each', 'Opt-outs suppressed automatically', 'Legal threats and "call me" go to a human'],
      href: '/features/reply-handling',
    },
    {
      id: 'bookings',
      label: 'Bookings',
      icon: CalendarCheck,
      title: 'Meetings on the right calendar',
      text: 'Booked from real availability, with no back-and-forth.',
      bullets: ['Slots from Google Calendar availability', 'Meet link plus 24h and 1h reminders', 'No-show follow-up'],
      href: '/features/auto-booking',
    },
  ],
}

export const autonomy = {
  eyebrow: 'Autonomy levels',
  title: 'You choose how much Nova does alone',
  description: 'Most teams start at Level 1, review a week of drafts, then move up one level at a time.',
  levels: [
    { level: 1, title: 'Review every email', text: 'Nova drafts. You approve each email before it sends.' },
    { level: 2, title: 'Review first emails only', text: 'You approve the opening email. Follow-ups and replies send on their own.' },
    { level: 3, title: 'Approved templates only', text: 'Nova sends freely, but only from templates you have signed off.' },
    { level: 4, title: 'Full autopilot', text: 'Nova sends, replies and books on its own. Handoffs still come to you.' },
  ],
}

export const deliverability = {
  eyebrow: 'Deliverability',
  title: 'Built to protect your domain',
  description:
    'Nova sends from your real domain, so it is careful with it. Guardrails run on every mailbox, all the time.',
  items: [
    { icon: Gauge, title: 'Ramp-up schedules', text: 'New mailboxes start small and grow on a curve.' },
    { icon: CirclePause, title: 'Auto-brake', text: 'Sending pauses if bounce or complaint rates cross your limit.' },
    { icon: Globe, title: 'DNS checks', text: 'SPF, DKIM, DMARC and tracking records checked for you.' },
    { icon: Ban, title: 'Suppression lists', text: 'Block single emails or whole domains with *@domain.' },
    { icon: Clock, title: 'Local send windows', text: "Weekdays 9:00–17:00 in each lead's own time zone." },
    { icon: TriangleAlert, title: 'Incidents', text: 'Problems open an incident with a timeline, so nothing slips.' },
  ],
}

/** True product facts from WEBSITE_SPEC.md §2, so no placeholder flag is needed. */
export const stats = [
  { value: '9', label: 'reply types classified and acted on' },
  { value: '4', label: 'autonomy levels, from review-all to full auto' },
  { value: '24h + 1h', label: 'meeting reminders sent automatically' },
  { value: '9–17', label: "weekday send window, in the lead's time zone" },
]

export const cta = {
  title: 'Let Nova book your next meeting',
  description: 'See the whole loop live, from first email to calendar invite, in a 30-minute demo.',
}
