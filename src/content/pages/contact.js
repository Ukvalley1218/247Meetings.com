/** P006 · /contact · page and form text (translated in content/i18n/locales/<lang>/pages/contact.js). */
export const contactPage = {
  meta: {
    title: 'Contact | 247Meetings',
    description: 'Questions about 247Meetings, security, partnerships or press? Send us a message.',
  },
  breadcrumb: 'Contact',
  title: 'Talk to us',
  description: 'Questions about the product, security or partnerships? Send a message and a person will reply.',
  shortcuts: [
    { title: 'Want to see the product?', text: 'Book a 30-minute demo instead.', link: 'Book a demo' },
    { title: 'Security review?', text: 'Start with our security overview.', link: 'Read about security' },
    { title: 'Already a customer?', text: 'Setup guides live in the docs.', link: 'Open the docs' },
  ],
  form: {
    name: 'Name',
    email: 'Email',
    topic: 'Topic',
    /** Shown in the list; the submitted value stays the English topic. */
    topics: ['Sales question', 'Product support', 'Partnerships', 'Security & compliance', 'Press', 'Something else'],
    message: 'Message',
    privacyNote: 'We use your details only to reply to you. See our',
    privacy: 'privacy policy',
    submit: 'Send message',
    sending: 'Sending…',
    error: 'We couldn’t send your message. Please check your connection and try again.',
  },
}
