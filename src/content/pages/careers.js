import { Eye, Handshake, MessageSquareText, ShieldCheck } from 'lucide-react'

/**
 * P093 · /careers · template T14
 * SAMPLE: open roles, locations and benefits are placeholders until the team provides them.
 */
export const careersPage = {
  meta: {
    title: 'Careers at 247Meetings',
    description:
      'Help build Nova, the AI agent that runs outbound from first email to booked meeting. See how we work and our open roles.',
  },
  hero: {
    eyebrow: 'Careers',
    title: 'Help us build the agent that books the meetings',
    description:
      'We are building Nova, an AI agent trusted to send from real company domains. That takes careful engineering, honest product decisions and people who care about getting the details right.',
  },
  values: {
    eyebrow: 'How we work',
    title: 'What we care about',
    items: [
      { icon: Handshake, title: 'Customers stay in control', text: 'We build for trust: autonomy levels, handoffs and clear settings over magic.' },
      { icon: ShieldCheck, title: 'Safety before scale', text: 'We would rather stop sending than damage a customer’s domain.' },
      { icon: Eye, title: 'Work in the open', text: 'Decisions are written down and shared, just like every action Nova takes.' },
      { icon: MessageSquareText, title: 'Plain words', text: 'No hype, inside or outside the company.' },
    ],
  },
  benefits: {
    title: 'Benefits',
    placeholder: true,
    items: ['Remote-friendly team', 'Flexible working hours', 'Learning and conference budget', 'Modern equipment', 'Paid time off', 'Equity for early team members'],
  },
  roles: {
    title: 'Open roles',
    placeholder: true,
    items: [
      { title: 'Senior Frontend Engineer', team: 'Engineering', location: 'Remote', type: 'Full-time' },
      { title: 'Backend Engineer, Email Infrastructure', team: 'Engineering', location: 'Remote', type: 'Full-time' },
      { title: 'Customer Success Manager', team: 'Customer Success', location: 'Remote', type: 'Full-time' },
    ],
    empty: 'Do not see the right role? Tell us what you would bring.',
  },
  cta: { title: 'Curious what we are building?', description: 'See Nova in action before you apply.' },
  labels: {
    home: 'Home',
    careers: 'Careers',
    seeRoles: 'See open roles',
    aboutUs: 'About us',
    getInTouch: 'Get in touch',
  },
}
