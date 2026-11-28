import { Users } from 'lucide-react'

/** P023 · /features/team-roles · keyword: sales team permissions */
export default {
  slug: 'team-roles',
  icon: Users,
  meta: {
    title: 'Sales team roles, permissions and 2FA | 247Meetings',
    description:
      'Invite your team, set roles with a permission matrix, and protect every login with two-factor authentication and backup codes.',
  },
  hero: {
    description:
      'Bring your whole team in without handing everyone the keys. Roles decide who can launch campaigns, approve drafts or change autonomy, and two-factor authentication protects every login.',
    visual: 'team',
  },
  problem: {
    title: 'Outbound touches your domain. Access should be deliberate.',
    description: 'When everyone shares one login, anyone can raise the autonomy level or connect a new mailbox.',
    before: {
      title: 'Shared access',
      points: [
        'One login passed around the team',
        'Anyone can change sending settings',
        'No idea who approved which email',
        'Passwords the only protection',
      ],
    },
    after: {
      title: 'With roles and 2FA',
      points: [
        'Each person invited with their own login',
        'A permission matrix per role',
        'Approvals and changes tied to a person',
        'Two-factor authentication with backup codes',
      ],
    },
  },
  benefitsTitle: 'The right access for each person',
  benefits: [
    {
      eyebrow: 'Roles',
      title: 'A permission matrix you can read',
      text: 'Roles map to clear permissions: launching campaigns, approving drafts, changing the autonomy level, connecting mailboxes, inviting teammates.',
      bullets: ['Role-based permissions', 'Sensible defaults', 'Invites by email'],
      link: { label: 'More about approvals', href: '/features/approvals' },
      visual: 'approvals',
    },
    {
      eyebrow: 'Control',
      title: 'Sensitive settings stay with admins',
      text: 'Changing the autonomy level or releasing the auto-brake can be limited to the people who should own those decisions.',
      bullets: ['Autonomy changes restricted', 'Brake release restricted', 'Mailbox connections restricted'],
      link: { label: 'More about autonomy levels', href: '/features/autonomy-levels' },
      visual: 'autonomy',
    },
    {
      eyebrow: 'Security',
      title: 'Two-factor authentication',
      text: 'Protect logins with an authenticator app (TOTP), and keep backup codes for when a phone is lost. Every action is tied to the person who took it.',
      bullets: ['Authenticator app (TOTP)', 'Backup codes', 'Actions tied to people'],
      visual: 'activity',
    },
  ],
  steps: {
    title: 'Setting up your team',
    items: [
      { title: 'Invite', text: 'Send invites to teammates by email.' },
      { title: 'Assign roles', text: 'Choose what each person can do.' },
      { title: 'Turn on 2FA', text: 'Protect each login with an authenticator app.' },
      { title: 'Work together', text: 'Approvals and handoffs go to the right people.' },
    ],
  },
  faqs: [
    {
      question: 'Do I pay per seat?',
      answer: 'Plans are based on sending mailboxes rather than seats, so you can invite the whole team. See the pricing page for current details.',
    },
    {
      question: 'Which 2FA methods are supported?',
      answer: 'Authenticator apps using TOTP, with backup codes. SMS codes are not offered.',
    },
    {
      question: 'Can agencies give clients limited access?',
      answer: 'Agencies can run separate workspaces per client with the company switcher, and choose roles for anyone they invite.',
    },
    {
      question: 'Is every action tied to a person?',
      answer: 'Yes. Approvals, setting changes and handoff actions are recorded against the person who made them.',
    },
  ],
  related: ['approvals', 'autonomy-levels', 'human-handoff'],
  cta: { title: 'Bring your team, keep control', description: 'See roles and permissions in a 30-minute demo.' },
}
