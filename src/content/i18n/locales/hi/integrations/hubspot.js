// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'AI आउटरीच के लिए HubSpot इंटीग्रेशन | 247Meetings',
    description:
      'आज ही अपना HubSpot पोर्टल 247Meetings से जोड़ें। संपर्कों, मीटिंग और ईमेल गतिविधि का HubSpot में sync जल्द आ रहा है।',
  },
  hero: {
    description:
      'आज ही अपना HubSpot पोर्टल 247Meetings से जोड़ें, ताकि वह sync के लिए तैयार रहे। बुक की गई मीटिंग, संपर्क और ईमेल गतिविधि को HubSpot में भेजना जल्द आ रहा है।',
    flows: ['संपर्क (जल्द)', 'मीटिंग (जल्द)', 'गतिविधि (जल्द)'],
  },
  notice: {
    title: 'आज उपलब्ध: कनेक्ट। जल्द आ रहा है: sync।',
    text: 'आप HubSpot अभी कनेक्ट कर सकते हैं। डेटा अभी HubSpot में नहीं जाता; push sync बन रहा है। तब तक मीटिंग Google Calendar पर आती हैं और हर कार्रवाई 247Meetings की activity feed में दिखती है।',
  },
  syncs: {
    title: 'HubSpot के साथ क्या sync होगा',
    description: 'नियोजित sync। विवरण और दिशाएँ रिलीज़ से पहले बदल सकती हैं।',
    columns: ['डेटा', 'दिशा', 'स्थिति'],
    rows: [
      ['बुक की गई मीटिंग → HubSpot meetings', { text: '247Meetings → HubSpot', tone: 'accent' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['लीड → HubSpot contacts', { text: '247Meetings → HubSpot', tone: 'accent' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['ईमेल और जवाब → HubSpot timeline activity', { text: '247Meetings → HubSpot', tone: 'accent' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['HubSpot कनेक्शन', { text: 'खाता लिंक', tone: 'neutral' }, { text: 'उपलब्ध', tone: 'ok' }],
    ],
  },
  setup: {
    title: 'तीन चरणों में HubSpot कनेक्ट करें',
    steps: [
      { title: 'इंटीग्रेशन खोलें', text: '247Meetings में settings और integrations पर जाएँ।' },
      { title: 'HubSpot कनेक्ट करें', text: 'अपने HubSpot पोर्टल में साइन इन करें और कनेक्शन को स्वीकृति दें।' },
      { title: 'sync का इंतज़ार करें', text: 'आपका कनेक्शन तैयार है। sync चालू होने पर हम आपको बताएँगे।' },
    ],
  },
  permissions: {
    title: 'HubSpot कनेक्ट करने से क्या अनुमति मिलती है',
    description: 'कनेक्ट करते समय HubSpot अपनी स्वीकृति स्क्रीन पर माँगी गई सटीक पहुँच दिखाता है।',
    items: [
      {
        name: 'खाता लिंक करना',
        why: 'ताकि 247Meetings आपके HubSpot पोर्टल को पहचान सके और sync जारी होने के बाद उसमें डेटा लिख सके।',
      },
      {
        name: 'push sync के लिए नियोजित',
        why: 'sync रिलीज़ होने के बाद सही संपर्कों पर मीटिंग बनाने और ईमेल गतिविधि दर्ज करने के लिए।',
      },
    ],
  },
  faqs: [
    {
      question: 'क्या 247Meetings आज HubSpot के साथ sync करता है?',
      answer: 'आप आज HubSpot कनेक्ट कर सकते हैं। मीटिंग, संपर्क और गतिविधि को HubSpot में भेजना जल्द आ रहा है।',
    },
    {
      question: 'sync तैयार न हो तो अभी कनेक्ट क्यों करें?',
      answer: 'sync चालू होने पर आपका कनेक्शन पहले से तैयार रहेगा, इसलिए बाद में कुछ सेट अप नहीं करना होगा।',
    },
    {
      question: 'क्या 247Meetings HubSpot से लीड आयात करेगा?',
      answer: 'आज HubSpot से सूची को CSV के रूप में निर्यात करें और import wizard का उपयोग करें, जो पते सत्यापित करता है और आपकी suppression list लागू करता है।',
    },
    {
      question: 'तब तक Nova की गतिविधि कहाँ देखूँ?',
      answer: '247Meetings डैशबोर्ड और agent activity feed में। बुक की गई मीटिंग आपके reps के Google Calendar पर भी दिखती हैं।',
    },
  ],
  cta: {
    title: 'HubSpot इस्तेमाल करते हैं? sync के बारे में बात करें',
    description: 'डेमो बुक करें और देखें कि आज क्या काम करता है। हमें बताएँ कि आप HubSpot कैसे इस्तेमाल करते हैं।',
  },
}
