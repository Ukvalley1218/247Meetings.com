// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Apollo, ZoomInfo और लीड-डेटा इंटीग्रेशन | 247Meetings',
    description:
      'Apollo, ZoomInfo, Lusha, Hunter, Clearbit, Cognism और Seamless 247Meetings कैटलॉग में हैं। उनके exports आज ही import करें; सीधे fetch करना जल्द आ रहा है।',
  },
  hero: {
    description:
      'उन डेटा providers से लीड लाएँ जिनके लिए आप पहले से भुगतान करते हैं। Apollo, ZoomInfo, Lusha, Hunter, Clearbit, Cognism और Seamless कैटलॉग में हैं। उनके CSV exports आज import करें; लीड सीधे fetch करना जल्द आ रहा है।',
    flows: ['Apollo', 'ZoomInfo', 'Lusha', 'Hunter', '+3 और'],
  },
  notice: {
    title: 'आज उपलब्ध: CSV import। जल्द आ रहा है: सीधा fetch।',
    text: 'Providers कैटलॉग में सूचीबद्ध हैं, लेकिन उनसे लीड अभी अपने-आप नहीं लाई जातीं। अपने provider से CSV export करें और import wizard उसे मैप, सत्यापित और साफ़ करता है।',
  },
  rowsTitle: 'Provider export से साफ़ लीड तक',
  rows: [
    {
      eyebrow: 'आज',
      title: 'किसी भी provider का export import करें',
      text: 'अपने provider से CSV export करके अपलोड करें। Nova confidence scores के साथ column mapping सुझाता है, ताकि provider के अलग-अलग column नाम अपने-आप मिल जाएँ।',
      bullets: ['किसी भी CSV export के साथ काम करता है', 'सुझाया गया column mapping', 'कम भरोसे वाले मिलान चिह्नित'],
      link: { label: 'lead import के बारे में', href: '/features/lead-import' },
      visual: 'import',
    },
    {
      eyebrow: 'हर import',
      title: 'किसी को ईमेल जाने से पहले सत्यापित',
      text: 'Provider का डेटा पुराना हो जाता है। verification funnel अमान्य और न पहुँचने वाले पते, और आपकी suppression list पर मौजूद हर व्यक्ति को हटाता है, इससे पहले कि कोई campaign उन्हें इस्तेमाल करे।',
      bullets: ['फ़ॉर्मेट और डिलीवरेबिलिटी जाँच', 'suppression list लागू', 'हर चरण पर गिनती'],
      link: { label: 'compliance और suppression के बारे में', href: '/features/compliance-suppression' },
      visual: 'suppression',
    },
  ],
  syncs: {
    title: 'कैटलॉग में providers',
    description: 'हर provider के लिए सीधा fetch नियोजित है। तब तक CSV import उपयोग करें।',
    columns: ['Provider', 'आज', 'सीधा fetch'],
    rows: [
      ['Apollo', { text: 'CSV import', tone: 'ok' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['ZoomInfo', { text: 'CSV import', tone: 'ok' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['Lusha', { text: 'CSV import', tone: 'ok' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['Hunter', { text: 'CSV import', tone: 'ok' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['Clearbit', { text: 'CSV import', tone: 'ok' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['Cognism', { text: 'CSV import', tone: 'ok' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
      ['Seamless', { text: 'CSV import', tone: 'ok' }, { text: 'जल्द आ रहा है', tone: 'warn' }],
    ],
  },
  setup: {
    title: 'तीन चरणों में provider की लीड import करें',
    steps: [
      { title: 'Export', text: 'अपने provider से सूची CSV के रूप में निर्यात करें।' },
      { title: 'Import', text: 'उसे अपलोड करें और सुझाया गया mapping पुष्टि करें।' },
      { title: 'सत्यापन', text: 'ख़राब और suppressed पते हटा दिए जाते हैं।' },
    ],
  },
  permissions: {
    title: 'आपके provider से हमें क्या चाहिए',
    description: 'CSV import के लिए कुछ नहीं: फ़ाइल आप खुद अपलोड करते हैं।',
    items: [
      {
        name: 'सीधे fetch के लिए, जारी होने पर',
        why: 'केवल वही लीड लाने के लिए जो आप माँगें, आपके अपने provider खाते और credits का उपयोग करते हुए।',
      },
    ],
  },
  faqs: [
    {
      question: 'क्या 247Meetings Apollo से लीड अपने-आप खींच सकता है?',
      answer: 'अभी नहीं। Apollo और अन्य providers कैटलॉग में हैं, और सीधा fetch जल्द आ रहा है। आज CSV निर्यात करके import करें।',
    },
    {
      question: 'क्या मुझे अपनी provider सदस्यता चाहिए?',
      answer: 'हाँ। आप अपने provider खाते से डेटा import करते हैं, और सीधा fetch भी आपके खाते और credits से चलेगा।',
    },
    {
      question: 'क्या provider का डेटा दोबारा सत्यापित होता है?',
      answer: 'हाँ। हर import, स्रोत चाहे जो हो, सत्यापन और आपकी suppression list से गुज़रता है।',
    },
    {
      question: 'मेरा provider सूची में नहीं है। क्या मैं फिर भी उपयोग कर सकता हूँ?',
      answer: 'हाँ। CSV export करने वाला कोई भी टूल import wizard के साथ काम करता है।',
    },
  ],
  cta: {
    title: 'अपनी provider सूची डेमो में लाएँ',
    description: 'हम उसे आपके साथ import करेंगे और दिखाएँगे कि सत्यापन के बाद क्या बचता है।',
  },
}
