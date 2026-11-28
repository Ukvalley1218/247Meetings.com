import { site } from './site'

/**
 * PLACEHOLDER pricing (WEBSITE_SPEC.md §10, §17.2): plan names, prices and
 * limits are TBD by the founder. Edit this file only; no JSX changes needed.
 */
export const pricingIntro = {
  title: 'Simple pricing that scales with meetings, not seats',
  description: 'Every plan includes the full loop: drafting, follow-ups, reply handling and booking.',
  annualNote: 'Save about 20% with annual billing',
}

export const plans = [
  {
    id: 'starter',
    /** Sending mailboxes included (drives the mailbox slider on /pricing). */
    mailboxes: 1,
    name: 'Starter',
    pitch: 'For founders testing outbound.',
    price: { monthly: 99, annual: 79 },
    cta: { label: 'Start free', href: site.startFreeUrl },
    features: [
      '1 sending mailbox',
      'AI drafting and follow-ups',
      'Reply classification',
      'Auto-booking on Google Calendar',
      'Deliverability guardrails',
    ],
    placeholder: true,
  },
  {
    id: 'growth',
    /** Sending mailboxes included (drives the mailbox slider on /pricing). */
    mailboxes: 5,
    name: 'Growth',
    pitch: 'For small sales teams.',
    price: { monthly: 249, annual: 199 },
    cta: { label: 'Start free', href: site.startFreeUrl },
    featured: true,
    features: [
      'Up to 5 sending mailboxes',
      'Everything in Starter',
      'Calendar routing across reps',
      'All four autonomy levels',
      'Team roles and invites',
    ],
    placeholder: true,
  },
  {
    id: 'scale',
    /** Sending mailboxes included (drives the mailbox slider on /pricing). */
    mailboxes: 15,
    name: 'Scale',
    pitch: 'For SDR teams and agencies.',
    price: { monthly: 499, annual: 399 },
    cta: { label: 'Start free', href: site.startFreeUrl },
    features: [
      'Up to 15 sending mailboxes',
      'Everything in Growth',
      'Multiple workspaces',
      'Yearly reporting',
      'Priority support',
    ],
    placeholder: true,
  },
  {
    id: 'enterprise',
    /** Sending mailboxes included (drives the mailbox slider on /pricing). */
    mailboxes: Infinity,
    name: 'Enterprise',
    pitch: 'For large teams with security reviews.',
    price: null,
    cta: { label: 'Contact sales', href: '/contact' },
    features: [
      'Custom mailbox volume',
      'Everything in Scale',
      'Enforced 2FA and custom roles',
      'Security review support',
      'Dedicated onboarding',
    ],
    placeholder: true,
  },
]

/** Feature matrix. Values: true / false / string. Order matches `plans`. */
export const featureMatrix = [
  {
    group: 'Sending',
    rows: [
      { label: 'Sending mailboxes', values: ['1', 'Up to 5', 'Up to 15', 'Custom'] },
      { label: 'AI email drafting', values: [true, true, true, true] },
      { label: 'Follow-up sequences', values: [true, true, true, true] },
      { label: 'Local send windows', values: [true, true, true, true] },
    ],
  },
  {
    group: 'Replies and booking',
    rows: [
      { label: 'Reply classification (9 types)', values: [true, true, true, true] },
      { label: 'Auto-booking with Meet link', values: [true, true, true, true] },
      { label: 'Calendar routing', values: [false, true, true, true] },
      { label: 'No-show follow-up', values: [true, true, true, true] },
    ],
  },
  {
    group: 'Control and safety',
    rows: [
      { label: 'Autonomy levels', values: ['Levels 1–2', 'Levels 1–4', 'Levels 1–4', 'Levels 1–4'] },
      { label: 'Auto-brake and DNS checks', values: [true, true, true, true] },
      { label: 'Team roles and invites', values: [false, true, true, true] },
      { label: 'Enforced 2FA', values: [false, false, true, true] },
    ],
  },
]

/** Words on the /pricing page around the plans (translated in content/i18n/locales/<lang>/pricing.js). */
export const pricingPage = {
  meta: {
    title: 'Pricing | 247Meetings',
    description: 'Plans that scale with sending mailboxes, not seats. Every plan includes drafting, follow-ups, reply handling and booking.',
  },
  breadcrumb: 'Pricing',
  plansHeading: 'Plans',
  slider: {
    question: 'How many sending mailboxes do you need?',
    bestFit: 'Best fit:',
    customSuffix: ', with custom mailbox volume',
    ariaOne: '{count} mailbox: {plan} plan',
    ariaMany: '{count} mailboxes: {plan} plan',
  },
  billing: { label: 'Billing period', monthly: 'Monthly', annual: 'Annual' },
  includedTitle: 'Included in every plan',
  included: ['Drafting and follow-ups', 'Every reply handled', 'Meetings booked', 'Deliverability guardrails'],
  card: {
    recommended: 'Recommended',
    perMonth: '/ month',
    custom: 'Custom',
    billedYearly: ', billed yearly',
    fitsOne: 'Fits your {count} mailbox',
    fitsMany: 'Fits your {count} mailboxes',
    perMailbox: '≈ ${price} per mailbox / month',
  },
  matrix: {
    eyebrow: 'Compare plans',
    title: 'Everything in each plan',
    swipe: 'Swipe the table sideways to see every plan →',
    caption: 'Feature comparison across plans',
    feature: 'Feature',
    included: 'Included',
    notIncluded: 'Not included',
  },
  enterprise: {
    title: 'Enterprise and agencies',
    text: 'Custom mailbox volume, enforced 2FA, custom roles and help with your security review.',
    cta: 'Contact sales',
  },
  roi: {
    title: 'Work out your return',
    text: 'Compare the cost per meeting with an SDR hire using your own numbers.',
    cta: 'Open the ROI calculator',
  },
  faqTitle: 'Pricing questions',
}
