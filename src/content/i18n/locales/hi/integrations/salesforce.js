// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'AI आउटरीच के लिए Salesforce इंटीग्रेशन | 247Meetings',
    description:
      'आज ही अपना Salesforce org 247Meetings से जोड़ें। लीड, संपर्कों, इवेंट और ईमेल गतिविधि का Salesforce में sync जल्द आ रहा है।',
  },
  hero: {
    description:
      'आज ही अपना Salesforce org 247Meetings से जोड़ें, ताकि वह sync के लिए तैयार रहे। बुक की गई मीटिंग, लीड, संपर्क और ईमेल गतिविधि को Salesforce में भेजना जल्द आ रहा है।',
    flows: ['लीड और संपर्क (जल्द)', 'इवेंट (जल्द)', 'गतिविधि (जल्द)'],
  },
  notice: {
    title: 'आज उपलब्ध: कनेक्ट। जल्द आ रहा है: sync।',
    text: 'आप Salesforce अभी कनेक्ट कर सकते हैं। डेटा अभी Salesforce में नहीं जाता; push sync बन रहा है। तब तक मीटिंग Google Calendar पर आती हैं और हर कार्रवाई 247Meetings की activity feed में दिखती है।',
  },
  syncs: {
    title: 'Salesforce के साथ क्या sync होगा',
    description: 'नियोजित sync। विवरण और दिशाएँ रिलीज़ से पहले बदल सकती हैं।',
    columns: ['डेटा', 'दिशा', 'स्थिति'],
    rows: [
      ['बुक की गई मीटिंग → Salesforce events', { text: '247Meetings → Salesforce', tone: 'accent' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['लीड → Salesforce leads और contacts', { text: '247Meetings → Salesforce', tone: 'accent' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['ईमेल और जवाब → Salesforce activity history', { text: '247Meetings → Salesforce', tone: 'accent' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['Salesforce कनेक्शन', { text: 'खाता लिंक', tone: 'neutral' }, { text: 'उपलब्ध', tone: 'ok' }],
    ],
  },
  setup: {
    title: 'तीन चरणों में Salesforce कनेक्ट करें',
    steps: [
      { title: 'इंटीग्रेशन खोलें', text: '247Meetings में settings और integrations पर जाएँ।' },
      { title: 'Salesforce कनेक्ट करें', text: 'अपने Salesforce org में साइन इन करें और कनेक्शन को स्वीकृति दें।' },
      { title: 'sync का इंतज़ार करें', text: 'आपका कनेक्शन तैयार है। sync चालू होने पर हम आपको बताएँगे।' },
    ],
  },
  permissions: {
    title: 'Salesforce कनेक्ट करने से क्या अनुमति मिलती है',
    description: 'कनेक्ट करते समय Salesforce अपनी स्वीकृति स्क्रीन पर माँगी गई सटीक पहुँच दिखाता है।',
    items: [
      {
        name: 'खाता लिंक करना',
        why: 'ताकि 247Meetings आपके Salesforce org को पहचान सके और sync जारी होने के बाद उसमें डेटा लिख सके।',
      },
      {
        name: 'push sync के लिए नियोजित',
        why: 'sync रिलीज़ होने के बाद सही लीड और संपर्कों पर इवेंट बनाने और ईमेल गतिविधि दर्ज करने के लिए।',
      },
    ],
  },
  faqs: [
    {
      question: 'क्या 247Meetings आज Salesforce के साथ sync करता है?',
      answer: 'आप आज Salesforce कनेक्ट कर सकते हैं। मीटिंग, लीड, संपर्क और गतिविधि को Salesforce में भेजना जल्द आ रहा है।',
    },
    {
      question: 'sync तैयार न हो तो अभी कनेक्ट क्यों करें?',
      answer: 'sync चालू होने पर आपका कनेक्शन पहले से तैयार रहेगा, इसलिए बाद में कुछ सेट अप नहीं करना होगा।',
    },
    {
      question: 'क्या 247Meetings Salesforce से लीड आयात करेगा?',
      answer: 'आज Salesforce से सूची को CSV के रूप में निर्यात करें और import wizard का उपयोग करें, जो पते सत्यापित करता है और आपकी suppression list लागू करता है।',
    },
    {
      question: 'तब तक Nova की गतिविधि कहाँ देखूँ?',
      answer: '247Meetings डैशबोर्ड और agent activity feed में। बुक की गई मीटिंग आपके reps के Google Calendar पर भी दिखती हैं।',
    },
  ],
  cta: {
    title: 'Salesforce इस्तेमाल करते हैं? sync के बारे में बात करें',
    description: 'डेमो बुक करें और देखें कि आज क्या काम करता है। हमें बताएँ कि आप Salesforce कैसे इस्तेमाल करते हैं।',
  },
}
