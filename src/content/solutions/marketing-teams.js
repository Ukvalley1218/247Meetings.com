import { CalendarCheck, Repeat, Upload, UserRound } from 'lucide-react'

/** P045 · /solutions/marketing-teams · template T4 · angle: event and webinar follow-up */
export default {
  slug: 'marketing-teams',
  meta: {
    title: 'Event and webinar follow-up for marketing | 247Meetings',
    description:
      'Turn event and webinar lists into booked meetings. Nova writes personal follow-ups, answers replies and books calls for sales while interest is fresh.',
  },
  hero: {
    eyebrow: 'For marketing teams',
    description:
      'Events and webinars create interest that fades within days. Nova follows up with every attendee personally, answers their replies and books meetings for sales before the moment passes.',
    pains: ['Event lists that sit untouched for a week', 'Generic “thanks for attending” blasts', 'Leads passed to sales with no context'],
    visual: 'sequence',
  },
  beforeAfter: {
    title: 'From attendee list to sales meeting',
    description: 'The follow-up after an event matters more than the event. It is also the step that usually slips.',
    before: {
      title: 'Event follow-up today',
      points: [
        'Lists uploaded days after the event',
        'One newsletter-style email to everyone',
        'Replies landing in a marketing inbox',
        'Sales asked to “follow up” with no context',
      ],
    },
    after: {
      title: 'Event follow-up with Nova',
      points: [
        'Lists imported and verified the same day',
        'Personal emails that mention the event',
        'Replies answered and meetings booked',
        'Booked meetings land on sales calendars',
      ],
    },
  },
  workflows: {
    title: 'Four workflows marketing teams hand to Nova',
    description: 'What triggers each one, what Nova does, and what stays with you.',
    items: [
      {
        icon: Upload,
        title: 'Import the attendee list',
        text: 'Badge scans and registration exports become verified leads.',
        steps: [
          { who: 'trigger', text: 'The event or webinar ends' },
          { who: 'nova', text: 'Maps and verifies the CSV, removes opt-outs' },
          { who: 'you', text: 'Pick the campaign and persona' },
        ],
      },
      {
        icon: Repeat,
        title: 'Follow up while interest is fresh',
        text: 'Each email references the event and the attendee’s role.',
        steps: [
          { who: 'trigger', text: 'The campaign launches' },
          { who: 'nova', text: 'Sends personal follow-ups and stops on reply' },
          { who: 'you', text: 'Approve first emails if you want' },
        ],
      },
      {
        icon: CalendarCheck,
        title: 'Book meetings for sales',
        text: 'Interested attendees go straight to a sales calendar.',
        steps: [
          { who: 'trigger', text: 'An attendee replies with interest' },
          { who: 'nova', text: 'Books a call on the routed rep’s calendar' },
          { who: 'you', text: 'Report meetings sourced from the event' },
        ],
      },
      {
        icon: UserRound,
        title: 'Hand questions to the right person',
        text: 'Pricing and call requests reach a person, with the thread attached.',
        steps: [
          { who: 'trigger', text: 'An attendee asks something sensitive' },
          { who: 'nova', text: 'Hands the thread off instead of answering' },
          { who: 'you', text: 'Route it to sales or answer it yourself' },
        ],
      },
    ],
  },
  recommended: ['lead-import', 'follow-up-sequences', 'calendar-routing'],
  quote: {
    text: 'Our webinar lists used to go cold before anyone emailed them. Now follow-ups go out the next morning, and sales sees the meetings on their calendars.',
    name: 'Jonas Weber',
    role: 'Head of Demand Generation, Orbitly',
    placeholder: true,
  },
  faqs: [
    {
      question: 'Can the emails mention the specific event?',
      answer: 'Yes. Describe the event in the campaign’s persona or product details, and Nova writes follow-ups that reference it.',
    },
    {
      question: 'Is this a replacement for our email marketing tool?',
      answer: 'No. Newsletters and nurture stay where they are. Nova handles one-to-one follow-up that aims for a meeting.',
    },
    {
      question: 'Who do the booked meetings go to?',
      answer: 'To your sales reps, using calendar routing: round robin, weighted, soonest available or by owner.',
    },
    {
      question: 'Can we measure meetings per event?',
      answer: 'Yes. Run each event as its own campaign and compare meetings booked on the dashboard.',
    },
  ],
  cta: { title: 'Turn your next event into meetings', description: 'Bring an attendee list to the demo and see the follow-up Nova would send.' },
}
