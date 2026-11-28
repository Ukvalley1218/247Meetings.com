// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'बिक्री बुकिंग के लिए Google Calendar इंटीग्रेशन | 247Meetings',
    description:
      'Nova आपके reps का असली खाली समय Google Calendar में पढ़ता है, जवाब में समय के विकल्प सुझाता है और Google Meet लिंक के साथ मीटिंग बुक करता है।',
  },
  hero: {
    description:
      'Nova सीधे आपके reps के Google Calendar पर मीटिंग बुक करता है। वह असली खाली समय पढ़ता है, जवाब में समय के विकल्प देता है, और लीड समय चुनते ही Google Meet लिंक के साथ इवेंट बनाता है।',
    flows: ['खाली समय अंदर', 'मीटिंग बाहर', 'Meet लिंक'],
  },
  rowsTitle: 'Nova Google Calendar के साथ क्या करता है',
  rows: [
    {
      eyebrow: 'उपलब्धता',
      title: 'असली खाली समय से विकल्प',
      text: 'समय सुझाने से पहले Nova रूट किए गए rep के calendar में खाली स्लॉट जाँचता है। बुकिंग से पहले वह फिर जाँचता है, ताकि एक ही स्लॉट दो बार बुक न हो।',
      bullets: ['calendar से पढ़ा गया खाली समय', 'डबल-बुकिंग से सुरक्षा', 'स्लॉट लीड के समय क्षेत्र में दिखते हैं'],
      link: { label: 'auto-booking के बारे में', href: '/features/auto-booking' },
      visual: 'slots',
    },
    {
      eyebrow: 'इवेंट',
      title: 'Google Meet के साथ इनवाइट',
      text: 'बुक की गई मीटिंग rep के calendar पर Google Meet लिंक के साथ दिखती है, और 24 घंटे व 1 घंटा पहले रिमाइंडर जाते हैं।',
      bullets: ['calendar इवेंट बनाया गया', 'Google Meet लिंक शामिल', '24 घंटे और 1 घंटे पर रिमाइंडर'],
      link: { label: 'calendar routing के बारे में', href: '/features/calendar-routing' },
      visual: 'bookings',
    },
  ],
  syncs: {
    title: 'Google Calendar और 247Meetings के बीच क्या जाता है',
    columns: ['डेटा', 'दिशा', 'इसका उपयोग किसलिए होता है'],
    rows: [
      ['खाली और व्यस्त समय', { text: 'Calendar → 247Meetings', tone: 'ok' }, 'रुचि रखने वाले लीड को सुझाने के लिए स्लॉट खोजना'],
      ['मीटिंग इवेंट', { text: '247Meetings → Calendar', tone: 'accent' }, 'लीड को अतिथि बनाकर बुक की गई मीटिंग'],
      ['Google Meet लिंक', { text: '247Meetings → Calendar', tone: 'accent' }, 'Nova द्वारा बुक की गई हर मीटिंग में जोड़ा गया'],
      ['Calendar में किए गए रद्दीकरण', { text: 'जल्द आ रहा है', tone: 'neutral' }, 'Google Calendar में सीधे किए गए बदलावों को 247Meetings तक वापस sync करना'],
    ],
  },
  setup: {
    title: 'तीन चरणों में Google Calendar कनेक्ट करें',
    steps: [
      { title: 'Workspace कनेक्ट करें', text: 'Calendar की पहुँच आपकी Google Workspace अनुमति के साथ आती है।' },
      { title: 'closers जोड़ें', text: 'चुनें कि Nova किनके calendars पर बुक कर सकता है।' },
      { title: 'routing सेट करें', text: 'routing मोड चुनें और हर व्यक्ति की साप्ताहिक सीमा तय करें।' },
    ],
  },
  permissions: {
    title: 'calendar की अनुमति जो हम माँगते हैं, और क्यों',
    description: 'calendar की पहुँच Google Workspace domain-wide delegation के माध्यम से दी जाती है।',
    items: [
      {
        name: 'calendars देखना और संपादित करना',
        why: 'आपके चुने हुए closers का खाली समय पढ़ने और Google Meet लिंक वाले मीटिंग इवेंट बनाने के लिए।',
      },
    ],
    note: 'Google की चारों अनुमतियों की व्याख्या Google Workspace पेज पर है।',
    noteLink: { label: 'Google Workspace इंटीग्रेशन', href: '/integrations/google-workspace' },
  },
  faqs: [
    {
      question: 'Nova किनके calendars पर बुक कर सकता है?',
      answer: 'केवल वे closers, जिन्हें आपने routing के लिए जोड़ा है। हर एक आपके Google Workspace का calendar है।',
    },
    {
      question: 'क्या लीड को सामान्य calendar इनवाइट मिलता है?',
      answer: 'हाँ। लीड को Google Meet लिंक के साथ एक सामान्य Google Calendar इवेंट का इनवाइट मिलता है।',
    },
    {
      question: 'अगर rep Google Calendar में मीटिंग बदले या रद्द करे तो?',
      answer: 'calendar में सीधे किए गए बदलावों का sync जल्द आ रहा है। अभी के लिए, बुकिंग को 247Meetings में भी अपडेट करें।',
    },
    {
      question: 'क्या आप Outlook या अन्य calendars को सपोर्ट करते हैं?',
      answer: 'आज नहीं। 247Meetings Google Workspace के ज़रिए Google Calendar के साथ काम करता है।',
    },
  ],
  cta: {
    title: 'सही calendar पर सीधे मीटिंग',
    description: '30 मिनट के डेमो में देखें कि असली बुकिंग कैसे होती है।',
  },
}
