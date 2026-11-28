// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'KI-Antwortbearbeitung für Kaltakquise-E-Mails | 247Meetings',
    description: 'Nova liest jede Antwort, ordnet sie einem von neun Typen zu und ergreift die passende Aktion: buchen, zurückstellen, sperren oder an einen Menschen übergeben.',
  },
  hero: {
    description: 'Nova liest jede Antwort auf Ihre Kaltakquise, erkennt, was gemeint ist, und handelt. Interessierte Kontakte erhalten Terminvorschläge, Abmeldungen werden gesperrt, und alles Heikle geht an einen Menschen.',
  },
  problem: {
    title: 'Bei Antworten geben Outbound-Tools auf',
    description: 'Die meisten Tools hören beim Versand auf. Die Antwort landet in einem geteilten Postfach und wartet, bis jemand Zeit hat.',
    before: {
      title: 'Antworten von Hand',
      points: [
        'Interessierte Kontakte warten Stunden, manchmal Tage',
        'Abwesenheitsnotizen lösen peinliche Follow-ups aus',
        'Abmeldewünsche werden übersehen und erneut angeschrieben',
        'Bounces schaden still Ihrer Domain',
      ],
    },
    after: {
      title: 'Antworten mit Nova',
      points: [
        'Jede Antwort wird beim Eingang gelesen und eingeordnet',
        'Interessierte erhalten Terminvorschläge im selben Thread',
        'Abmeldungen werden sofort gesperrt',
        'Heikle Antworten gehen an einen Menschen',
      ],
    },
  },
  benefitsTitle: 'Die richtige Aktion für jede Antwort',
  benefits: [
    {
      eyebrow: 'Interessiert',
      title: 'Interessierte Antworten bekommen einen Termin',
      text: 'Sagt ein Kontakt ja, antwortet Nova im selben Thread mit echten freien Zeiten aus dem Kalender Ihres Vertrieblers und bucht die gewählte.',
      bullets: [
        'Im selben Thread beantwortet',
        'Zeiten aus echter Verfügbarkeit',
        'Mit Google-Meet-Link gebucht',
      ],
      link: {
        label: 'Mehr zur automatischen Terminbuchung',
      },
    },
    {
      eyebrow: 'Heikel',
      title: 'Manche Antworten brauchen einen Menschen',
      text: 'Rechtliche Drohungen, Bitten um einen Anruf und Preisfragen außerhalb Ihres Leitfadens werden nicht automatisch beantwortet. Sie landen in Ihrer Übergabe-Warteschlange.',
      bullets: [
        'Rechtliche Drohungen pausiert und markiert',
        '„Rufen Sie mich an“ geht an einen Vertriebler',
        'Preise außerhalb des Leitfadens eskaliert',
      ],
      link: {
        label: 'Mehr zur Übergabe an Menschen',
      },
    },
    {
      eyebrow: 'Abmeldungen',
      title: '„Bitte entfernen“ heißt entfernt',
      text: 'Eine Abmeldung in einer Antwort wird genauso behandelt wie ein Klick auf „Abmelden“. Die Adresse kommt auf Ihre Sperrliste und erhält nie wieder eine E-Mail.',
      bullets: [
        'Abmeldetext erkannt',
        'Zur Sperrliste hinzugefügt',
        'Bounces noch am selben Tag bearbeitet',
      ],
      link: {
        label: 'Mehr zu Compliance und Sperrlisten',
      },
    },
  ],
  table: {
    eyebrow: 'Antworttypen',
    title: 'Neun Antworttypen, jeweils eine Aktion',
    description: 'Jede Antwort wird einem dieser Typen zugeordnet. Liegt Nova falsch, können Sie jede Antwort neu einordnen.',
    columns: [
      'Antworttyp',
      'Beispiel',
      'Was Nova tut',
    ],
    rows: [
      [
        {
          text: 'Interessiert',
        },
        '„Klingt hilfreich, können wir sprechen?“',
        'Schlägt Zeiten vor und bucht den Termin',
      ],
      [
        {
          text: 'Einwand',
        },
        '„Wir nutzen dafür schon ein Tool.“',
        'Geht auf den Einwand ein, im Rahmen Ihres Leitfadens',
      ],
      [
        {
          text: 'Gerade nicht',
        },
        '„Vielleicht nächstes Quartal.“',
        'Stellt den Kontakt zurück und greift ihn später wieder auf',
      ],
      [
        {
          text: 'Abwesend',
        },
        '„Ab dem 14. wieder da.“',
        'Pausiert und macht nach dem Rückkehrdatum weiter',
      ],
      [
        {
          text: 'Abmeldung',
        },
        '„Bitte entfernen Sie mich.“',
        'Sperrt die Adresse sofort',
      ],
      [
        {
          text: 'Rechtliche Drohung',
        },
        '„Ich werde das melden.“',
        'Stoppt den Thread und übergibt an einen Menschen',
      ],
      [
        {
          text: 'Anrufwunsch',
        },
        '„Rufen Sie mich einfach an.“',
        'Übergibt den Kontakt an einen Vertriebler',
      ],
      [
        {
          text: 'Weitergeleitet',
        },
        '„Ich nehme meinen Kollegen Sam dazu.“',
        'Führt das Gespräch mit dem neuen Kontakt weiter',
      ],
      [
        {
          text: 'Bounce',
        },
        'Unzustellbarkeitsmeldung',
        'Sperrt die Adresse und zählt sie für die Auto-Bremse',
      ],
    ],
  },
  steps: {
    title: 'Was passiert, wenn eine Antwort eingeht',
    items: [
      {
        title: 'Lesen',
        text: 'Die Antwort wird ihrem Kontakt und Thread zugeordnet.',
      },
      {
        title: 'Einordnen',
        text: 'Nova wählt einen der neun Antworttypen.',
      },
      {
        title: 'Handeln',
        text: 'Buchen, antworten, zurückstellen, sperren oder übergeben.',
      },
      {
        title: 'Protokollieren',
        text: 'Die Aktion erscheint im Aktivitäts-Feed des Agenten.',
      },
    ],
  },
  faqs: [
    {
      question: 'Was, wenn Nova eine Antwort falsch einordnet?',
      answer: 'Sie können jede Antwort neu einordnen, und ab dann läuft die Aktion für den neuen Typ.',
    },
    {
      question: 'Beantwortet Nova Einwände selbstständig?',
      answer: 'Auf den höheren Autonomiestufen ja, im Rahmen Ihres Leitfadens. Auf Stufe 1 wartet jede Antwort auf Ihre Freigabe.',
    },
    {
      question: 'Werden Follow-ups storniert, wenn jemand antwortet?',
      answer: 'Ja. Jede Antwort stoppt die restlichen Schritte in der Sequenz dieses Kontakts.',
    },
    {
      question: 'Beeinflussen Bounces meinen Versand?',
      answer: 'Unzustellbare Adressen werden gesperrt, und die Bounce-Rate fließt in die Auto-Bremse ein, die den Versand pausiert, wenn sie zu hoch steigt.',
    },
  ],
  cta: {
    title: 'Lassen Sie interessierte Antworten nicht kalt werden',
    description: 'Senden Sie während der Demo eine Testantwort und sehen Sie zu, wie Nova sie bearbeitet.',
  },
}
