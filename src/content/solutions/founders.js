import { CalendarCheck, PenLine, Repeat, UserRound } from 'lucide-react'

/** P039 · /solutions/founders · template T4 · angle: no SDR hire needed */
export default {
  slug: 'founders',
  meta: {
    title: 'Outbound for founders, without an SDR hire | 247Meetings',
    description:
      'Founders: let Nova write, send and follow up on your cold emails, answer replies and book meetings on your calendar, so you only show up for the calls.',
  },
  hero: {
    eyebrow: 'For founders',
    description:
      'You know the product better than anyone, but you cannot spend every morning writing follow-ups. Nova runs outbound from first email to booked meeting. You decide how much to review, and you show up for the calls.',
    pains: ['Selling between product and fundraising', 'Follow-ups slip when the week gets busy', 'An SDR hire feels like a big bet'],
    visual: 'flow',
  },
  beforeAfter: {
    title: 'Founder-led sales, minus the busywork',
    description: 'Early customers come from founder conversations. Getting those conversations should not eat your week.',
    before: {
      title: 'Founder-led outbound today',
      points: [
        'Prospecting squeezed between everything else',
        'Follow-ups forgotten when a release slips',
        'Replies answered late at night',
        'Hiring an SDR before outbound is proven',
      ],
    },
    after: {
      title: 'Founder-led outbound with Nova',
      points: [
        'Emails written from how you describe your product',
        'Follow-ups sent on schedule, stopped on reply',
        'Replies answered and meetings booked while you work',
        'Prove outbound first, then decide on headcount',
      ],
    },
  },
  workflows: {
    title: 'Four workflows founders hand to Nova',
    description: 'What triggers each one, what Nova does, and what is left for you.',
    items: [
      {
        icon: PenLine,
        title: 'Turn your pitch into a campaign',
        text: 'Describe your company, product and buyer once. Nova writes the emails.',
        steps: [
          { who: 'trigger', text: 'You fill in your profile, product and a persona' },
          { who: 'nova', text: 'Drafts first emails for each lead in your tone' },
          { who: 'you', text: 'Approve the first emails while you build trust' },
        ],
      },
      {
        icon: Repeat,
        title: 'Never drop a follow-up',
        text: 'The follow-up is where most meetings come from, and the first thing to slip.',
        steps: [
          { who: 'trigger', text: 'No reply after the gap you set' },
          { who: 'nova', text: 'Sends the next step in the same thread' },
          { who: 'you', text: 'Nothing. It stops on its own when they reply' },
        ],
      },
      {
        icon: CalendarCheck,
        title: 'Book calls while you are heads-down',
        text: 'Interested leads get times to meet in minutes, not when you next check email.',
        steps: [
          { who: 'trigger', text: 'A lead replies “sounds interesting”' },
          { who: 'nova', text: 'Proposes slots from your calendar and books one' },
          { who: 'you', text: 'Join the Google Meet call' },
        ],
      },
      {
        icon: UserRound,
        title: 'Keep the conversations that need you',
        text: 'Some replies deserve the founder. Nova knows which ones.',
        steps: [
          { who: 'trigger', text: 'A lead asks for a call or for special pricing' },
          { who: 'nova', text: 'Pauses the thread and hands it to you' },
          { who: 'you', text: 'Reply personally, with full context' },
        ],
      },
    ],
  },
  recommended: ['autopilot', 'autonomy-levels', 'auto-booking'],
  quote: {
    text: 'I used to block two hours a day for outbound. Now I review Nova’s first emails over coffee, and the meetings just show up on my calendar.',
    name: 'Daniel Okafor',
    role: 'Founder, Ledgerline',
    placeholder: true,
  },
  faqs: [
    {
      question: 'Do I need a sales background to use it?',
      answer: 'No. You describe your company, product and buyers in plain words. Nova turns that into emails, and you can approve them before they send.',
    },
    {
      question: 'Is it cheaper than hiring an SDR?',
      answer: 'It depends on your plan and market. It does take on the repetitive SDR work of follow-ups, replies and scheduling. See our comparison with hiring an SDR for the trade-offs.',
    },
    {
      question: 'Can I start with just my own mailbox?',
      answer: 'Yes. Connect your Google Workspace mailbox; it starts on a ramp-up schedule to protect your domain.',
    },
    {
      question: 'What if a prospect wants to talk to me directly?',
      answer: 'Call requests are handed to you instead of getting an automatic reply, with the whole thread attached.',
    },
  ],
  cta: { title: 'Get your mornings back', description: 'See Nova run outbound for a company like yours in a 30-minute demo.' },
}
