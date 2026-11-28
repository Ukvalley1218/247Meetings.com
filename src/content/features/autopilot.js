import { Bot } from 'lucide-react'

/** P011 · /features/autopilot · keyword: autonomous outbound */
export default {
  slug: 'autopilot',
  icon: Bot,
  meta: {
    title: 'Autopilot: outreach that runs itself | 247Meetings',
    description:
      'Nova sends your first emails and follow-ups, reads and answers every reply, and books meetings on the right calendar. Every action is logged.',
  },
  hero: {
    description:
      'Turn on a campaign and Nova runs the whole loop: first email, follow-ups, reading replies, answering them and booking the meeting. Every step is logged, and you decide how much it does alone.',
    visual: 'activity',
  },
  problem: {
    title: 'Outbound breaks in the gaps between tools',
    description:
      'Sending is the easy part. Pipeline leaks in the follow-up nobody sent, the reply nobody read, and the ten emails it takes to agree on a time.',
    before: {
      title: 'Outbound by hand',
      points: [
        'Follow-ups go out late, or not at all',
        'Warm replies wait in an inbox until tomorrow',
        'Ten emails back and forth to agree on one time',
        'Nobody can say what was sent to whom, or why',
      ],
    },
    after: {
      title: 'Outbound on Autopilot',
      points: [
        'Follow-ups go out on schedule, in the same thread',
        'Every reply is read, sorted and answered',
        'Slots come from real calendar availability',
        'Every agent action sits in one activity feed',
      ],
    },
  },
  benefitsTitle: 'One agent for the whole outbound loop',
  benefits: [
    {
      eyebrow: 'Send',
      title: 'First emails and follow-ups, on schedule',
      text: 'Nova writes each email from your company profile, product and persona, then sends it during the lead’s own business hours. Follow-ups land in the same “Re:” thread and stop the moment someone replies.',
      bullets: [
        'Weekday send window, 9:00–17:00 in the lead’s time zone',
        'Ramp-up caps per mailbox protect your domain',
        'Stop-on-reply for every sequence',
      ],
      link: { label: 'More about follow-up sequences', href: '/features/follow-up-sequences' },
      visual: 'sequence',
    },
    {
      eyebrow: 'Reply',
      title: 'Every reply read, sorted and answered',
      text: 'Each reply gets one of nine types, from interested and “not now” to out-of-office, opt-out and legal threat. Each type triggers the right action, so a warm lead never waits and an opt-out is never emailed again.',
      bullets: [
        'Interested replies get meeting slots',
        '“Not now” is snoozed and re-engaged later',
        'Opt-outs are suppressed straight away',
      ],
      link: { label: 'More about reply handling', href: '/features/reply-handling' },
      visual: 'replies',
    },
    {
      eyebrow: 'Book',
      title: 'From “interested” to a booked meeting',
      text: 'Nova reads free time from your reps’ Google Calendars, proposes slots in its reply, and books the one the lead picks. The invite carries a Google Meet link, and reminders go out before the call.',
      bullets: [
        'Double-book protection on every calendar',
        'Round robin, weighted or soonest-available routing',
        'Reminders at 24 hours and 1 hour, plus no-show follow-up',
      ],
      link: { label: 'More about auto-booking', href: '/features/auto-booking' },
      visual: 'bookings',
    },
    {
      eyebrow: 'Control',
      title: 'Every action logged. Nothing hidden.',
      text: 'Autopilot does not mean a black box. Each email, classification, handoff and booking appears in the agent activity feed, and you choose how much Nova may do without asking first.',
      bullets: [
        'Four autonomy levels, from review-all to full auto',
        'Legal threats and call requests go to a human',
        'Pause any campaign at any time',
      ],
      link: { label: 'More about autonomy levels', href: '/features/autonomy-levels' },
      visual: 'dashboard',
    },
  ],
  steps: {
    title: 'What happens after you press launch',
    items: [
      { title: 'You launch a campaign', text: 'Pick personas, a sequence and an autonomy level, then press launch.' },
      { title: 'Nova sends', text: 'First emails go out in each lead’s business hours, within your mailbox caps.' },
      { title: 'Nova follows up', text: 'On your schedule, in the same thread, until someone replies.' },
      { title: 'Nova reads replies', text: 'Each reply is classified, then answered or handed to a person.' },
      { title: 'Nova books', text: 'Slots are proposed, the meeting is booked and reminders are sent.' },
    ],
  },
  faqs: [
    {
      question: 'Does Autopilot mean the AI sends without me checking?',
      answer:
        'Only if you want it to. At autonomy Level 1 you approve every email before it goes out. Most teams start there, review a week of drafts, then move up a level at a time.',
    },
    {
      question: 'What happens when a reply needs a person?',
      answer:
        'Nova hands it off. Legal threats, requests for a call and pricing questions outside your playbook go to your team’s handoff queue instead of getting an automatic answer.',
    },
    {
      question: 'Can I pause Autopilot?',
      answer:
        'Yes. Pause or resume any campaign at any time. Sending also pauses on its own if your bounce or complaint rate crosses the limit you set.',
    },
    {
      question: 'Which mailboxes does Nova send from?',
      answer:
        'Your own Google Workspace mailboxes. Emails come from your real domain and replies land in the same threads, so leads see a normal conversation with your team.',
    },
  ],
  related: ['reply-handling', 'auto-booking', 'autonomy-levels'],
  cta: {
    title: 'Put your outbound on Autopilot',
    description: 'Watch Nova run a campaign end to end, from first email to booked meeting, in a 30-minute demo.',
  },
}
