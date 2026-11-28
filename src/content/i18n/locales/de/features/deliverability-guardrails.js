// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Zustellbarkeitsschutz für E-Mails, eingebaut | 247Meetings',
    description: 'Eine organisationsweite Auto-Bremse bei Bounce- und Beschwerderaten, automatische Postfach-Pausen, DNS- und Blacklist-Prüfungen sowie Sperrlisten schützen Ihre Domain.',
  },
  hero: {
    description: 'Nova versendet von Ihrer echten Domain, deshalb ist es darauf ausgelegt, sie zu schützen. Schutzmechanismen überwachen jedes Postfach und stoppen den Versand automatisch, bevor aus einem schlechten Tag ein schlechter Ruf wird.',
  },
  problem: {
    title: 'Eine schlechte Woche kann ein Jahr Reputation zunichtemachen',
    description: 'Die meisten Teams bemerken ein Zustellbarkeitsproblem erst, wenn keine Antworten mehr kommen. Dann ist der Schaden schon da.',
    before: {
      title: 'Zustellbarkeit heute',
      points: [
        'Bounce-Spitzen fallen erst Tage später auf',
        'Ein fehlerhafter DNS-Eintrag bleibt unbemerkt',
        'Neue Postfächer senden sofort mit voller Menge',
        'Niemand fühlt sich zuständig, wenn es passiert',
      ],
    },
    after: {
      title: 'Mit eingebauten Schutzmechanismen',
      points: [
        'Der Versand pausiert, wenn Raten Ihre Grenzwerte überschreiten',
        'SPF, DKIM, DMARC und Tracking-Einträge geprüft',
        'Neue Postfächer fahren langsam hoch',
        'Jedes Problem eröffnet einen Vorfall',
      ],
    },
  },
  benefitsTitle: 'Schutz, der von selbst läuft',
  benefits: [
    {
      eyebrow: 'Hochlauf',
      title: 'Neue Postfächer starten langsam',
      text: 'Jedes Postfach folgt einer Hochlaufkurve mit einem Tageslimit, das über Wochen wächst. Auffällige Postfächer werden automatisch pausiert.',
      bullets: [
        'Hochlaufkurven pro Postfach',
        'Tageslimits',
        'Automatische Postfach-Pause',
      ],
      link: {
        label: 'Mehr zum Postfach-Warm-up',
      },
    },
    {
      eyebrow: 'Auto-Bremse',
      title: 'Eine Notbremse für Ihre ganze Organisation',
      text: 'Legen Sie Grenzwerte für Bounce- und Beschwerderaten fest. Werden sie überschritten, stoppt der Versand in der gesamten Organisation, ein Vorfall wird eröffnet und Ihr Team informiert.',
      bullets: [
        'Grenzwert für die Bounce-Rate',
        'Grenzwert für die Beschwerderate',
        'Vorfall automatisch eröffnet',
      ],
      link: {
        label: 'Mehr zu Vorfällen und Auto-Bremse',
      },
    },
    {
      eyebrow: 'Hygiene',
      title: 'Nie zweimal die falsche Person anschreiben',
      text: 'Abmeldungen, Abbestellungen und Hard Bounces kommen auf eine Sperrliste, die jede Kampagne beachtet. Sperren Sie ganze Domains mit *@domain.',
      bullets: [
        'Sperrung von E-Mails und Domains',
        'Abmeldungen in Antworten erkannt',
        'Gilt für jede Kampagne',
      ],
      link: {
        label: 'Mehr zu Compliance und Sperrlisten',
      },
    },
  ],
  steps: {
    title: 'So wird Ihre Domain geschützt',
    items: [
      {
        title: 'Prüfen',
        text: 'DNS-Einträge und Blacklists werden geprüft.',
      },
      {
        title: 'Hochfahren',
        text: 'Neue Postfächer steigern das Volumen schrittweise.',
      },
      {
        title: 'Überwachen',
        text: 'Bounce- und Beschwerderaten werden verfolgt.',
      },
      {
        title: 'Bremsen',
        text: 'Der Versand pausiert, wenn Grenzwerte überschritten werden.',
      },
      {
        title: 'Erholen',
        text: 'Ein Vorfall führt durch die Behebung, dann läuft der Versand weiter.',
      },
    ],
  },
  faqs: [
    {
      question: 'Garantieren Sie die Zustellung im Posteingang?',
      answer: 'Das kann niemand ehrlich garantieren. Wir halten die Mengen vernünftig, prüfen Ihr Setup und stoppen den Versand schnell, wenn etwas nicht stimmt.',
    },
    {
      question: 'Welche DNS-Einträge werden geprüft?',
      answer: 'SPF, DKIM und DMARC für Ihre Versanddomain sowie der CNAME für Ihre eigene Tracking-Domain.',
    },
    {
      question: 'Was passiert, wenn die Auto-Bremse greift?',
      answer: 'Der Versand pausiert in Ihrer gesamten Organisation, und ein Vorfall mit Zeitleiste wird eröffnet. Ist die Ursache behoben, löst ein Admin die Bremse.',
    },
    {
      question: 'Kann ich eigene Grenzwerte festlegen?',
      answer: 'Ja. Die Schwellen für Bounces und Beschwerden sind Einstellungen, die Sie steuern.',
    },
  ],
  cta: {
    title: 'Schützen Sie Ihre Domain vom ersten Tag an',
    description: 'Wir prüfen Ihr DNS-Setup live während der Demo.',
  },
}
