// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'KI-Outreach für Recruiter | 247Meetings',
    description: 'Erreichen Sie Kandidaten und Hiring Manager mit persönlichen E-Mails, folgen Sie automatisch nach und buchen Sie Screening- und Kennenlerngespräche direkt in Ihren Kalender.',
  },
  hero: {
    eyebrow: 'Für Recruiter',
    description: 'Recruiting beruht auf zwei Arten von Outreach: Kandidaten für die Stellen, die Sie besetzen, und Kunden, die einstellen könnten. Nova schreibt beiden im passenden Ton, folgt nach und bucht die Gespräche in Ihrem Kalender.',
    pains: [
      'Zu viele Stellen, zu wenige Stunden',
      'Kandidaten, die antworten und dann verstummen',
      'Business Development kommt immer zuletzt',
    ],
  },
  beforeAfter: {
    title: 'Stellen besetzen und zugleich Kunden gewinnen',
    description: 'Wenn das Tagesgeschäft ausgelastet ist, steht das Business Development still. Mit Nova laufen beide jeden Tag.',
    before: {
      title: 'Recruiting-Outreach heute',
      points: [
        'Kandidaten-Nachrichten, die von Hand kopiert und angepasst werden',
        'Follow-ups, die bei neuen Stellen vergessen werden',
        'Screening-Gespräche, die über mehrere E-Mails vereinbart werden',
        'Kunden-Outreach, der in die Freitagnachmittage gequetscht wird',
      ],
    },
    after: {
      title: 'Recruiting-Outreach mit Nova',
      points: [
        'Persönliche E-Mails pro Kandidat und pro Kunden-Persona',
        'Follow-ups, bis eine Antwort kommt',
        'Screening-Gespräche direkt in Ihrem Kalender gebucht',
        'Kundenkampagnen laufen parallel zu den Kandidatenkampagnen',
      ],
    },
  },
  workflows: {
    title: 'Vier Abläufe, die Recruiter an Nova übergeben',
    description: 'Was jeden einzelnen auslöst, was Nova tut und was bei Ihnen bleibt.',
    items: [
      {
        title: 'Kandidaten-Outreach pro Stelle',
        text: 'Legen Sie pro Stelle eine Persona an, und Nova schreibt jedem Kandidaten darüber, was er tut.',
        steps: [
          {
            who: 'trigger',
            text: 'Sie importieren Kandidaten für eine neue Stelle',
          },
          {
            who: 'nova',
            text: 'Schreibt eine persönliche erste E-Mail zur Stelle',
          },
          {
            who: 'you',
            text: 'Geben Sie zu Beginn die ersten E-Mails frei',
          },
        ],
      },
      {
        title: 'Screening-Gespräche buchen',
        text: 'Interessierte Kandidaten bekommen Zeiten für ein Gespräch im selben Verlauf.',
        steps: [
          {
            who: 'trigger',
            text: 'Ein Kandidat antwortet mit Interesse',
          },
          {
            who: 'nova',
            text: 'Bietet Termine an und bucht einen Google-Meet-Call',
          },
          {
            who: 'you',
            text: 'Führen Sie das Screening-Gespräch',
          },
        ],
      },
      {
        title: 'Business Development am Laufen halten',
        text: 'Eine eigene Kampagne erreicht Hiring Manager bei Zielunternehmen.',
        steps: [
          {
            who: 'trigger',
            text: 'Eine Kundenkampagne ist live',
          },
          {
            who: 'nova',
            text: 'Versendet, folgt nach und beantwortet Antworten',
          },
          {
            who: 'you',
            text: 'Führen Sie die Kennenlerngespräche, die gebucht werden',
          },
        ],
      },
      {
        title: 'Jedes „kein Interesse“ respektieren',
        text: 'Kandidaten, die absagen, werden nie wieder angeschrieben.',
        steps: [
          {
            who: 'trigger',
            text: 'Ein Kandidat meldet sich ab',
          },
          {
            who: 'nova',
            text: 'Unterdrückt ihn in allen Kampagnen',
          },
          {
            who: 'you',
            text: 'Nichts von Hand zu erfassen',
          },
        ],
      },
    ],
  },
  recommended: [
    'icp-personas',
    'auto-booking',
    'compliance-suppression',
  ],
  quote: {
    text: 'Nova bucht meine Screening-Gespräche, während ich in Interviews bin, und unsere Kundenkampagne läuft endlich jede Woche, statt wenn ich Zeit finde.',
    name: 'Aisha Mensah',
    role: 'Partnerin, Fernhill & Co',
  },
  faqs: [
    {
      question: 'Kann ich Kandidaten- und Kunden-Outreach gleichzeitig betreiben?',
      answer: 'Ja. Nutzen Sie getrennte Personas und Kampagnen für Kandidaten und Kunden. Jede wird in ihrem eigenen Ton geschrieben.',
    },
    {
      question: 'Darf man Kandidaten kalt anschreiben?',
      answer: 'Die Regeln hängen davon ab, wo Sie und Ihre Kandidaten sich befinden. 247Meetings übernimmt Opt-outs, Abmeldelinks und Unterdrückung, prüfen Sie lokale Regeln aber mit Ihrer Rechtsberatung.',
    },
    {
      question: 'Kann ich Kandidaten aus meinem ATS importieren?',
      answer: 'Exportieren Sie eine CSV-Datei aus Ihrem ATS und nutzen Sie den Import-Assistenten. Er prüft die Adressen und wendet Ihre Unterdrückungsliste an.',
    },
    {
      question: 'Was, wenn ein Kandidat ein Telefongespräch möchte?',
      answer: 'Anrufwünsche werden an Sie übergeben, statt eine automatische Antwort zu erhalten.',
    },
  ],
  cta: {
    title: 'Verbringen Sie Ihre Zeit mit Vermittlungen, nicht mit Follow-ups',
    description: 'Sehen Sie Kandidaten- und Kundenkampagnen in einer Demo nebeneinander.',
  },
}
