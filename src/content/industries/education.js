import { GraduationCap } from 'lucide-react'

/** P055 · /industries/education · template T5 · fictional sample company "Lessonvine" · no student data */
export default {
  slug: 'education',
  icon: GraduationCap,
  meta: {
    title: 'Cold email for edtech and education vendors | 247Meetings',
    description:
      'Outbound to schools, colleges and universities: respectful emails to education leaders, follow-up around term dates, and meetings booked automatically.',
  },
  hero: {
    eyebrow: 'For education',
    title: 'Outbound to schools, colleges and universities',
    description:
      'Education buyers work to term dates and budget cycles. Nova writes respectful emails to school and university leaders, follows up at the right time of year, and books calls when they can actually meet.',
    pains: ['Buying windows tied to the academic year', 'Many stakeholders per decision', 'Busy staff with little time for vendors'],
    visual: 'activity',
  },
  personas: {
    title: 'Two buyers an education vendor might target',
    description: 'Example personas for a company selling lesson-planning software. Staff only, never students.',
    items: [
      {
        title: 'Head of Teaching and Learning',
        company: 'Secondary school or school group',
        pain: 'Teachers spending evenings on planning and admin.',
        tone: 'Warm and respectful of teachers’ time.',
        angle: 'Hours back for teachers each week.',
      },
      {
        title: 'Director of Digital Learning',
        company: 'College or university',
        pain: 'Too many tools and low adoption.',
        tone: 'Measured and evidence-minded.',
        angle: 'Fewer tools and better adoption, with a clear pilot plan.',
      },
    ],
  },
  thread: {
    title: 'A sample education thread',
    description: 'Written by Nova for the Head of Teaching and Learning persona. Names are fictional.',
    subject: 'Planning time for your teachers next term',
    email: {
      from: 'Owen at Lessonvine',
      to: 'Grace T., Head of Teaching and Learning',
      body: [
        'Hi Grace,',
        'Many schools are looking at how to give teachers planning time back before next term. Lessonvine helps departments share and adapt lesson plans in one place.',
        'Would a short call before the end of term be useful?',
        'Owen',
      ],
    },
    reply: { from: 'Grace T.', body: 'Yes, but not until exams are over. The first week of the holidays would work.' },
    nova: {
      from: 'Owen at Lessonvine',
      body: ['Understood, Grace. Here are a few times in the first week of the holidays (your time zone):'],
      slots: ['Mon 10:00', 'Tue 13:30', 'Wed 11:00'],
      close: 'Pick one and I will send a Google Meet invite.',
    },
    outcome: 'Classified as Interested · booked Tue 13:30 with Owen · Google Meet link sent',
    notes: [
      { title: 'Fits the school year', text: 'It is timed around next term, when decisions are made.' },
      { title: 'Respects exams', text: 'Grace asked for after exams, so Nova offered that week.' },
      { title: 'Teacher-first benefit', text: 'Time back for teachers, not software features.' },
      { title: 'No student data', text: 'Nothing about individual students appears anywhere.' },
    ],
  },
  plays: {
    title: 'Three plays that work in education',
    items: [
      { title: 'Plan around term dates', text: 'Launch campaigns ahead of budget and planning windows; snooze replies during exams.' },
      { title: 'Reach the whole group', text: 'Separate personas for teaching leads, IT and finance in the same institution.' },
      { title: 'Offer a pilot', text: 'Make the first ask a small pilot, which is easier to approve.' },
    ],
  },
  compliance: {
    title: 'Compliance notes for education outreach',
    points: [
      'Email staff at their work addresses only; never contact students.',
      'Keep student data out of your outreach and lead lists. Laws such as FERPA in the US protect student records.',
      'Public institutions may have procurement rules; do not imply a purchase can skip them.',
      'Every email includes an unsubscribe link and your postal address.',
    ],
    note: 'General information, not legal advice.',
  },
  faqs: [
    { question: 'Can campaigns follow the academic calendar?', answer: 'Yes. Launch and pause campaigns around term dates, and snoozed replies are re-engaged later.' },
    { question: 'Can we contact several people at one school?', answer: 'Yes, with separate personas for each role, so every email fits its reader.' },
    { question: 'Is any student data used?', answer: 'No. Import staff contacts only, and keep student information out of 247Meetings.' },
  ],
  related: ['healthcare', 'saas', 'consulting'],
  cta: { title: 'Reach education buyers at the right time', description: 'See Nova write for an education vendor in a demo.' },
}
