/**
 * HOME PAGE · ENGLISH SOURCE TEXT FOR TRANSLATORS
 *
 * Every piece of text the home page shows lives here, grouped by section in page order.
 * Other languages live next to this file in es.js, de.js, fr.js and hi.js, with the same shape.
 * Objects merge by key and arrays by position, so a translation may be partial: any missing
 * (or empty) string falls back to the English below. Keep array items in the same order.
 *
 * Rules for translators:
 * - Product names stay untranslated: 247Meetings, Nova, Google Workspace, Google Calendar, Google Meet.
 * - Keep {placeholders} such as {n}, {city} or {limit} exactly as written; move them where your grammar needs them.
 * - Icons, links, colours, ids, times and percentages live in the code, not here.
 * - Not on this page: the navigation, hero title/description, intro film lines, CTA band title and
 *   footer (src/content/i18n/messages.js), and the product screen mock-ups (they show the real app, in English).
 */
export default {
  /** Short weekday names, Monday first. Used in the example times ("Tue 10:00"). */
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],

  /** Opening animation overlay. */
  intro: {
    ariaLabel: 'Intro animation',
  },

  /** Hero globe (right side of the hero). */
  globe: {
    srDescription: 'Nova sends each email at 09:42 in the lead’s own time zone, then reads the replies and books the meeting.',
    timeCaption: 'in every lead’s time zone',
    legend: ['Email sent at 09:42 local', 'Reply read', 'Meeting booked'],
    /** City labels on the globe. City names stay in English. */
    labels: {
      sent: '{city} · {time} · sent',
      replied: '{city} · replied',
      booked: '{city} · Meeting booked',
      bookedAt: 'Meeting booked · {city} · {slot}',
    },
  },

  logoStrip: {
    ariaLabel: 'Customers',
    title: 'Teams booking meetings with Nova',
  },

  /** "One lead, one day" scroll story. Dana R. is an example lead. */
  story: {
    eyebrow: 'Example · one lead',
    title: 'One lead, one day',
    description:
      'Follow one example lead, Dana R., from Nova’s first email to a meeting on your rep’s calendar. Every time is in her time zone.',
    leadRole: 'VP Finance',
    email: {
      subject: 'A quicker month-end close?',
      lines: ['Hi Dana, I lead a small team that helps finance leaders shorten the close.', 'Would a 20-minute call next week be useful?'],
    },
    reply: 'Looks relevant. Could we talk next week?',
    /** Shown in the reply-type chip as it cycles, in this order; it lands on the last one (Interested). */
    replyTypes: ['Objection', 'Not now', 'Out of office', 'Opt-out', 'Call me', 'Forwarded', 'Interested'],
    booked: 'Google Meet link sent · reminders 24h and 1h',
    beats: [
      {
        label: 'Compose',
        title: 'Nova writes the first email',
        text: 'Written from your company profile, product and persona, plus what Nova knows about Dana, then checked for spam triggers.',
        detail:
          'Example email to Dana R., VP Finance. Subject: A quicker month-end close? Hi Dana, I lead a small team that helps finance leaders shorten the close. Would a 20-minute call next week be useful?',
      },
      {
        label: 'Sent',
        title: 'Sent from your own mailbox',
        text: 'It goes out from your Google Workspace mailbox at 09:42 in Dana’s time zone, inside the weekday 9:00 to 17:00 sending window.',
      },
      {
        label: 'Reply',
        title: 'Dana replies',
        text: 'The reply is matched to her lead and thread, and the remaining follow-ups in her sequence stop.',
        detail: 'Her reply: “Looks relevant. Could we talk next week?”',
      },
      {
        label: 'Classified',
        title: 'Read and typed: Interested',
        text: 'Nova sorts every reply into one of nine types, each with its own action. You can reclassify any reply.',
        detail: 'Reply type: Interested.',
      },
      {
        label: 'Slots',
        title: 'Three times to meet',
        text: 'Nova answers in the same thread with real free slots from your rep’s Google Calendar.',
        detail: 'Proposed times: {slots}.',
      },
      {
        label: 'Booked',
        title: 'Meeting booked',
        text: 'Dana picks Tuesday at 10:00. The meeting lands on your rep’s calendar with a Google Meet link, and reminders go out 24 hours and 1 hour before.',
        detail: 'Google Meet link sent · reminders 24h and 1h.',
      },
    ],
    /** The plain list version (phones, reduced motion, before JavaScript). */
    list: {
      step: '{n}/{total} · {label}',
      typesIntro: 'Nine reply types. This one is:',
    },
    /** The pinned, scroll-driven version on large screens. */
    pinned: {
      example: 'Example',
      localTime: 'Dana’s local time',
      sendingWindow: 'Sending window, weekdays 09:00–17:00',
      step: '{n} of {total} · {label}',
      threadWith: 'Thread with Dana R., VP Finance',
      /** Status pill on the screen, one per beat. */
      status: ['Drafting', 'Sent', 'Reply in', 'Interested', 'Slots proposed', 'Booked'],
    },
    /** The small example screens beside each beat. */
    screen: {
      to: 'To',
      draftedBy: 'Drafted by Nova',
      subject: 'Subject:',
      spamChecked: 'Checked for spam triggers',
      send: 'Send',
      you: 'You',
      sentTo: 'To {name} · {day} {time} her time',
      sent: 'Sent',
      sentFrom: 'Sent from your Google Workspace mailbox',
      followUpScheduled: 'Follow-up 1 scheduled',
      followUpsStopped: 'Follow-ups stopped: Dana replied',
      replyType: 'Reply type',
      novaInThread: 'Nova, in the same thread',
      slotsMessage: 'Glad it’s useful, Dana. Any of these work?',
      repsCalendar: 'Rep’s calendar',
      nextWeek: 'next week',
    },
  },

  howItWorks: {
    eyebrow: 'How it works',
    title: 'Set it up once. Nova runs the rest.',
    description: 'Four steps from a connected inbox to meetings on your calendar.',
    /** Screen-reader prefix before each step title (keep the trailing space). */
    stepLabel: 'Step {n}: ',
    steps: [
      { title: 'Connect Google Workspace', text: 'Authorize once. Nova sends from your own mailboxes and reads replies in the same threads.' },
      { title: 'Describe who you sell to', text: 'Add your company profile, products and personas, then import leads with the CSV wizard.' },
      { title: 'Pick an autonomy level', text: 'Start by reviewing every email. Move to full auto when you trust the drafts.' },
      { title: 'Nova books the meetings', text: "Replies get answered, slots get proposed and meetings land on your reps' calendars." },
    ],
  },

  featureGrid: {
    eyebrow: 'Features',
    title: 'It does not stop at sending',
    description: 'Most tools send emails. Nova also handles the reply and books the meeting.',
    learnMore: 'Learn more',
    /** Screen-reader only, after "Learn more". */
    learnMoreAbout: 'about {title}',
    items: [
      {
        title: 'AI email drafting',
        text: 'Each email is written from your company profile, product, persona, the lead and the thread so far, then checked for spam triggers.',
      },
      {
        title: 'Follow-ups that stop on reply',
        text: 'Sequences with set timing send in the same "Re:" thread and stop the moment someone answers.',
      },
      {
        title: 'Every reply handled',
        text: 'Nova sorts replies into nine types, from interested to out-of-office to legal threat, and takes the right action for each.',
      },
      {
        title: 'Automatic booking',
        text: 'Free slots come from Google Calendar. Bookings include a Meet link, double-book protection and reminders.',
      },
      {
        title: 'Calendar routing',
        text: 'Send meetings to the right rep with round robin, weighted, sequential or soonest-available routing.',
      },
      {
        title: 'Deliverability guardrails',
        text: 'Ramp-up caps, DNS checks and an auto-brake on bounce and complaint rates protect your sending domain.',
      },
    ],
  },

  /** Live reply sorter. */
  replies: {
    eyebrow: 'Reply handling',
    title: 'Every reply, sorted and answered',
    description:
      'Nova reads every reply, sorts it into one of nine types and takes the right action: book, snooze, suppress or hand off to a person.',
    incoming: 'Incoming replies',
    example: 'Example',
    play: 'Play replies',
    pause: 'Pause replies',
    pausedWhileLooking: 'Paused while you look',
    reading: 'Nova is reading the reply',
    justSorted: 'Just sorted',
    nineTypes: 'Nine reply types',
    sorted: 'Sorted:',
    hint: 'Click any type to see how Nova handles it',
    exampleReply: 'Example reply',
    whatNovaDoes: 'What Nova does',
    /** The nine reply types: name, example reply, what Nova does, and a short action label. */
    types: [
      { name: 'Interested', example: '“Sounds useful, can we talk?”', action: 'Proposes meeting slots and books the meeting', short: 'slots sent' },
      { name: 'Objection', example: '“We already use a tool for this.”', action: 'Replies to the objection, within your playbook', short: 'answered' },
      { name: 'Not now', example: '“Maybe next quarter.”', action: 'Snoozes the lead and re-engages later', short: 'snoozed' },
      { name: 'Out of office', example: '“Back on the 14th.”', action: 'Pauses and resumes after the return date', short: 'paused until return' },
      { name: 'Opt-out', example: '“Please remove me.”', action: 'Suppresses the address immediately', short: 'suppressed' },
      { name: 'Legal threat', example: '“I will report this.”', action: 'Stops the thread and hands it to a person', short: 'handed to a person' },
      { name: 'Call me', example: '“Just give me a call.”', action: 'Hands the lead to a rep', short: 'handed to a rep' },
      { name: 'Forwarded', example: '“Adding my colleague Sam.”', action: 'Continues the conversation with the new contact', short: 'new contact picked up' },
      { name: 'Bounce', example: 'Delivery failure notice', action: 'Suppresses the address and counts it toward the auto-brake', short: 'suppressed, feeds auto-brake' },
    ],
    /** Example incoming replies (made up), in the order they arrive. */
    stream: [
      { from: 'Maya, Acme', text: 'Sounds useful, can we talk?' },
      { from: 'Out of office', text: 'I’m away until the 14th with limited access to email.' },
      { from: 'Jonas, Northwind', text: 'We already use a tool for this.' },
      { from: 'Priya, Helix', text: 'Maybe next quarter, budgets are set for now.' },
      { from: 'Leo, Brightpath', text: 'Please remove me from your list.' },
      { from: 'Mail Delivery System', text: 'Delivery failed: address not found.' },
      { from: 'Sara, Kinetic', text: 'Just give me a call tomorrow morning.' },
      { from: 'Tom, Orbital', text: 'Adding my colleague Sam, who owns this.' },
      { from: 'Dan, Vertex', text: 'Thursday works. What times do you have?' },
      { from: 'R. Hale', text: 'Email me again and I will report this.' },
      { from: 'Out of office', text: 'Back on Monday, I’ll reply then.' },
      { from: 'Ana, Lumen', text: 'Interesting. Send me a couple of times?' },
    ],
  },

  /** Product tour tabs (the screens themselves are product mock-ups and stay in English). */
  productTour: {
    eyebrow: 'Inside the product',
    title: 'See exactly what Nova is doing',
    description: 'Four screens your team will use every day.',
    tablistLabel: 'Product screens',
    tabs: [
      {
        label: 'Dashboard',
        title: 'See what Nova did today',
        text: 'Sends, replies, meetings and every agent action, in one place.',
        bullets: ['Campaign stats and a yearly report', 'Activity feed of every agent action', 'Meetings booked per campaign'],
        more: 'More about dashboard',
      },
      {
        label: 'Approvals',
        title: 'Approve, edit or reject in one click',
        text: 'At the lower autonomy levels, drafts wait here for you.',
        bullets: ['Edit a draft before you approve it', 'Bulk-approve a whole persona', 'Rejection reasons teach the AI'],
        more: 'More about approvals',
      },
      {
        label: 'Replies',
        title: 'Every reply sorted and answered',
        text: 'Each reply gets a type, and each type gets an action.',
        bullets: ['Nine reply types, one action each', 'Opt-outs suppressed automatically', 'Legal threats and "call me" go to a human'],
        more: 'More about replies',
      },
      {
        label: 'Bookings',
        title: 'Meetings on the right calendar',
        text: 'Booked from real availability, with no back-and-forth.',
        bullets: ['Slots from Google Calendar availability', 'Meet link plus 24h and 1h reminders', 'No-show follow-up'],
        more: 'More about bookings',
      },
    ],
  },

  /** Autonomy dial simulator. */
  autonomyDial: {
    eyebrow: 'Autonomy levels',
    title: 'You choose how much Nova does alone',
    description: 'Most teams start at Level 1, review a week of drafts, then move up one level at a time.',
    levels: [
      { title: 'Review every email', text: 'Nova drafts. You approve each email before it sends.', review: 'Every email', alone: 'Drafts and queues' },
      {
        title: 'Review first emails only',
        text: 'You approve the opening email. Follow-ups and replies send on their own.',
        review: 'First emails only',
        alone: 'Follow-ups and replies',
      },
      { title: 'Approved templates only', text: 'Nova sends freely, but only from templates you have signed off.', review: 'New templates', alone: 'Sends from approved templates' },
      { title: 'Full autopilot', text: 'Nova sends, replies and books on its own. Handoffs still come to you.', review: 'Handoffs only', alone: 'Sends, replies and books' },
    ],
    legend: 'Autonomy level',
    level: 'Level {n}',
    levelShort: 'L{n}',
    levelHeading: 'Level {n}: {title}',
    youReview: 'You review',
    novaAlone: 'Nova does alone',
    summary: 'In this example batch of {total}, {waiting} wait for your approval, {handoffs} goes to a person and {sent} are sent by Nova.',
    counters: { waiting: 'Waiting for you', sent: 'Sent by Nova', handoffs: 'Handed to a person' },
    example: 'Example',
    play: 'Play emails',
    pause: 'Pause emails',
    track: { nova: 'Nova', check: 'Approval check', sent: 'Sent' },
    waitingLane: 'Waiting for your approval',
    approveAll: 'Approve all',
    nothingWaiting: 'Nothing waiting. Nova sends these on its own.',
    more: 'and {n} more',
    handoffLane: 'Handed to a person',
    handoffNote: 'Call requests, legal threats and off-playbook pricing come to you at every level.',
    kinds: { first: 'First email', followup: 'Follow-up', reply: 'Reply', booking: 'Booking', handoff: 'Handoff' },
    routes: { approval: 'Needs approval', handoff: 'To a person', sent: 'Sends' },
    approvedTemplate: 'Approved template',
    newTemplate: 'New template',
    /** Subjects of the example emails, in stream order. */
    subjects: [
      'Idea for Acme’s outbound',
      'Re: Idea for Acme’s outbound',
      'Re: Sounds useful',
      'A question for Northwind',
      'Thursday 10:30 is booked',
      '“Just give me a call.”',
      'Re: A question for Northwind',
      'Re: We already use a tool',
    ],
  },

  deliverability: {
    eyebrow: 'Deliverability',
    title: 'Built to protect your domain',
    description: 'Nova sends from your real domain, so it is careful with it. Guardrails run on every mailbox, all the time.',
    items: [
      { title: 'Ramp-up schedules', text: 'New mailboxes start small and grow on a curve.' },
      { title: 'Auto-brake', text: 'Sending pauses if bounce or complaint rates cross your limit.' },
      { title: 'DNS checks', text: 'SPF, DKIM, DMARC and tracking records checked for you.' },
      { title: 'Suppression lists', text: 'Block single emails or whole domains with *@domain.' },
      { title: 'Local send windows', text: "Weekdays 9:00–17:00 in each lead's own time zone." },
      { title: 'Incidents', text: 'Problems open an incident with a timeline, so nothing slips.' },
    ],
    button: 'Check your domain for free',
  },

  /** Auto-brake simulator (inside the deliverability section). */
  autoBrake: {
    title: 'Auto-brake simulator',
    example: 'Example',
    play: 'Play graph',
    pause: 'Pause graph',
    paused: 'Paused',
    sending: 'Sending',
    sendsPerMinute: 'Sends per minute',
    bounceRate: 'Bounce rate',
    complaintRate: 'Complaint rate',
    overLimit: 'Over limit',
    underLimit: 'Under limit',
    limit: 'Limit {limit}%',
    /** Screen-reader value of the sliders. */
    valueOver: '{value} percent, at or over the {limit} percent limit',
    valueUnder: '{value} percent, under the {limit} percent limit',
    status: {
      normal: { title: 'Sending normally', text: 'Bounce and complaint rates are under the limits. Nova keeps sending.' },
      paused: { title: 'Auto-brake: sending paused', text: 'A limit was crossed, so this mailbox stopped sending and an incident was opened.' },
      recovered: { title: 'Auto-brake: still paused', text: 'Rates are back under the limits. Sending stays paused until an admin releases the brake.' },
    },
    release: 'Release brake (admin)',
    timeline: 'Incident timeline',
    noIncidents: 'No incidents. Limits are checked all the time.',
    /** Incident timeline messages. */
    log: {
      paused: 'Mailbox paused, incident opened and team told',
      bounceCause: 'Bounce rate {value}% crossed the {limit}% limit',
      complaintCause: 'Complaint rate {value}% crossed the {limit}% limit',
      backUnder: 'Rates back under the limits. Brake stays on until an admin releases it',
      released: 'Admin released the brake. Sending resumed, incident resolved',
    },
  },

  integrations: {
    eyebrow: 'Integrations',
    title: 'Works with the tools you already use',
    description: 'Google Workspace runs the sending and booking. CRMs and lead-data providers plug in around it.',
    seeAll: 'See all integrations',
    statuses: { available: 'Available', connect: 'Connect · sync coming', soon: 'Catalog · fetch coming' },
    /** In card order. Product names (Gmail, HubSpot…) stay as they are. */
    items: [
      { name: 'Gmail', text: 'Send and read replies from your own mailboxes.' },
      { name: 'Google Calendar', text: 'Find free slots and book with a Meet link.' },
      { name: 'Google Workspace', text: 'Domain-wide delegation with four narrow scopes.' },
      { name: 'HubSpot', text: 'Connect your portal today. Push sync is on the way.' },
      { name: 'Salesforce', text: 'Connect your org today. Push sync is on the way.' },
      { name: 'Pipedrive', text: 'Connect your account today. Push sync is on the way.' },
      { name: 'Apollo & data providers', text: 'Apollo, ZoomInfo, Lusha, Hunter, Clearbit and more.' },
    ],
  },

  stats: {
    /** Screen-reader heading. */
    heading: '247Meetings by the numbers',
    /** Labels under the four numbers, in order. */
    items: [
      { label: 'reply types classified and acted on' },
      { label: 'autonomy levels, from review-all to full auto' },
      { label: 'meeting reminders sent automatically' },
      { label: "weekday send window, in the lead's time zone" },
    ],
  },

  testimonials: {
    eyebrow: 'Customers',
    title: 'What teams say about Nova',
    description: 'Founders, sales leaders and RevOps teams on handing outbound to an AI agent.',
    items: [
      {
        quote:
          'We used to lose warm replies in someone’s inbox. Now every reply gets an answer within minutes, and the meeting is already on the right rep’s calendar.',
        name: 'Maya Chen',
        role: 'Head of Sales, Northfield Analytics',
      },
      {
        quote:
          'I’m a solo founder with no SDR. Nova books my first calls every week, and I still approve the opening email of each sequence myself.',
        name: 'Daniel Okafor',
        role: 'Founder, Ledgerline',
      },
      {
        quote:
          'The auto-brake paused a mailbox before our bounce rate became a problem. That is what made IT comfortable letting an AI send from our domain.',
        name: 'Priya Raman',
        role: 'RevOps Lead, Brightway Logistics',
      },
    ],
  },

  pricingTeaser: {
    eyebrow: 'Pricing',
    title: 'Simple pricing that scales with meetings, not seats',
    description: 'Every plan includes the full loop: drafting, follow-ups, reply handling and booking.',
    recommended: 'Recommended',
    perMonth: '/ month',
    custom: 'Custom',
    /** The three plans shown on the home page, by plan id; `features` are the first three listed. */
    plans: {
      starter: {
        name: 'Starter',
        pitch: 'For founders testing outbound.',
        cta: 'Start free',
        features: ['1 sending mailbox', 'AI drafting and follow-ups', 'Reply classification'],
      },
      growth: {
        name: 'Growth',
        pitch: 'For small sales teams.',
        cta: 'Start free',
        features: ['Up to 5 sending mailboxes', 'Everything in Starter', 'Calendar routing across reps'],
      },
      scale: {
        name: 'Scale',
        pitch: 'For SDR teams and agencies.',
        cta: 'Start free',
        features: ['Up to 15 sending mailboxes', 'Everything in Growth', 'Multiple workspaces'],
      },
    },
    needMore: 'Need more mailboxes or a security review?',
    compareAll: 'Compare all plans',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    stillHaveQuestions: 'Still have questions?',
    talkToUs: 'Talk to us',
    seeAll: 'See all FAQs',
    /** Also used for the FAQ structured data that search engines read. */
    items: [
      {
        question: 'What does Nova actually do?',
        answer:
          'Nova writes and sends your first emails and follow-ups, reads every reply, sorts it into one of nine types, answers it, proposes meeting times, and books the meeting on the right rep’s Google Calendar with a Meet link. It also sends reminders and chases no-shows.',
      },
      {
        question: 'Do I have to let the AI send on its own?',
        answer:
          'No. There are four autonomy levels. At Level 1 you approve every email. At Level 4 Nova runs on its own. Most teams start at Level 1 and move up as they trust the drafts.',
      },
      {
        question: 'Which email providers do you support?',
        answer:
          'Google Workspace today. Nova sends from your own mailboxes through domain-wide delegation, and books on Google Calendar. Support for Gmail accounts outside Workspace is in progress.',
      },
      {
        question: 'How do you protect my sending domain?',
        answer:
          'New mailboxes ramp up slowly. Sending happens on weekdays in each lead’s local business hours. If bounce or complaint rates cross your limit, an auto-brake pauses sending and opens an incident. We also check your SPF, DKIM and DMARC records and run blacklist checks.',
      },
      {
        question: 'What happens when someone says "call me" or threatens legal action?',
        answer:
          'Nova hands the thread to a human. Legal threats, call requests and pricing questions outside your playbook go to your team’s handoff queue instead of getting an automatic reply.',
      },
      {
        question: 'Can I connect ChatGPT or Claude to 247Meetings?',
        answer:
          'An MCP server that lets AI assistants run your outbound is in early access. Join the waitlist on the MCP page and we will let you know when it opens.',
      },
    ],
  },

  /** End-of-page band: the four pipeline stages above the title (title and description are in messages.js). */
  ctaBand: {
    ariaLabel: 'How Nova gets you a meeting',
    stages: ['Lead', 'Email', 'Reply', 'Meeting'],
  },
}
