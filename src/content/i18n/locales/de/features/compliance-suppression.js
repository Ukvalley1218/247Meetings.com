// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Compliance und Unterdrückungslisten für Kaltakquise-E-Mails | 247Meetings',
    description: 'Opt-outs, Abmeldungen und Bounces werden automatisch unterdrückt, mit Domain-Sperren über *@domain, List-Unsubscribe-Headern und einer Adresse in der Fußzeile.',
  },
  hero: {
    description: 'Wer Stopp sagt, hört nie wieder von Ihnen. Opt-outs, Abmeldungen und Bounces werden automatisch unterdrückt, und jede E-Mail enthält die Abmeldedaten, die Posteingangsanbieter erwarten.',
  },
  problem: {
    title: 'Einen Opt-out zu ignorieren kostet mehr als einen Lead',
    description: 'Wer gebeten hat, nicht mehr kontaktiert zu werden, und trotzdem eine E-Mail erhält, verliert Vertrauen, provoziert Beschwerden und kann gegen das Gesetz verstoßen.',
    before: {
      title: 'Opt-outs von Hand',
      points: [
        '„Streichen Sie mich“-Antworten, die im Posteingang untergehen',
        'Unterdrückungslisten unterscheiden sich zwischen Tools',
        'Konkurrenten und Kunden werden aus Versehen angeschrieben',
        'Abmeldelinks fehlen in manchen E-Mails',
      ],
    },
    after: {
      title: 'Mit 247Meetings',
      points: [
        'Opt-out-Antworten werden erkannt und unterdrückt',
        'Eine Unterdrückungsliste für jede Kampagne',
        'Ganze Domains blockiert mit *@domain',
        'Abmeldelink und Header in jeder E-Mail',
      ],
    },
  },
  benefitsTitle: 'Compliance wird für Sie übernommen',
  benefits: [
    {
      eyebrow: 'Erkennen',
      title: 'Opt-outs in klaren Worten',
      text: 'Kaum jemand klickt auf Abmelden. Stattdessen antworten die Leute mit „Nehmen Sie mich von Ihrer Liste“. Nova liest diese Antworten und unterdrückt die Adresse sofort.',
      bullets: [
        'Opt-out-Antworten erkannt',
        'Abmelde-Klicks erfasst',
        'Harte Bounces unterdrückt',
      ],
      link: {
        label: 'Mehr über die Antwortbearbeitung',
      },
    },
    {
      eyebrow: 'Sperren',
      title: 'Personen oder ganze Unternehmen unterdrücken',
      text: 'Fügen Sie einzelne Adressen hinzu oder sperren Sie eine ganze Domain, etwa *@ihrkunde.de. Importe und Kampagnen überspringen alles, was auf der Liste steht.',
      bullets: [
        'Unterdrückung auf Adressebene',
        'Unterdrückung auf Domain-Ebene mit *@domain',
        'Gilt für Importe und Kampagnen',
      ],
      link: {
        label: 'Mehr über Lead-Import',
      },
    },
    {
      eyebrow: 'Jede E-Mail',
      title: 'Abmeldedaten integriert',
      text: 'Jede E-Mail enthält einen Abmeldelink, einen List-Unsubscribe-Header für die Abmeldung mit einem Klick im Posteingang und die Postanschrift Ihres Unternehmens in der Fußzeile.',
      bullets: [
        'Abmeldelink',
        'List-Unsubscribe-Header',
        'Postanschrift in der Fußzeile',
      ],
      link: {
        label: 'Mehr über Tracking',
      },
    },
  ],
  steps: {
    title: 'Was passiert, wenn sich jemand abmeldet',
    items: [
      {
        title: 'Die Person sagt Stopp',
        text: 'Per Antwort, Abmeldelink oder Posteingangs-Button.',
      },
      {
        title: 'Erkannt',
        text: 'Nova erkennt die Anfrage.',
      },
      {
        title: 'Unterdrückt',
        text: 'Die Adresse kommt auf Ihre Unterdrückungsliste.',
      },
      {
        title: 'Respektiert',
        text: 'Keine Kampagne schreibt sie erneut an.',
      },
    ],
  },
  faqs: [
    {
      question: 'Macht 247Meetings meine Kaltakquise-E-Mails rechtskonform?',
      answer: 'Die Technik übernimmt das Tool: Opt-outs, Abmeldeheader und Angaben in der Fußzeile. Welche Gesetze gelten, hängt davon ab, wo Sie und Ihre Leads sich befinden. Klären Sie das mit Ihrer Rechtsberatung.',
    },
    {
      question: 'Kann ich eine bestehende Unterdrückungsliste importieren?',
      answer: 'Ja. Fügen Sie Adressen und Domains zu Ihrer Unterdrückungsliste hinzu, dann gelten sie für jede Kampagne.',
    },
    {
      question: 'Kann ich ein ganzes Unternehmen sperren?',
      answer: 'Ja. Verwenden Sie *@domain, um alle Adressen einer Domain zu unterdrücken, etwa bestehende Kunden oder Konkurrenten.',
    },
    {
      question: 'Gilt die Unterdrückung kampagnenübergreifend?',
      answer: 'Ja. Es gibt eine Unterdrückungsliste für Ihre Organisation, und jede Kampagne berücksichtigt sie.',
    },
  ],
  cta: {
    title: 'Jedes „Nein“ automatisch respektieren',
    description: 'Sehen Sie in der Demo, wie Unterdrückung und Abmeldungen funktionieren.',
  },
}
