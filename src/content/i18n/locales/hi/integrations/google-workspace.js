// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Google Workspace इंटीग्रेशन और अनुमतियाँ | 247Meetings',
    description:
      'जानें कि 247Meetings domain-wide delegation के साथ Google Workspace से कैसे जुड़ता है, वह कौन-से चार scopes इस्तेमाल करता है, और हर एक की ज़रूरत क्यों है।',
  },
  hero: {
    description:
      'Google Workspace से एक ही कनेक्शन इन सब कामों को चलाता है: Gmail से भेजना, जवाब पढ़ना, Google Calendar पर बुकिंग करना और आपकी टीम के मेलबॉक्स की सूची देखना। यह domain-wide delegation और चार scopes इस्तेमाल करता है, जिनकी व्याख्या नीचे है।',
    flows: ['Gmail', 'Google Calendar', 'Directory'],
  },
  rowsTitle: 'एक कनेक्शन, चार काम',
  rows: [
    {
      eyebrow: 'एडमिन नियंत्रण',
      title: 'एक बार, आपके एडमिन द्वारा स्वीकृत',
      text: 'Workspace एडमिन Google Admin console में पहुँच देता है। पहुँच पर आपके एडमिन का नियंत्रण रहता है: उसे वहाँ कभी भी देखा या हटाया जा सकता है।',
      bullets: ['Google Admin में दी गई', 'केवल चार सूचीबद्ध scopes', 'कभी भी वापस ली जा सकती है'],
      visual: 'team',
    },
    {
      eyebrow: 'सुरक्षा',
      title: 'आपका डोमेन, जाँचा और सुरक्षित',
      text: 'कनेक्ट होने के बाद Nova आपके डोमेन के SPF, DKIM और DMARC रिकॉर्ड जाँचता है और हर मेलबॉक्स को एक धीमे ramp-up शेड्यूल पर शुरू करता है।',
      bullets: ['DNS जाँच', 'हर मेलबॉक्स के लिए ramp-up', 'बाउंस और शिकायत दर पर auto-brake'],
      link: { label: 'डिलीवरेबिलिटी गार्डरेल के बारे में', href: '/features/deliverability-guardrails' },
      visual: 'domainHealth',
    },
  ],
  syncs: {
    title: 'Workspace के हर हिस्से का उपयोग किसलिए होता है',
    columns: ['Google सेवा', 'दिशा', 'इसका उपयोग किसलिए होता है'],
    rows: [
      ['Gmail', { text: 'दोनों तरफ़', tone: 'neutral' }, 'आपके मेलबॉक्स से ईमेल भेजना और जवाब पढ़ना'],
      ['Google Calendar', { text: 'दोनों तरफ़', tone: 'neutral' }, 'खाली समय पढ़ना और Meet लिंक के साथ मीटिंग बुक करना'],
      ['Directory (उपयोगकर्ता)', { text: 'Workspace → 247Meetings', tone: 'ok' }, 'आपकी टीम की सूची, ताकि आप मेलबॉक्स और closers चुन सकें'],
    ],
  },
  setup: {
    title: 'तीन चरणों में Google Workspace कनेक्ट करें',
    steps: [
      { title: 'Google Admin खोलें', text: 'Workspace एडमिन domain-wide delegation सेटिंग्स खोलता है।' },
      { title: 'चारों scopes दें', text: 'नीचे सूचीबद्ध scopes के साथ 247Meetings जोड़ें।' },
      { title: 'अपनी टीम चुनें', text: 'वे मेलबॉक्स चुनें जिनसे भेजना है और वे calendars चुनें जिन पर बुकिंग करनी है।' },
    ],
  },
  permissions: {
    title: 'चार scopes, और हर एक की ज़रूरत क्यों है',
    description: 'इन चारों से अधिक कुछ नहीं। हर scope Google Admin console में सूचीबद्ध है, जहाँ आप उसे देते हैं।',
    items: [
      {
        name: 'ईमेल भेजना',
        why: 'चुने हुए मेलबॉक्स से पहले ईमेल, फ़ॉलो-अप और जवाब भेजने के लिए।',
      },
      {
        name: 'ईमेल पढ़ना और व्यवस्थित करना',
        why: 'Nova द्वारा शुरू किए गए थ्रेड में जवाब पढ़ने और उनकी स्थिति अद्यतन रखने के लिए। स्थायी रूप से मिटाने की अनुमति नहीं देता।',
      },
      {
        name: 'calendars देखना और संपादित करना',
        why: 'आपके closers के लिए खाली समय खोजने और Google Meet लिंक वाले मीटिंग इवेंट बनाने के लिए।',
      },
      {
        name: 'आपके डोमेन के उपयोगकर्ता देखना (केवल पढ़ने के लिए)',
        why: 'आपकी टीम की सूची देखने के लिए, ताकि आप चुन सकें कि कौन-से मेलबॉक्स भेजेंगे और किसके calendars पर मीटिंग होगी। यह उपयोगकर्ताओं को बदल नहीं सकता।',
      },
    ],
  },
  faqs: [
    {
      question: 'domain-wide delegation क्या है?',
      answer: 'Google Workspace की एक सुविधा, जिसमें एडमिन किसी ऐप को पूरे डोमेन में विशेष अनुमतियाँ देता है, हर व्यक्ति के अलग-अलग साइन-इन करने के बजाय।',
    },
    {
      question: 'यह कौन सेट अप करे?',
      answer: 'एक Google Workspace एडमिन। यह आपकी संस्था के लिए एक बार किया जाता है।',
    },
    {
      question: 'क्या बाद में पहुँच हटाई जा सकती है?',
      answer: 'हाँ। एडमिन Google Admin में कभी भी 247Meetings को domain-wide delegation से हटा सकता है, जिससे सारी पहुँच बंद हो जाती है।',
    },
    {
      question: 'क्या आप बिना Workspace वाले Gmail खातों को सपोर्ट करते हैं?',
      answer: 'अभी नहीं। Workspace के बाहर के Gmail खातों का समर्थन विकास में है।',
    },
  ],
  cta: { title: 'हमारी मदद से Workspace कनेक्ट करें', description: 'डेमो में हम आपके एडमिन को पूरी प्रक्रिया समझा देंगे।' },
}
