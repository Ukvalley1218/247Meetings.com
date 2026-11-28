/** P007 · /demo · page and form text (translated in content/i18n/locales/<lang>/pages/demo.js). */
export const demoPage = {
  meta: {
    title: 'Book a demo | 247Meetings',
    description: 'See Nova book a meeting live: first email, reply handling and calendar booking in a 30-minute demo.',
  },
  breadcrumb: 'Book a demo',
  title: 'See Nova book a meeting live',
  intro: 'Tell us a little about what you sell. We will tailor the demo to your market and personas.',
  expectations: [
    { title: 'The full loop, live', text: 'Watch Nova send, read a reply and book a meeting on a real calendar.' },
    { title: 'Your domain, checked', text: 'We look at your SPF, DKIM and DMARC setup together and flag any gaps.' },
    { title: '30 minutes, no pressure', text: 'Bring your questions. Leave with a plan, whether or not you sign up.' },
  ],
  panel: {
    length: '30-minute demo',
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    heading: 'Request your demo',
    reply: 'We reply within one business day.',
  },
  /** What happens after the form, as clock-style steps (only claims made elsewhere on the site). */
  nextLabel: 'What happens next',
  nextSteps: [
    { when: 'Now', what: 'You send the request' },
    { when: 'Within 1 business day', what: 'We email you to pick a time' },
    { when: '30 min', what: 'Live demo on Google Meet' },
  ],
  form: {
    name: 'Full name',
    email: 'Work email',
    emailWarning: 'Looks like a personal address. A work email helps us prepare your demo.',
    company: 'Company',
    companySize: 'Company size',
    offer: 'What do you sell?',
    offerPlaceholder: 'e.g. Accounting software for mid-size fintech companies',
    consent: 'I agree that 247Meetings may contact me about this request. See our',
    privacy: 'privacy policy',
    submit: 'Book my demo',
    sending: 'Sending…',
    error: 'We couldn’t send your request. Please check your connection and try again.',
  },
}
