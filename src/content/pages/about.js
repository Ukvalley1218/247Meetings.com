import { Eye, Handshake, MessageSquareText, ShieldCheck } from 'lucide-react'

/**
 * P005 · /about · template T14
 * Founder story details and the team are PLACEHOLDERS (WEBSITE_SPEC.md §14):
 * replace names, roles and the founder note with real ones before launch.
 */
export const aboutPage = {
  meta: {
    title: 'About 247Meetings: why we built Nova',
    description:
      'Why we built 247Meetings: outbound breaks in the follow-up, the replies and the scheduling. Nova handles those, with people in control.',
  },
  hero: {
    eyebrow: 'About us',
    title: 'Why we built 247Meetings',
    description:
      'Sending cold email was never the hard part. The hard part was everything after: the follow-up nobody sent, the reply nobody read, and the ten emails it took to agree on a time. We built Nova to do that work.',
  },
  story: {
    eyebrow: 'Our story',
    title: 'The problem we kept seeing',
    paragraphs: [
      'Teams we worked with had plenty of outbound tools. They could write emails, build lists and send at volume. What they could not do was keep up with what happened next.',
      'Warm replies waited a day for someone to notice them. Follow-ups slipped whenever a week got busy. Interested leads went cold during the back-and-forth of finding a time. And when something went wrong with a sending domain, nobody found out until the replies dried up.',
      'So we set out to build an agent that does the whole job: writes the email, follows up, reads every reply, answers it and books the meeting on the right calendar. And because it sends from your real domain, we built it to be careful, with guardrails that stop sending before a bad day becomes a bad reputation.',
    ],
    founderNote: {
      text: 'We wanted a tool we would trust with our own domain and our own pipeline. That meant people stay in control, every action is logged, and we never promise results we cannot stand behind.',
      name: 'Founder name',
      role: 'Founder, 247Meetings',
      placeholder: true,
    },
  },
  mission: 'Every reply deserves an answer, and every “yes” deserves a meeting on the calendar.',
  principles: {
    eyebrow: 'How we work',
    title: 'Four principles behind the product',
    items: [
      {
        icon: Handshake,
        title: 'People stay in control',
        text: 'Autonomy levels decide how much Nova does alone, and sensitive replies always go to a person.',
      },
      {
        icon: ShieldCheck,
        title: 'Protect the domain first',
        text: 'Ramp-up schedules, DNS checks and an auto-brake come before volume. A healthy domain is worth more than one more email.',
      },
      {
        icon: Eye,
        title: 'Nothing hidden',
        text: 'Every email, classification, handoff and booking is in the activity feed. If Nova did it, you can see it.',
      },
      {
        icon: MessageSquareText,
        title: 'Honest claims',
        text: 'We do not promise inbox placement or meeting counts. We promise every follow-up sent and every reply handled.',
      },
    ],
  },
  team: {
    eyebrow: 'The team',
    title: 'The people behind Nova',
    description: 'A small team of engineers and sales people who have run outbound themselves.',
    members: [
      { name: 'Team member name', role: 'Founder & CEO' },
      { name: 'Team member name', role: 'Head of Engineering' },
      { name: 'Team member name', role: 'Head of Customer Success' },
    ],
  },
  next: [
    { label: 'Careers', title: 'Help us build the future of outbound', href: '/careers' },
    { label: 'Security', title: 'How we protect your data and your domain', href: '/security' },
    { label: 'Contact', title: 'Questions, partnerships or press', href: '/contact' },
  ],
  cta: { title: 'See what we built', description: 'Watch Nova run outbound end to end in a 30-minute demo.' },
  labels: {
    home: 'Home',
    about: 'About',
    mission: 'Our mission',
    relatedEyebrow: 'Get to know us',
    relatedTitle: 'Where to next',
  },
}
