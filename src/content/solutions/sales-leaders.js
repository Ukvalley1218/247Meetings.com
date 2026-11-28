import { LayoutDashboard, Route, ShieldCheck, SlidersHorizontal } from 'lucide-react'

/** P041 · /solutions/sales-leaders · template T4 · angle: predictable pipeline + control levels */
export default {
  slug: 'sales-leaders',
  meta: {
    title: 'Pipeline and control for sales leaders | 247Meetings',
    description:
      'A steadier flow of booked meetings, with autonomy levels that decide how much the AI does alone and a dashboard of every action it takes.',
  },
  hero: {
    eyebrow: 'For sales leaders',
    description:
      'You need meetings on the calendar every week, and you need to know how they got there. Nova runs outbound the same way every day, and autonomy levels let you decide exactly how much it does without a person checking.',
    pains: ['Pipeline swings from week to week', 'No view of what reps actually sent', 'Worried about AI on the company domain'],
    visual: 'dashboard',
  },
  beforeAfter: {
    title: 'Consistency you can manage',
    description: 'Outbound gets uneven when it depends on who had a busy week. A system does the same work every day.',
    before: {
      title: 'Outbound today',
      points: [
        'Activity depends on each rep’s week',
        'Follow-up discipline varies by person',
        'Reporting stops at opens and clicks',
        'AI tools are all or nothing',
      ],
    },
    after: {
      title: 'Outbound with Nova',
      points: [
        'The same cadence, every day, every lead',
        'Follow-ups always sent, always stopped on reply',
        'Meetings booked as the headline number',
        'Four autonomy levels you control',
      ],
    },
  },
  workflows: {
    title: 'Four workflows sales leaders rely on',
    description: 'What triggers each one, what Nova does, and what stays with you.',
    items: [
      {
        icon: SlidersHorizontal,
        title: 'Roll out AI at your pace',
        text: 'Start with every email reviewed, then hand over more as results come in.',
        steps: [
          { who: 'trigger', text: 'A new campaign launches at Level 1' },
          { who: 'nova', text: 'Drafts every email for review' },
          { who: 'you', text: 'Raise the level when drafts are consistently right' },
        ],
      },
      {
        icon: Route,
        title: 'Share meetings fairly',
        text: 'Meetings land with the right rep, without anyone overloaded.',
        steps: [
          { who: 'trigger', text: 'A lead accepts a time' },
          { who: 'nova', text: 'Routes by your rules and weekly caps' },
          { who: 'you', text: 'Adjust weights as the team changes' },
        ],
      },
      {
        icon: LayoutDashboard,
        title: 'Review the week in minutes',
        text: 'One dashboard for sends, replies and meetings, per campaign and per rep.',
        steps: [
          { who: 'trigger', text: 'Your weekly pipeline review' },
          { who: 'nova', text: 'Has every action logged in the activity feed' },
          { who: 'you', text: 'Compare campaigns by meetings booked' },
        ],
      },
      {
        icon: ShieldCheck,
        title: 'Protect the brand',
        text: 'Guardrails stop problems before they reach customers or the domain.',
        steps: [
          { who: 'trigger', text: 'A legal threat or bounce spike' },
          { who: 'nova', text: 'Hands off the thread or applies the auto-brake' },
          { who: 'you', text: 'Review the incident and decide next steps' },
        ],
      },
    ],
  },
  recommended: ['autonomy-levels', 'analytics', 'calendar-routing'],
  quote: {
    text: 'What sold me was the control. We started with every email reviewed, and now I can see exactly what Nova did each day and what it booked.',
    name: 'Maya Chen',
    role: 'Head of Sales, Northfield Analytics',
    placeholder: true,
  },
  faqs: [
    {
      question: 'Can you guarantee a number of meetings?',
      answer: 'No, and nobody honestly can. Results depend on your offer, list and market. What Nova guarantees is consistency: every follow-up sent and every reply handled.',
    },
    {
      question: 'How do I keep control over what the AI says?',
      answer: 'Through autonomy levels, personas that set tone and topics to avoid, and the approval queue. Sensitive replies always go to a person.',
    },
    {
      question: 'Who can change the autonomy level?',
      answer: 'Only people whose role allows it, typically owners and admins.',
    },
    {
      question: 'Does it report into our CRM?',
      answer: 'You can connect HubSpot, Salesforce or Pipedrive today. Pushing meetings and activity into the CRM is coming soon.',
    },
  ],
  cta: { title: 'More pipeline, with the controls you need', description: 'See the dashboard and autonomy levels in a 30-minute demo.' },
}
