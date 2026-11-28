import { CalendarCheck, Inbox, ListChecks, Repeat } from 'lucide-react'

/** P040 · /solutions/sdr-teams · template T4 · angle: stop doing follow-up by hand */
export default {
  slug: 'sdr-teams',
  meta: {
    title: 'AI for SDR teams: stop following up by hand | 247Meetings',
    description:
      'Give your SDRs their day back. Nova sends follow-ups, sorts every reply and books meetings, so your team spends its time on real conversations.',
  },
  hero: {
    eyebrow: 'For SDR teams',
    description:
      'Your SDRs were hired to start conversations, not to copy-paste follow-ups and chase calendar slots. Nova takes the repetitive work, and your team spends its time on the replies that need a human.',
    pains: ['Hours a day on manual follow-ups', 'Warm replies lost in shared inboxes', 'Scheduling ping-pong'],
    visual: 'replies',
  },
  beforeAfter: {
    title: 'Same team, very different week',
    description: 'Most SDR time goes to work that does not need judgement. That is the part Nova takes.',
    before: {
      title: 'An SDR’s week today',
      points: [
        'Follow-up steps sent by hand, often late',
        'Out-of-office and opt-out replies sorted manually',
        'Five emails to agree on one meeting time',
        'Every rep with their own templates and timing',
      ],
    },
    after: {
      title: 'An SDR’s week with Nova',
      points: [
        'Follow-ups sent on schedule, stopped on reply',
        'Replies sorted into nine types automatically',
        'Interested leads booked straight onto calendars',
        'One standard for timing, tone and threading',
      ],
    },
  },
  workflows: {
    title: 'Four workflows SDR teams hand to Nova',
    description: 'What triggers each one, what Nova does, and what is left for your reps.',
    items: [
      {
        icon: Repeat,
        title: 'Follow-up without the copy-paste',
        text: 'Every step goes out on time, in the same thread, for every lead.',
        steps: [
          { who: 'trigger', text: 'No reply after the gap you set' },
          { who: 'nova', text: 'Writes and sends the next step as “Re:”' },
          { who: 'you', text: 'Nothing, unless they reply' },
        ],
      },
      {
        icon: Inbox,
        title: 'Triage the inbox',
        text: 'The boring replies are handled. The interesting ones reach a person.',
        steps: [
          { who: 'trigger', text: 'A reply arrives' },
          { who: 'nova', text: 'Classifies it, then snoozes, suppresses or answers' },
          { who: 'you', text: 'Take the handoffs that need judgement' },
        ],
      },
      {
        icon: CalendarCheck,
        title: 'Book without ping-pong',
        text: 'Interested leads get real times to meet in the same thread.',
        steps: [
          { who: 'trigger', text: 'A lead says yes' },
          { who: 'nova', text: 'Proposes slots and books on the routed rep’s calendar' },
          { who: 'you', text: 'Prepare for the call' },
        ],
      },
      {
        icon: ListChecks,
        title: 'Review in bulk, not one by one',
        text: 'While trust builds, approve whole personas at once.',
        steps: [
          { who: 'trigger', text: 'Drafts are waiting in the approval queue' },
          { who: 'nova', text: 'Groups them and learns from rejection reasons' },
          { who: 'you', text: 'Bulk-approve, edit or reject' },
        ],
      },
    ],
  },
  recommended: ['follow-up-sequences', 'reply-handling', 'approvals'],
  quote: {
    text: 'My team stopped living in spreadsheets of follow-up dates. They spend the morning on handoffs and calls, and Nova does the rest.',
    name: 'Lena Fischer',
    role: 'SDR Manager, Orbitly',
    placeholder: true,
  },
  faqs: [
    {
      question: 'Does Nova replace my SDRs?',
      answer: 'It replaces the repetitive parts of the job: follow-ups, reply sorting and scheduling. Your reps keep the conversations that need a person.',
    },
    {
      question: 'Can each rep send from their own mailbox?',
      answer: 'Yes. Each mailbox is connected through Google Workspace, with its own ramp-up schedule and daily cap.',
    },
    {
      question: 'How do meetings get split across the team?',
      answer: 'Calendar routing decides: round robin, weighted, sequential, soonest available or by owner, with weekly caps per person.',
    },
    {
      question: 'Can managers see what each rep and Nova did?',
      answer: 'Yes. Every action is in the activity feed, and approvals and handoff actions are tied to the person who took them.',
    },
  ],
  cta: { title: 'Give your SDRs their mornings back', description: 'See a full day of Nova’s work for an SDR team in the demo.' },
}
