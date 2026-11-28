export const homeFaqs = [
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
]

/** SAMPLE answers: billing is not built yet (WEBSITE_SPEC.md §2); confirm trial and plan terms with the founder. */
export const pricingFaqs = [
  {
    question: 'Do you charge per seat?',
    answer:
      'No. Plans are based on sending mailboxes, not on how many people log in. Invite your whole team.',
  },
  {
    question: 'Is there a free trial?',
    answer:
      'Yes. Every self-serve plan starts with a 14-day free trial. No card is needed, and Nova runs at Level 1 so you approve every email during the trial.',
  },
  {
    question: 'Can I change plans later?',
    answer:
      'Yes. Upgrade at any time and the new limits apply right away. Downgrades take effect at the start of your next billing period.',
  },
  {
    question: 'Do you guarantee a number of meetings?',
    answer:
      'No, and be wary of anyone who does. Results depend on your offer, your list and your market. What we do guarantee is that every reply gets read and handled.',
  },
]
