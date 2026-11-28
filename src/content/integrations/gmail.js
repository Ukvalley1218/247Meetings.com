import { Mail } from 'lucide-react'

/**
 * P032 · /integrations/gmail · template T3
 * Scope explanations: confirm wording with engineering before launch (WEBSITE_SPEC.md §7 P034).
 */
export default {
  slug: 'gmail',
  icon: Mail,
  status: 'available',
  meta: {
    title: 'Gmail integration for AI cold email | 247Meetings',
    description:
      'Nova sends from your own Gmail mailboxes on Google Workspace, reads replies in the same threads and keeps every conversation in your Sent folder.',
  },
  hero: {
    description:
      'Nova sends from your team’s real Gmail mailboxes on Google Workspace, not from a shared server. Emails sit in your Sent folder, replies land in the same threads, and leads see a normal conversation with your team.',
    flows: ['Emails out', 'Replies in', 'Bounces in'],
  },
  rowsTitle: 'What Nova does with Gmail',
  rows: [
    {
      eyebrow: 'Send',
      title: 'Sent from your mailbox, in your name',
      text: 'Every first email, follow-up and reply goes out through Gmail as the mailbox owner. Each mailbox has its own ramp-up cap and sends only in the lead’s business hours.',
      bullets: ['Real mailboxes on your domain', 'Per-mailbox daily caps', 'Exact “Re:” threading'],
      link: { label: 'About follow-up sequences', href: '/features/follow-up-sequences' },
      visual: 'sequence',
    },
    {
      eyebrow: 'Read',
      title: 'Replies picked up from the thread',
      text: 'When a lead answers, the reply arrives in the same Gmail thread. Nova reads it, classifies it and acts on it, from booking a meeting to suppressing an opt-out.',
      bullets: ['Nine reply types', 'Bounces detected', 'Follow-ups stop on reply'],
      link: { label: 'About reply handling', href: '/features/reply-handling' },
      visual: 'replies',
    },
  ],
  syncs: {
    title: 'What moves between Gmail and 247Meetings',
    columns: ['Data', 'Direction', 'What it is used for'],
    rows: [
      ['Outgoing emails', { text: '247Meetings → Gmail', tone: 'accent' }, 'First emails, follow-ups and replies, sent from your mailbox and kept in Sent'],
      ['Replies', { text: 'Gmail → 247Meetings', tone: 'ok' }, 'Classified by Nova and answered, booked, snoozed or handed off'],
      ['Thread and subject', { text: 'Both ways', tone: 'neutral' }, 'Keeps every follow-up and answer in one “Re:” thread'],
      ['Bounces', { text: 'Gmail → 247Meetings', tone: 'ok' }, 'Bounced addresses suppressed and counted toward the auto-brake'],
    ],
  },
  setup: {
    title: 'Connect Gmail in three steps',
    steps: [
      { title: 'Authorise in Google Admin', text: 'A Workspace admin grants 247Meetings domain-wide delegation with the listed scopes.' },
      { title: 'Choose mailboxes', text: 'Pick which team mailboxes Nova may send from.' },
      { title: 'Start ramping', text: 'Each mailbox starts on a ramp-up schedule after a DNS check.' },
    ],
  },
  permissions: {
    title: 'The Gmail permissions we ask for, and why',
    description: 'Gmail access is granted through Google Workspace domain-wide delegation. These are the Gmail scopes involved.',
    items: [
      {
        scope: 'gmail.send',
        name: 'Send email on your behalf',
        why: 'To send first emails, follow-ups and replies from the mailboxes you choose.',
      },
      {
        scope: 'gmail.modify',
        name: 'Read and organise email',
        why: 'To read replies in the threads Nova starts and keep their state up to date. It does not allow permanent deletion of email.',
      },
    ],
    note: 'Calendar and directory permissions are explained on the Google Workspace page.',
    noteLink: { label: 'Google Workspace integration', href: '/integrations/google-workspace' },
  },
  faqs: [
    {
      question: 'Does it work with a personal @gmail.com address?',
      answer: 'Not yet. Today 247Meetings needs Google Workspace. Support for Gmail accounts outside Workspace is in progress.',
    },
    {
      question: 'Will the emails appear in my Sent folder?',
      answer: 'Yes. Emails are sent from your own mailbox, so they appear in Sent like any email you write.',
    },
    {
      question: 'Can I connect several mailboxes?',
      answer: 'Yes. Each mailbox is connected separately, with its own ramp-up schedule and daily cap.',
    },
    {
      question: 'Which emails does Nova work with?',
      answer: 'Nova works with the threads its campaigns start and the replies to them.',
    },
  ],
  related: ['google-calendar', 'google-workspace', 'hubspot'],
  cta: { title: 'Your mailboxes, on autopilot', description: 'Connect a test mailbox with us in a 30-minute demo.' },
}
