import { ShoppingCart } from 'lucide-react'

/** P054 · /industries/ecommerce · template T5 · fictional sample company "Parcelith" · B2B only */
export default {
  slug: 'ecommerce',
  icon: ShoppingCart,
  meta: {
    title: 'Cold email for companies selling to e-commerce | 247Meetings',
    description:
      'B2B outbound for agencies, apps and service providers selling to online brands: personal emails to e-commerce leaders and meetings booked automatically.',
  },
  hero: {
    eyebrow: 'For e-commerce',
    title: 'Outbound to online brands and retailers',
    description:
      'If you sell to e-commerce brands, your buyers get pitched constantly. Nova writes emails about their store and their season, follows up at the right moments, and books calls with your team.',
    pains: ['Brand founders drowning in vendor pitches', 'Peak season kills every conversation', 'Agencies competing on the same lists'],
    visual: 'sequence',
  },
  personas: {
    title: 'Two buyers an e-commerce vendor might target',
    description: 'Example personas for a shipping and returns software company. B2B contacts only.',
    items: [
      {
        title: 'Head of E-commerce',
        company: 'Direct-to-consumer brand, revenue in the millions',
        pain: 'Returns eating margin and customer service time.',
        tone: 'Fast and specific. They think in conversion and margin.',
        angle: 'Lower returns cost and fewer “where is my order” tickets.',
      },
      {
        title: 'Founder',
        company: 'Growing Shopify brand, 5–30 staff',
        pain: 'Too much time on operations instead of growth.',
        tone: 'Casual and direct, founder to founder.',
        angle: 'Hours back each week on shipping and returns.',
      },
    ],
  },
  thread: {
    title: 'A sample e-commerce thread',
    description: 'Written by Nova for the Head of E-commerce persona. Names and brands are fictional.',
    subject: 'Returns after your summer sale',
    email: {
      from: 'Mia at Parcelith',
      to: 'Oscar L., Head of E-commerce',
      body: [
        'Hi Oscar,',
        'Brands your size often see returns spike two weeks after a big sale, right when the team is already stretched. Parcelith automates return labels and “where is my order” updates.',
        'Worth a quick look before the next sale?',
        'Mia',
      ],
    },
    reply: { from: 'Oscar L.', body: 'Timely. We are planning the autumn sale now. Can we talk this week?' },
    nova: {
      from: 'Mia at Parcelith',
      body: ['Great timing, Oscar. Here are times this week for Mia (your time zone):'],
      slots: ['Wed 11:00', 'Thu 14:00', 'Fri 09:30'],
      close: 'Choose one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Thu 14:00 with Mia · Google Meet link sent',
    notes: [
      { title: 'Tied to their calendar', text: 'It references the sale season, which every brand plans around.' },
      { title: 'One problem', text: 'Returns after a sale, not a list of features.' },
      { title: 'Quick turnaround', text: 'Oscar wanted this week, and Nova offered this week.' },
      { title: 'Avoids peak season', text: 'The campaign was timed for the planning window, not the rush.' },
    ],
  },
  plays: {
    title: 'Three plays that work in e-commerce',
    items: [
      { title: 'Plan around peak season', text: 'Run campaigns in planning windows and snooze replies during the rush.' },
      { title: 'Platform-specific personas', text: 'Write differently to brands on different store platforms and sizes.' },
      { title: 'Founder vs team', text: 'Separate personas for founders and for e-commerce managers at larger brands.' },
    ],
  },
  compliance: {
    title: 'Compliance notes for e-commerce outreach',
    points: [
      'Use 247Meetings to reach businesses, not shoppers. Consumer email marketing has stricter consent rules.',
      'Do not use customer lists from other brands or scraped shopper data.',
      'Avoid promising specific conversion or revenue increases.',
      'Every email includes an unsubscribe link and your postal address.',
    ],
    note: 'General information, not legal advice.',
  },
  faqs: [
    { question: 'Can we email shoppers with this?', answer: 'No. 247Meetings is for B2B outreach to businesses. Use your email marketing platform, with consent, for shoppers.' },
    { question: 'Can we pause during Black Friday?', answer: 'Yes. Pause campaigns at any time, and “not now” replies are snoozed and re-engaged later.' },
    { question: 'Can agencies run this for several brands?', answer: 'Yes. Agencies can run a separate workspace per client.' },
  ],
  related: ['saas', 'logistics', 'manufacturing'],
  cta: { title: 'Reach brands at the right moment', description: 'See Nova write for an e-commerce vendor in a demo.' },
}
