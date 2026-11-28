import { Layers } from 'lucide-react'

/**
 * P047 · /industries/saas · template T5
 * Sample company "Signalyst" and all people are fictional (WEBSITE_SPEC.md §10).
 */
export default {
  slug: 'saas',
  icon: Layers,
  meta: {
    title: 'Cold email for SaaS companies: book more demos | 247Meetings',
    description:
      'Outbound for SaaS: persona-specific emails, follow-ups in the same thread, and demos booked on the right AE’s calendar. See a sample SaaS thread.',
  },
  hero: {
    eyebrow: 'For SaaS',
    title: 'Outbound that books SaaS demos',
    description:
      'SaaS buyers get a dozen cold emails a day. Nova writes ones about their actual problem, follows up in the same thread, and turns “show me” into a demo on the right account executive’s calendar.',
    pains: ['Demo pipeline depends on inbound', 'Generic sequences get ignored', 'New SDRs take months to ramp'],
    visual: 'routing',
  },
  personas: {
    title: 'Two buyers a SaaS team might target',
    description: 'Example personas for a company selling customer-feedback analytics. Yours will reflect your own product.',
    items: [
      {
        title: 'VP of Product',
        company: 'B2B SaaS, 100–500 employees',
        pain: 'Roadmap decisions made on gut feel because customer feedback is scattered across tools.',
        tone: 'Curious and concise. Product leaders skim; one clear idea per email.',
        angle: 'A specific insight their own data could show them, not a feature list.',
      },
      {
        title: 'Head of Customer Success',
        company: 'B2B SaaS scale-up, Series B and later',
        pain: 'Churn spotted at the cancellation email, when it is too late to save the account.',
        tone: 'Practical and empathetic. They are measured on retention, not novelty.',
        angle: 'Earlier warning on at-risk accounts and less time reading tickets.',
      },
    ],
  },
  thread: {
    title: 'A sample SaaS thread, start to finish',
    description: 'Written by Nova for the Head of Customer Success persona. Names and companies are fictional.',
    subject: 'Churn signals in your support tickets',
    email: {
      from: 'Sam at Signalyst',
      to: 'Marco R., Head of CS',
      body: [
        'Hi Marco,',
        'Most CS teams learn an account is unhappy from the cancellation email. Signalyst reads support tickets and flags accounts that are drifting, usually weeks earlier.',
        'Worth a 20-minute look at what it would flag in your data?',
        'Sam',
      ],
    },
    reply: {
      from: 'Marco R.',
      body: 'Timing is good. We just lost two accounts we did not see coming. Can you show me next week?',
    },
    nova: {
      from: 'Sam at Signalyst',
      body: ['Sorry to hear about those two, Marco. Here are three times that work for Sam next week, in your time zone:'],
      slots: ['Tue 10:00', 'Wed 15:30', 'Thu 11:00'],
      close: 'Pick one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Wed 15:30 with Sam · Google Meet link sent',
    notes: [
      { title: 'Leads with their pain', text: 'Churn found too late is the persona’s core problem, so the email opens there.' },
      { title: 'One small ask', text: 'A 20-minute look, not a “quick call to explore synergies”.' },
      { title: 'Answers like a person', text: 'Nova acknowledges what Marco said before offering times.' },
      { title: 'Real availability', text: 'Slots come from Sam’s Google Calendar, shown in Marco’s time zone.' },
    ],
  },
  plays: {
    title: 'Three plays that work in SaaS',
    items: [
      { title: 'Route demos by segment', text: 'Send enterprise leads to enterprise AEs and smaller accounts to the SMB team, with weekly caps per rep.' },
      { title: 'Follow up after webinars', text: 'Import attendee lists and let Nova follow up personally while interest is fresh.' },
      { title: 'Re-engage “not now” leads', text: 'Replies like “next quarter” are snoozed and picked up again when the time comes.' },
    ],
  },
  compliance: {
    title: 'Compliance notes for SaaS outreach',
    points: [
      'Every email includes an unsubscribe link, a List-Unsubscribe header and your postal address, which US CAN-SPAM rules require.',
      'In the EU and UK, rules for B2B cold email differ by country; some require prior consent. Check where your leads are based.',
      'Do not name customers or quote their results without written permission.',
      'Opt-outs are honoured straight away, across every campaign.',
    ],
    note: 'General information, not legal advice.',
  },
  faqs: [
    {
      question: 'Can demos go to different account executives by segment?',
      answer: 'Yes. Calendar routing can assign meetings by segment or owner, or use round robin, weighted or soonest-available modes.',
    },
    {
      question: 'Can Nova avoid mentioning competitors?',
      answer: 'Yes. Each persona has topics to avoid, and Nova follows them when writing.',
    },
    {
      question: 'Does it work for product-led companies?',
      answer: 'Yes, for the sales-assisted side: reaching accounts that fit your ideal customer profile and booking demos with your sales team.',
    },
  ],
  related: ['it-services', 'fintech', 'consulting'],
  cta: { title: 'Fill your AEs’ calendars with demos', description: 'See Nova write for your SaaS product in a 30-minute demo.' },
}
