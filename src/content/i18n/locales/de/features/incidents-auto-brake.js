// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'E-Mail-Versand-Warnungen und Auto-Bremse | 247Meetings',
    description: 'Wenn Bounce- oder Beschwerdequoten Ihre Grenzen überschreiten, stoppt der Versand und ein Vorfall wird mit Zeitleiste eröffnet. Bestätigen, beheben und abschließen.',
  },
  hero: {
    description: 'Probleme beim Versand sollten nicht darauf warten, dass jemand sie bemerkt. Wird eine Grenze überschritten, stoppt Nova den Versand, eröffnet einen Vorfall mit Zeitleiste und informiert Ihr Team.',
  },
  problem: {
    title: 'Stille Ausfälle sind die teuersten',
    description: 'Eine Bounce-Spitze am Montag, die niemand vor Freitag bemerkt, kann Wochen an Reputation kosten.',
    before: {
      title: 'Probleme heute',
      points: [
        'Spitzen fallen erst Tage später im Bericht auf',
        'Der Versand läuft weiter, während sich alles verschlechtert',
        'Keine Aufzeichnung, was passiert ist oder wer es behoben hat',
        'Dasselbe Problem kehrt im nächsten Monat zurück',
      ],
    },
    after: {
      title: 'Mit Vorfällen und Auto-Bremse',
      points: [
        'Grenzwerte werden laufend geprüft',
        'Der Versand stoppt, sobald sie überschritten werden',
        'Eine Zeitleiste, was passiert ist und wer gehandelt hat',
        'Bestätigen und abschließen, mit dokumentiertem Verlauf',
      ],
    },
  },
  benefitsTitle: 'Zuerst stoppen, dann beheben',
  benefits: [
    {
      eyebrow: 'Überwachung',
      title: 'Von Ihnen festgelegte Grenzwerte, die ständig geprüft werden',
      text: 'Bounce- und Beschwerdequoten werden anhand der von Ihnen gewählten Schwellenwerte verfolgt. DNS- und Blacklist-Prüfungen laufen parallel.',
      bullets: [
        'Schwellenwert für Bounce-Rate',
        'Schwellenwert für Beschwerderate',
        'DNS- und Blacklist-Prüfungen',
      ],
      link: {
        label: 'Mehr über Zustellbarkeits-Schutzmechanismen',
      },
    },
    {
      eyebrow: 'Bremse',
      title: 'Ein Postfach oder die ganze Organisation',
      text: 'Ein auffälliges Postfach wird allein pausiert. Überschreiten die Quoten die Grenze der gesamten Organisation, stoppt die Auto-Bremse den gesamten Versand, bis ein Administrator sie aufhebt.',
      bullets: [
        'Automatische Pause des Postfachs',
        'Organisationsweite Auto-Bremse',
        'Freigabe durch Administrator',
      ],
      link: {
        label: 'Mehr über das Aufwärmen von Postfächern',
      },
    },
    {
      eyebrow: 'Abschließen',
      title: 'Ein klares Protokoll jedes Vorfalls',
      text: 'Jeder Vorfall hat eine Zeitleiste: was ihn ausgelöst hat, was pausiert wurde, wer ihn bestätigt hat und wie er abgeschlossen wurde.',
      bullets: [
        'Zeitleiste des Vorfalls',
        'Bestätigen und abschließen',
        'Im Aktivitätsfeed sichtbar',
      ],
    },
  ],
  steps: {
    title: 'Der Lebenszyklus eines Vorfalls',
    items: [
      {
        title: 'Auslöser',
        text: 'Eine Quote überschreitet Ihre Grenze.',
      },
      {
        title: 'Pause',
        text: 'Das Postfach oder die Organisation stoppt den Versand.',
      },
      {
        title: 'Eröffnen',
        text: 'Ein Vorfall wird erstellt und das Team informiert.',
      },
      {
        title: 'Bestätigen',
        text: 'Jemand übernimmt die Verantwortung.',
      },
      {
        title: 'Abschließen',
        text: 'Die Ursache wird behoben und der Versand wird fortgesetzt.',
      },
    ],
  },
  faqs: [
    {
      question: 'Was löst einen Vorfall aus?',
      answer: 'Das Überschreiten Ihrer Bounce- oder Beschwerde-Schwellen, eine pausierte Postfach-Einstellung sowie Probleme, die DNS- oder Blacklist-Prüfungen finden.',
    },
    {
      question: 'Wer kann die Auto-Bremse aufheben?',
      answer: 'Administratoren. Die Bremse bleibt aktiv, bis jemand mit dieser Berechtigung sie aufhebt.',
    },
    {
      question: 'Stoppt ein Vorfall bei einem Postfach alles?',
      answer: 'Nein. Ein einzelnes Postfach wird allein pausiert. Nur die organisationsweiten Grenzen stoppen den gesamten Versand.',
    },
    {
      question: 'Kann ich frühere Vorfälle einsehen?',
      answer: 'Ja. Abgeschlossene Vorfälle behalten ihre Zeitleisten, sodass Sie Muster erkennen können.',
    },
  ],
  cta: {
    title: 'Erkennen Sie Probleme, bevor sie Sie Geld kosten',
    description: 'Sehen Sie in einer Demo, wie Vorfälle und die Auto-Bremse funktionieren.',
  },
}
