import { Activity, Building2, Lock, Users } from 'lucide-react'

/** P046 · /solutions/enterprise · template T4 · angle: roles, 2FA, security, SLAs */
export default {
  slug: 'enterprise',
  meta: {
    title: 'Enterprise AI outbound with roles and 2FA | 247Meetings',
    description:
      'Roles and permissions, two-factor authentication, narrow Google Workspace scopes, admin-only safety controls and an audit trail of every AI action.',
  },
  hero: {
    eyebrow: 'For enterprise',
    description:
      'Large teams need more than good emails. 247Meetings gives you a permission matrix, two-factor authentication, narrowly scoped Google access, admin-only safety controls and a record of every action the AI takes.',
    pains: ['Security reviews for every new tool', 'Too many people with admin rights', 'No audit trail for AI actions'],
    visual: 'team',
  },
  beforeAfter: {
    title: 'AI outbound that passes review',
    description: 'Security, legal and IT will ask hard questions. Here are the answers built into the product.',
    before: {
      title: 'Typical AI sales tools',
      points: [
        'Broad access to mailboxes and data',
        'Everyone can change everything',
        'Passwords as the only protection',
        'No record of what the AI sent or why',
      ],
    },
    after: {
      title: '247Meetings for enterprise',
      points: [
        'Four narrow Google Workspace scopes',
        'Roles and a permission matrix',
        'Two-factor authentication with backup codes',
        'Every agent action logged',
      ],
    },
  },
  workflows: {
    title: 'Four workflows enterprise teams rely on',
    description: 'What triggers each one, what Nova does, and what stays with your admins.',
    items: [
      {
        icon: Building2,
        title: 'Approve access centrally',
        text: 'IT grants Google Workspace access once, in Google Admin, with four listed scopes.',
        steps: [
          { who: 'trigger', text: 'Your Workspace admin grants delegation' },
          { who: 'nova', text: 'Uses only the four scopes granted' },
          { who: 'you', text: 'Review or revoke access in Google Admin' },
        ],
      },
      {
        icon: Users,
        title: 'Give each person the right role',
        text: 'Permissions decide who launches, approves and changes settings.',
        steps: [
          { who: 'trigger', text: 'A new teammate is invited' },
          { who: 'nova', text: 'Applies the permissions of their role' },
          { who: 'you', text: 'Adjust roles as responsibilities change' },
        ],
      },
      {
        icon: Lock,
        title: 'Keep safety controls with admins',
        text: 'Autonomy levels and the auto-brake are restricted to the right people.',
        steps: [
          { who: 'trigger', text: 'Someone wants more automation' },
          { who: 'nova', text: 'Only allows the change for permitted roles' },
          { who: 'you', text: 'Decide, with every change recorded' },
        ],
      },
      {
        icon: Activity,
        title: 'Audit what the AI did',
        text: 'Every email, classification, handoff and booking is in the activity feed.',
        steps: [
          { who: 'trigger', text: 'A compliance or security question' },
          { who: 'nova', text: 'Has the action, time and reason logged' },
          { who: 'you', text: 'Answer with the record, not a guess' },
        ],
      },
    ],
  },
  recommended: ['team-roles', 'autonomy-levels', 'incidents-auto-brake'],
  quote: {
    text: 'Our security review was short because the answers were already there: four scopes, roles, 2FA and a log of every action.',
    name: 'Sofia Laurent',
    role: 'VP Sales Operations, Northfield Analytics',
    placeholder: true,
  },
  faqs: [
    {
      question: 'Do you offer SLAs?',
      answer: 'Service levels for enterprise customers are agreed with our team. Contact sales to discuss your requirements.',
    },
    {
      question: 'Do you support single sign-on (SSO)?',
      answer: 'SSO is not part of the product today. Logins are protected with two-factor authentication and backup codes. Tell us if SSO is a requirement for you.',
    },
    {
      question: 'Can you help with our security review?',
      answer: 'Yes. Start with our security and trust pages, then contact us for questionnaires and documentation.',
    },
    {
      question: 'Where is our data stored?',
      answer: 'Data location and subprocessors are listed in our trust center.',
    },
  ],
  cta: { title: 'Bring 247Meetings to your security review', description: 'Talk to our team about roles, access and service levels.' },
}
