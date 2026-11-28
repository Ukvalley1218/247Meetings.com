/**
 * SAMPLE content (WEBSITE_SPEC.md §13–14): people and companies below are fictional.
 * Replace with real, approved quotes and logos before launch. Items keep
 * `placeholder: true` so they stay flagged until then.
 */
export const testimonials = [
  {
    quote:
      'We used to lose warm replies in someone’s inbox. Now every reply gets an answer within minutes, and the meeting is already on the right rep’s calendar.',
    name: 'Maya Chen',
    role: 'Head of Sales, Northfield Analytics',
    placeholder: true,
  },
  {
    quote:
      'I’m a solo founder with no SDR. Nova books my first calls every week, and I still approve the opening email of each sequence myself.',
    name: 'Daniel Okafor',
    role: 'Founder, Ledgerline',
    placeholder: true,
  },
  {
    quote:
      'The auto-brake paused a mailbox before our bounce rate became a problem. That is what made IT comfortable letting an AI send from our domain.',
    name: 'Priya Raman',
    role: 'RevOps Lead, Brightway Logistics',
    placeholder: true,
  },
]

/** SAMPLE customer wordmarks (fictional companies). */
export const customerLogos = [
  'Northfield',
  'Ledgerline',
  'Brightway',
  'Kestrel Labs',
  'Orbitly',
  'Fernhill & Co',
].map((name) => ({ name, placeholder: true }))
