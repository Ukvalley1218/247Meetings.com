export const glossaryTerms = [
  {
    term: 'A/B test',
    definition: 'An experiment that sends two versions of an email, such as two subject lines or two openings, to similar groups of prospects to see which performs better. Change one thing at a time and wait for enough sends before drawing a conclusion.',
    related: ['/guides/cold-email-playbook', '/features/analytics'],
  },
  {
    term: 'Account executive (AE)',
    definition: 'The salesperson who runs discovery calls, demos and negotiations, and closes the deal. In many teams an SDR books the first meeting and the AE takes it from there.',
    related: ['/blog/ai-sdr-vs-human-sdr', '/features/calendar-routing'],
  },
  {
    term: 'AI SDR',
    definition: 'Software that uses AI to do some or all of a sales development rep’s work: writing outreach, following up, handling replies and booking meetings. How much it does on its own, and how much a person reviews, varies by product and by setting.',
    related: ['/compare/ai-sdr-tools', '/blog/ai-sdr-vs-human-sdr'],
  },
  {
    term: 'Approval workflow',
    definition: 'A step where a person reviews an AI-drafted email before it is sent, and approves, edits or rejects it. In 247Meetings the autonomy level decides which emails go through approval.',
    related: ['/features/approvals', '/features/autonomy-levels'],
  },
  {
    term: 'Auto-brake',
    definition: 'An automatic safety stop that pauses sending when warning signs, such as a rising bounce rate or complaint rate, cross a set threshold. 247Meetings applies an org-wide auto-brake on bounce and complaint rates and can pause individual mailboxes.',
    related: ['/features/incidents-auto-brake', '/blog/bounce-rate-and-complaint-rate'],
  },
  {
    term: 'Autonomy level',
    definition: 'A setting that decides how much an AI agent may do without a person checking its work. 247Meetings has four levels for Nova: L1 reviews every email, L2 reviews first emails only, L3 sends approved templates only, and L4 runs on full autopilot.',
    related: ['/features/autonomy-levels', '/blog/when-to-trust-your-ai'],
  },
  {
    term: 'B2B',
    definition: 'Business to business: selling to companies rather than to individual consumers. Cold email is mostly a B2B channel, and some privacy rules treat business contacts differently from consumers.',
    related: ['/guides/cold-email-playbook'],
  },
  {
    term: 'BIMI',
    definition: 'Brand Indicators for Message Identification, a standard that lets mailbox providers show a sender’s logo next to their emails. It requires DMARC at an enforcement policy (quarantine or reject), and some providers also require a verified mark certificate.',
    related: ['/guides/spf-dkim-dmarc'],
  },
  {
    term: 'Blacklist (blocklist)',
    definition: 'A list of IP addresses or domains that have been linked to spam. Mailbox providers and spam filters consult these lists, so being listed can push your emails to spam or get them rejected.',
    related: ['/tools/deliverability-checker', '/features/deliverability-guardrails'],
  },
  {
    term: 'Bounce rate',
    definition: 'The share of sent emails that could not be delivered and came back as bounces. A high bounce rate usually points to an unverified or outdated list and damages sender reputation.',
    related: ['/blog/bounce-rate-and-complaint-rate', '/features/lead-import'],
  },
  {
    term: 'Bulk sender requirements',
    definition: 'Rules announced by Gmail and Yahoo in 2023 and enforced from February 2024. All senders must authenticate, and bulk senders (Google uses around 5,000 messages a day to Gmail accounts as the line) need SPF, DKIM and DMARC, one-click unsubscribe, unsubscribes honoured within 2 days, and a low spam rate.',
    related: ['/blog/gmail-yahoo-bulk-sender-rules', '/guides/email-deliverability'],
  },
  {
    term: 'Buying signal',
    definition: 'Something a prospect says or does that suggests they may be ready to buy, such as asking about pricing, timelines or next steps. A good reply handler spots these and moves quickly to a meeting.',
    related: ['/features/reply-handling'],
  },
  {
    term: 'Cadence',
    definition: 'The rhythm of a sequence: how many touches it has and how many days sit between them. A sensible cadence gives prospects room to reply without letting the thread go cold.',
    related: ['/blog/follow-up-cadence', '/features/follow-up-sequences'],
  },
  {
    term: 'Call to action (CTA)',
    definition: 'The single thing you ask the reader to do, such as reply, pick a time or confirm who handles a topic. In cold email a low-effort ask usually works better than a demanding one.',
    related: ['/guides/cold-email-playbook'],
  },
  {
    term: 'CAN-SPAM',
    definition: 'The US law that sets rules for commercial email. It bans false header information and deceptive subject lines, requires a valid physical postal address and a clear way to opt out, and says opt-outs must be honoured within 10 business days. This is a summary, not legal advice.',
    related: ['/blog/opt-out-safe-email-footer', '/features/compliance-suppression'],
  },
  {
    term: 'Catch-all address',
    definition: 'A domain set up to accept mail sent to any address at that domain, even ones that do not exist. Verification tools cannot confirm whether a specific mailbox is real, so catch-all addresses carry more bounce risk.',
    related: ['/features/lead-import'],
  },
  {
    term: 'Click-through rate',
    definition: 'The share of delivered emails in which a recipient clicked a link. Click tracking rewrites links through a tracking domain, and many cold email senders keep links to a minimum or switch tracking off.',
    related: ['/features/tracking'],
  },
  {
    term: 'CNAME record',
    definition: 'A DNS record that points one hostname to another. Custom tracking domains are usually set up with a CNAME, and some DKIM setups use one too.',
    related: ['/features/tracking', '/guides/spf-dkim-dmarc'],
  },
  {
    term: 'Cold email',
    definition: 'An email sent to someone who has not had prior contact with you, usually to start a business conversation. Done well, it is relevant, personal, low-volume per mailbox and easy to opt out of.',
    related: ['/blog/how-cold-email-works-2026', '/guides/cold-email-playbook'],
  },
  {
    term: 'Complaint rate (spam rate)',
    definition: 'The share of recipients who mark your email as spam. Google’s guidance is to keep the spam rate reported in Postmaster Tools below 0.1% and never let it reach 0.3%.',
    related: ['/blog/bounce-rate-and-complaint-rate', '/features/incidents-auto-brake'],
  },
  {
    term: 'Conversion rate',
    definition: 'The share of people who move from one stage to the next, for example from reply to booked meeting, or from meeting to opportunity. Always state which two stages you are measuring.',
    related: ['/features/analytics'],
  },
  {
    term: 'CRM',
    definition: 'Customer relationship management software, the system where a sales team stores contacts, companies, deals and activity. In 247Meetings, pushing data to a CRM is coming soon and not available today.',
    related: ['/product'],
  },
  {
    term: 'Daily sending cap',
    definition: 'The maximum number of emails a single mailbox sends in a day. Keeping caps modest, and raising them gradually, protects sender reputation. 247Meetings sets a per-mailbox daily cap alongside a ramp-up schedule.',
    related: ['/blog/cold-emails-per-day-per-mailbox', '/features/mailbox-warmup'],
  },
  {
    term: 'Deliverability',
    definition: 'How reliably your emails reach the recipient’s inbox rather than the spam folder or a rejection. It depends on authentication, sender reputation, list quality, sending volume and how recipients react to your mail.',
    related: ['/guides/email-deliverability', '/features/deliverability-guardrails'],
  },
  {
    term: 'DKIM',
    definition: 'DomainKeys Identified Mail, a way of signing each outgoing email so the receiver can check it really came from your domain and was not altered. The public key is published in DNS under a selector.',
    related: ['/guides/spf-dkim-dmarc', '/blog/spf-vs-dkim-vs-dmarc'],
  },
  {
    term: 'DKIM selector',
    definition: 'The label that tells a receiving server where to find your DKIM public key in DNS, published as a record at the selector name followed by ._domainkey and your domain. One domain can have several selectors, for example one per sending service.',
    related: ['/guides/spf-dkim-dmarc'],
  },
  {
    term: 'DMARC',
    definition: 'Domain-based Message Authentication, Reporting and Conformance, a DNS TXT record at _dmarc on your domain. It tells receivers what to do with mail that fails SPF and DKIM alignment (p=none, quarantine or reject) and where to send reports (rua).',
    related: ['/guides/spf-dkim-dmarc', '/blog/spf-vs-dkim-vs-dmarc'],
  },
  {
    term: 'DMARC alignment',
    definition: 'The check that the domain in the visible From address matches the domain authenticated by SPF or DKIM. Passing SPF or DKIM is not enough for DMARC unless at least one of them also aligns.',
    related: ['/guides/spf-dkim-dmarc'],
  },
  {
    term: 'DNS',
    definition: 'The Domain Name System, the internet’s directory that maps names to addresses and stores records about a domain. Email authentication (SPF, DKIM, DMARC) and tracking domains are all set up as DNS records.',
    related: ['/guides/spf-dkim-dmarc', '/tools/deliverability-checker'],
  },
  {
    term: 'Domain reputation',
    definition: 'How trustworthy mailbox providers consider your sending domain, based on its history of spam complaints, bounces, authentication and engagement. A poor domain reputation affects every mailbox sending from that domain.',
    related: ['/guides/email-deliverability'],
  },
  {
    term: 'Double-booking',
    definition: 'Scheduling two meetings for the same person at the same time. 247Meetings checks the rep’s Google Calendar at booking time to prevent it.',
    related: ['/features/auto-booking', '/integrations/google-calendar'],
  },
  {
    term: 'Email verification',
    definition: 'Checking that an email address is correctly formatted, that its domain accepts mail and, where possible, that the mailbox exists. Verifying a list before sending keeps bounce rates down.',
    related: ['/features/lead-import', '/blog/bounce-rate-and-complaint-rate'],
  },
  {
    term: 'Enrichment',
    definition: 'Adding extra information to a lead record, such as job title, company size, industry or location. Richer records make targeting and personalisation more accurate.',
    related: ['/features/lead-import'],
  },
  {
    term: 'Follow-up',
    definition: 'An email sent after the first one when the prospect has not replied. Most replies to cold outreach come after a follow-up, so a short, polite sequence of them is standard practice.',
    related: ['/blog/follow-up-cadence', '/features/follow-up-sequences'],
  },
  {
    term: 'GDPR',
    definition: 'The EU General Data Protection Regulation, which governs how personal data, including business email addresses tied to a person, is collected and used. Cold email to EU and UK contacts also falls under ePrivacy rules, and requirements differ by country. This is not legal advice.',
    related: ['/features/compliance-suppression'],
  },
  {
    term: 'Google Postmaster Tools',
    definition: 'A free Google service that shows senders data about their mail to Gmail users, including spam rate, authentication results and delivery errors. It is the main place to check the spam rate Google measures.',
    related: ['/blog/gmail-yahoo-bulk-sender-rules', '/guides/email-deliverability'],
  },
  {
    term: 'Handoff (human handoff)',
    definition: 'The moment an automated system passes a conversation to a person because it needs human judgement. In 247Meetings, Nova hands off legal threats, requests for a call and pricing questions outside the playbook.',
    related: ['/features/human-handoff', '/features/reply-handling'],
  },
  {
    term: 'Hard bounce',
    definition: 'A permanent delivery failure, for example because the address or domain does not exist. Hard-bounced addresses should be removed and never emailed again.',
    related: ['/blog/bounce-rate-and-complaint-rate'],
  },
  {
    term: 'ICP (ideal customer profile)',
    definition: 'A description of the type of company that gets the most value from your product, defined by traits such as industry, size, location and tech stack. It decides which accounts are worth contacting at all.',
    related: ['/features/icp-personas'],
  },
  {
    term: 'Inbox placement',
    definition: 'Whether a delivered email lands in the primary inbox, another tab or the spam folder. Delivery only means the server accepted the email; placement is where the reader actually sees it. No tool can guarantee it.',
    related: ['/guides/email-deliverability', '/tools/deliverability-checker'],
  },
  {
    term: 'Intent data',
    definition: 'Signals suggesting a company is researching a topic or product category, such as content consumption or hiring patterns. It can help prioritise outreach, but it is a hint rather than proof of interest.',
  },
  {
    term: 'Lead',
    definition: 'A person or company that might become a customer. In outbound, a lead is usually a contact record with a name, email address, role and company.',
    related: ['/features/lead-import'],
  },
  {
    term: 'Lead reactivation',
    definition: 'Reaching out again to leads who went quiet, said not now or never booked, once enough time has passed or circumstances have changed. It turns an existing list into fresh conversations.',
    related: ['/use-cases/lead-reactivation', '/blog/not-now-and-out-of-office-replies'],
  },
  {
    term: 'Lead scoring',
    definition: 'Ranking leads by how well they fit your ICP and how likely they are to engage, so the team works the best ones first. Scores can be rule-based or produced by a model.',
  },
  {
    term: 'Legitimate interest',
    definition: 'One of the lawful bases for processing personal data under GDPR, often cited for B2B outreach. It requires a balancing test between your interest and the person’s rights, and some countries still require consent for cold email. This is not legal advice.',
  },
  {
    term: 'List-Unsubscribe header',
    definition: 'An email header that lets mail apps show a built-in unsubscribe option. Gmail and Yahoo require bulk senders to support one-click unsubscribe through this header, as described in RFC 8058. 247Meetings adds it to outgoing emails.',
    related: ['/blog/opt-out-safe-email-footer', '/features/compliance-suppression'],
  },
  {
    term: 'Mailbox rotation',
    definition: 'Spreading sending across several mailboxes so no single one exceeds a safe daily volume. Each mailbox still needs its own ramp-up and sensible cap.',
    related: ['/blog/cold-emails-per-day-per-mailbox'],
  },
  {
    term: 'MCP (Model Context Protocol)',
    definition: 'An open standard that lets AI assistants connect to outside tools and data through a common interface. The 247Meetings MCP server is in early access with a waitlist and is not generally available yet.',
    related: ['/features/mcp-ai-connect', '/blog/what-mcp-means-for-sales-teams'],
  },
  {
    term: 'Meeting no-show',
    definition: 'When a prospect does not turn up to a booked meeting. Reminders before the meeting and a prompt, friendly follow-up afterwards recover many of these. 247Meetings sends reminders at 24 hours and 1 hour and follows up after a no-show.',
    related: ['/use-cases/no-show-recovery', '/features/auto-booking'],
  },
  {
    term: 'Merge field',
    definition: 'A placeholder in an email template, such as first name or company, that is replaced with each lead’s data when the email is sent. Merge fields alone are basic personalisation, not real relevance.',
  },
  {
    term: 'Objection',
    definition: 'A reply that pushes back, for example on price, timing, need or an existing provider. A good response acknowledges the concern and answers it briefly instead of repeating the pitch.',
    related: ['/features/reply-handling'],
  },
  {
    term: 'One-click unsubscribe',
    definition: 'An unsubscribe that works with a single action, with no login or form, defined in RFC 8058 and used through the List-Unsubscribe header. Gmail and Yahoo require it for bulk senders.',
    related: ['/blog/gmail-yahoo-bulk-sender-rules', '/blog/opt-out-safe-email-footer'],
  },
  {
    term: 'Open rate',
    definition: 'The share of delivered emails recorded as opened, usually measured with a tracking pixel. Privacy features in some mail apps load images automatically, so open rates are an imprecise signal.',
    related: ['/features/tracking'],
  },
  {
    term: 'Opt-out',
    definition: 'A recipient’s request to stop receiving your emails, whether by link, header or a reply such as remove me. Opt-outs must be honoured promptly and the address added to your suppression list.',
    related: ['/features/compliance-suppression', '/blog/opt-out-safe-email-footer'],
  },
  {
    term: 'Out-of-office reply',
    definition: 'An automatic response saying the recipient is away, often with a return date. It is not a real reply, so the right move is to pause and resume after they are back. Nova classifies these, pauses the sequence and resumes after the return date.',
    related: ['/blog/not-now-and-out-of-office-replies', '/features/reply-handling'],
  },
  {
    term: 'Outbound sales',
    definition: 'Sales activity where the seller starts the conversation, for example through cold email or calls, rather than waiting for prospects to come to them. Its goal is usually a booked first meeting.',
    related: ['/use-cases/outbound-meeting-booking', '/how-it-works'],
  },
  {
    term: 'PECR',
    definition: 'The UK Privacy and Electronic Communications Regulations, which sit alongside UK GDPR and cover electronic marketing. Rules differ between individual subscribers and corporate subscribers, so check the guidance from the ICO. This is not legal advice.',
    related: ['/features/compliance-suppression'],
  },
  {
    term: 'Persona',
    definition: 'A profile of the kind of person you sell to inside a target company, such as a head of finance or an operations manager, with their goals and typical concerns. Personas shape the angle and wording of outreach.',
    related: ['/features/icp-personas', '/features/ai-email-drafting'],
  },
  {
    term: 'Personalisation',
    definition: 'Tailoring an email to the specific recipient and company so it reads as written for them. Useful personalisation connects a real detail to a relevant problem, rather than just inserting a name.',
    related: ['/features/ai-email-drafting', '/guides/cold-email-playbook'],
  },
  {
    term: 'Pipeline',
    definition: 'The set of open sales opportunities and the stages they are in, from first meeting to closed deal. Booked meetings from outbound feed the top of the pipeline.',
  },
  {
    term: 'Positive reply rate',
    definition: 'The share of contacted prospects who reply with interest, such as agreeing to a call or asking for more information. It is a more useful measure than total replies, which include opt-outs and auto-replies.',
    related: ['/features/analytics'],
  },
  {
    term: 'Prospect',
    definition: 'A lead you have identified as a good fit and are actively reaching out to. People often use lead and prospect interchangeably.',
  },
  {
    term: 'PTR record (reverse DNS)',
    definition: 'A DNS record that maps an IP address back to a hostname, the reverse of a normal lookup. Receiving servers check it as a basic sign of a legitimate mail server. When you send through Google Workspace, Google manages this for its sending servers.',
    related: ['/guides/email-deliverability'],
  },
  {
    term: 'Ramp-up',
    definition: 'Increasing a mailbox’s daily sending volume gradually over several weeks rather than starting at full volume. 247Meetings applies ramp-up schedules to each connected mailbox.',
    related: ['/features/mailbox-warmup', '/blog/cold-emails-per-day-per-mailbox'],
  },
  {
    term: 'Reply classification',
    definition: 'Sorting each incoming reply by meaning so the right action follows. Nova uses nine reply types: interested, objection, not now, out of office, opt-out, legal threat, call me, forwarded and bounce.',
    related: ['/features/reply-handling', '/blog/not-now-and-out-of-office-replies'],
  },
  {
    term: 'Reply rate',
    definition: 'The share of contacted prospects who reply at all. Read it alongside positive reply rate, because a high reply rate can include many opt-outs and objections.',
    related: ['/features/analytics'],
  },
  {
    term: 'Round robin',
    definition: 'A routing method that assigns meetings to reps in turn so work is shared evenly. 247Meetings also supports sequential, weighted, soonest-available and by-owner routing, with weekly caps.',
    related: ['/features/calendar-routing'],
  },
  {
    term: 'Sales qualified lead (SQL)',
    definition: 'A lead the sales team has judged ready for a sales conversation, usually because they fit the ICP and have shown real interest. Definitions vary by company, so agree on one internally.',
  },
  {
    term: 'SDR (sales development representative)',
    definition: 'A salesperson whose job is to find and contact prospects, qualify them and book first meetings for account executives. Tasks include research, outreach, follow-ups and reply handling.',
    related: ['/compare/hiring-an-sdr', '/blog/ai-sdr-vs-human-sdr'],
  },
  {
    term: 'Send window',
    definition: 'The hours during which emails are allowed to go out. 247Meetings sends on weekdays between 9:00 and 17:00 in the lead’s time zone, with natural spacing between messages.',
    related: ['/features/deliverability-guardrails'],
  },
  {
    term: 'Sender reputation',
    definition: 'The trust mailbox providers place in you as a sender, built from your domain, IP and mailbox history. Complaints, bounces and spam traps lower it; consistent, wanted mail raises it.',
    related: ['/guides/email-deliverability', '/blog/bounce-rate-and-complaint-rate'],
  },
  {
    term: 'Sequence',
    definition: 'A planned series of emails sent to a prospect over time, typically a first email followed by several follow-ups, which stops when they reply.',
    related: ['/features/follow-up-sequences', '/blog/follow-up-cadence'],
  },
  {
    term: 'Soft bounce',
    definition: 'A temporary delivery failure, for example because the mailbox is full or the receiving server is busy. The email may be retried, but repeated soft bounces to the same address are a reason to stop.',
    related: ['/blog/bounce-rate-and-complaint-rate'],
  },
  {
    term: 'Spam filter',
    definition: 'Software at the mailbox provider or company mail server that decides whether an email is spam. Filters weigh authentication, reputation, content and recipient behaviour.',
    related: ['/guides/email-deliverability'],
  },
  {
    term: 'Spam trap',
    definition: 'An email address used to catch senders with poor list practices, such as an old abandoned address or one that was never used by a person. Hitting spam traps can damage reputation or get you listed on a blocklist.',
    related: ['/guides/email-deliverability'],
  },
  {
    term: 'SPF',
    definition: 'Sender Policy Framework, a DNS TXT record listing the servers allowed to send email for your domain. Evaluating it may use no more than 10 DNS lookups, so long chains of includes can break it.',
    related: ['/guides/spf-dkim-dmarc', '/blog/spf-vs-dkim-vs-dmarc'],
  },
  {
    term: 'Stop-on-reply',
    definition: 'A sequence rule that halts further automated emails to a prospect as soon as they reply. It prevents awkward follow-ups landing after someone has already answered.',
    related: ['/features/follow-up-sequences'],
  },
  {
    term: 'Subject line',
    definition: 'The short line shown before an email is opened. In cold email, short, plain and accurate subject lines work well; deceptive ones are banned under CAN-SPAM.',
    related: ['/guides/cold-email-playbook'],
  },
  {
    term: 'Suppression list',
    definition: 'A list of addresses or whole domains that must never be emailed, such as opt-outs, hard bounces and existing customers. 247Meetings supports suppressing an entire domain with an entry like *@domain.',
    related: ['/features/compliance-suppression'],
  },
  {
    term: 'Threading',
    definition: 'Keeping follow-ups in the same email conversation as the original message, so the recipient sees the full history. 247Meetings sends follow-ups as exact Re: replies in the same thread.',
    related: ['/features/follow-up-sequences'],
  },
  {
    term: 'Throttling',
    definition: 'Deliberately limiting how fast emails are sent, or a receiving server temporarily slowing how fast it accepts them. Senders throttle to look natural and stay within safe volumes.',
    related: ['/features/deliverability-guardrails'],
  },
  {
    term: 'Time zone sending',
    definition: 'Scheduling each email for working hours in the recipient’s own time zone rather than the sender’s. It makes emails arrive when people are likely to read them.',
    related: ['/features/deliverability-guardrails'],
  },
  {
    term: 'Tracking domain',
    definition: 'A domain used for open-tracking pixels and click redirects. Using your own custom tracking domain, set up with a CNAME, avoids sharing a generic domain with other senders. 247Meetings lets you switch open and click tracking on or off.',
    related: ['/features/tracking'],
  },
  {
    term: 'Tracking pixel',
    definition: 'A tiny invisible image in an email that records an open when it loads. Image blocking and automatic image loading both make it unreliable.',
    related: ['/features/tracking'],
  },
  {
    term: 'Unsubscribe',
    definition: 'The action of asking to receive no more emails, through a link, a mail app button or a reply. Make it easy, honour it quickly and keep a record of it in your suppression list.',
    related: ['/blog/opt-out-safe-email-footer', '/features/compliance-suppression'],
  },
  {
    term: 'Warm lead',
    definition: 'A lead who already knows of you or has shown some interest, for example by replying, visiting your site or meeting you before. Warm leads usually convert more easily than cold ones.',
  },
  {
    term: 'Warm-up',
    definition: 'Building a new mailbox’s reputation gradually before and while it sends at volume. 247Meetings does this with ramp-up schedules and daily caps; it does not use a warm-up network.',
    related: ['/features/mailbox-warmup', '/blog/cold-emails-per-day-per-mailbox'],
  },
  {
    term: 'Workspace domain-wide delegation',
    definition: 'A Google Workspace admin setting that lets an approved app access data, such as Gmail or Calendar, for users across the organisation without each person signing in separately. The admin chooses exactly which permissions (scopes) the app gets. 247Meetings connects this way, with four listed scopes.',
    related: ['/integrations/google-workspace'],
  },
]
