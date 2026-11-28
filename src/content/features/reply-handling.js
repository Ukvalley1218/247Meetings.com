import { Inbox } from 'lucide-react'

/** P014 · /features/reply-handling · keyword: ai email reply automation */
export default {
  slug: 'reply-handling',
  icon: Inbox,
  meta: {
    title: 'AI email reply handling for cold outreach | 247Meetings',
    description:
      'Nova reads every reply, sorts it into one of nine types and takes the right action: book, snooze, suppress or hand off to a person.',
  },
  hero: {
    description:
      'Nova reads every reply to your outreach, works out what the person meant, and acts on it. Interested leads get times to meet, opt-outs are suppressed, and anything sensitive goes to a person.',
    visual: 'replies',
  },
  problem: {
    title: 'Replies are where outbound tools give up',
    description: 'Most tools stop at sending. The reply lands in a shared inbox and waits for someone to have time.',
    before: {
      title: 'Replies by hand',
      points: [
        'Interested leads wait hours, sometimes days',
        'Out-of-office replies trigger awkward follow-ups',
        'Opt-out requests get missed and emailed again',
        'Bounces quietly damage your domain',
      ],
    },
    after: {
      title: 'Replies with Nova',
      points: [
        'Every reply read and typed as it arrives',
        'Interested leads get meeting slots in the same thread',
        'Opt-outs suppressed straight away',
        'Sensitive replies handed to a person',
      ],
    },
  },
  benefitsTitle: 'The right action for every reply',
  benefits: [
    {
      eyebrow: 'Interested',
      title: 'Warm replies get a time to meet',
      text: 'When a lead says yes, Nova answers in the same thread with real free slots from your rep’s calendar, then books the one they pick.',
      bullets: ['Answered in the same thread', 'Slots from real availability', 'Booked with a Google Meet link'],
      link: { label: 'More about auto-booking', href: '/features/auto-booking' },
      visual: 'slots',
    },
    {
      eyebrow: 'Sensitive',
      title: 'Some replies need a person',
      text: 'Legal threats, requests for a phone call and pricing questions outside your playbook are not answered automatically. They go to your handoff queue.',
      bullets: ['Legal threats paused and flagged', '“Call me” routed to a rep', 'Pricing outside the playbook escalated'],
      link: { label: 'More about human handoff', href: '/features/human-handoff' },
      visual: 'handoff',
    },
    {
      eyebrow: 'Opt-outs',
      title: '“Remove me” means removed',
      text: 'An opt-out written in a reply is treated the same as an unsubscribe click. The address goes on your suppression list and is never emailed again.',
      bullets: ['Opt-out text detected', 'Added to the suppression list', 'Bounces handled the same day'],
      link: { label: 'More about compliance and suppression', href: '/features/compliance-suppression' },
      visual: 'suppression',
    },
  ],
  table: {
    eyebrow: 'Reply types',
    title: 'Nine reply types, one action each',
    description: 'Every reply is sorted into one of these types. You can reclassify any reply if Nova gets it wrong.',
    columns: ['Reply type', 'Example', 'What Nova does'],
    rows: [
      [{ text: 'Interested', tone: 'ok' }, '“Sounds useful, can we talk?”', 'Proposes meeting slots and books the meeting'],
      [{ text: 'Objection', tone: 'warn' }, '“We already use a tool for this.”', 'Replies to the objection, within your playbook'],
      [{ text: 'Not now', tone: 'warn' }, '“Maybe next quarter.”', 'Snoozes the lead and re-engages later'],
      [{ text: 'Out of office', tone: 'neutral' }, '“Back on the 14th.”', 'Pauses and resumes after the return date'],
      [{ text: 'Opt-out', tone: 'danger' }, '“Please remove me.”', 'Suppresses the address immediately'],
      [{ text: 'Legal threat', tone: 'danger' }, '“I will report this.”', 'Stops the thread and hands it to a person'],
      [{ text: 'Call me', tone: 'accent' }, '“Just give me a call.”', 'Hands the lead to a rep'],
      [{ text: 'Forwarded', tone: 'accent' }, '“Adding my colleague Sam.”', 'Continues the conversation with the new contact'],
      [{ text: 'Bounce', tone: 'neutral' }, 'Delivery failure notice', 'Suppresses the address and counts it toward the auto-brake'],
    ],
  },
  steps: {
    title: 'What happens when a reply arrives',
    items: [
      { title: 'Read', text: 'The reply is matched to its lead and thread.' },
      { title: 'Classify', text: 'Nova picks one of the nine reply types.' },
      { title: 'Act', text: 'Book, answer, snooze, suppress or hand off.' },
      { title: 'Log', text: 'The action appears in the agent activity feed.' },
    ],
  },
  faqs: [
    {
      question: 'What if Nova classifies a reply wrong?',
      answer: 'You can reclassify any reply, and the action for the new type runs from there.',
    },
    {
      question: 'Does Nova answer objections on its own?',
      answer: 'At the higher autonomy levels, yes, within your playbook. At Level 1 every answer waits for your approval.',
    },
    {
      question: 'Are follow-ups cancelled when someone replies?',
      answer: 'Yes. Any reply stops the remaining steps in that lead’s sequence.',
    },
    {
      question: 'Do bounces affect my sending?',
      answer: 'Bounced addresses are suppressed, and bounce rates feed the auto-brake that pauses sending if they climb too high.',
    },
  ],
  related: ['auto-booking', 'human-handoff', 'follow-up-sequences'],
  cta: { title: 'Stop letting warm replies go cold', description: 'Send a test reply during the demo and watch Nova handle it.' },
}
