// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Gmail-Integration für KI-Kaltakquise | 247Meetings',
    description:
      'Nova sendet über Ihre eigenen Gmail-Postfächer in Google Workspace, liest Antworten im selben Verlauf und speichert jede Unterhaltung in Ihrem Ordner Gesendet.',
  },
  hero: {
    description:
      'Nova sendet über die echten Gmail-Postfächer Ihres Teams in Google Workspace, nicht über einen gemeinsamen Server. E-Mails liegen in Ihrem Ordner Gesendet, Antworten landen im selben Verlauf, und Interessenten sehen eine normale Unterhaltung mit Ihrem Team.',
    flows: ['Ausgehende E-Mails', 'Eingehende Antworten', 'Eingehende Bounces'],
  },
  rowsTitle: 'Was Nova mit Gmail macht',
  rows: [
    {
      eyebrow: 'Senden',
      title: 'Aus Ihrem Postfach gesendet, in Ihrem Namen',
      text: 'Jede erste E-Mail, jedes Follow-up und jede Antwort geht über Gmail als Inhaber des Postfachs hinaus. Jedes Postfach hat eine eigene Hochlauf-Obergrenze und sendet nur in den Geschäftszeiten des Leads.',
      bullets: ['Echte Postfächer auf Ihrer Domain', 'Tägliche Obergrenzen pro Postfach', 'Exakte „Re:“-Verläufe'],
      link: { label: 'Über Follow-up-Sequenzen', href: '/features/follow-up-sequences' },
    },
    {
      eyebrow: 'Lesen',
      title: 'Antworten aus dem Verlauf übernommen',
      text: 'Wenn ein Lead antwortet, landet die Antwort im selben Gmail-Verlauf. Nova liest sie, ordnet sie ein und handelt entsprechend, vom Buchen eines Termins bis zum Unterdrücken einer Abmeldung.',
      bullets: ['Neun Antworttypen', 'Bounces werden erkannt', 'Follow-ups stoppen bei einer Antwort'],
      link: { label: 'Über die Antwortbearbeitung', href: '/features/reply-handling' },
    },
  ],
  syncs: {
    title: 'Was zwischen Gmail und 247Meetings übertragen wird',
    columns: ['Daten', 'Richtung', 'Wofür es genutzt wird'],
    rows: [
      ['Ausgehende E-Mails', { text: '247Meetings → Gmail', tone: 'accent' }, 'Erste E-Mails, Follow-ups und Antworten, aus Ihrem Postfach gesendet und in Gesendet gespeichert'],
      ['Antworten', { text: 'Gmail → 247Meetings', tone: 'ok' }, 'Von Nova eingeordnet und bearbeitet: gebucht, zurückgestellt oder übergeben'],
      ['Verlauf und Betreff', { text: 'In beide Richtungen', tone: 'neutral' }, 'Hält jedes Follow-up und jede Antwort in einem „Re:“-Verlauf'],
      ['Bounces', { text: 'Gmail → 247Meetings', tone: 'ok' }, 'Zurückgewiesene Adressen werden unterdrückt und zählen zur automatischen Bremse'],
    ],
  },
  setup: {
    title: 'Gmail in drei Schritten verbinden',
    steps: [
      { title: 'In Google Admin autorisieren', text: 'Ein Workspace-Administrator erteilt 247Meetings die domainweite Delegation mit den aufgeführten Berechtigungen.' },
      { title: 'Postfächer auswählen', text: 'Wählen Sie, von welchen Team-Postfächern Nova senden darf.' },
      { title: 'Hochlauf starten', text: 'Jedes Postfach startet nach einer DNS-Prüfung mit einem Hochlauf-Plan.' },
    ],
  },
  permissions: {
    title: 'Die Gmail-Berechtigungen, die wir anfragen, und warum',
    description: 'Der Gmail-Zugriff wird über die domainweite Delegation in Google Workspace erteilt. Dies sind die beteiligten Gmail-Berechtigungen.',
    items: [
      {
        name: 'E-Mails in Ihrem Namen senden',
        why: 'Um erste E-Mails, Follow-ups und Antworten aus den von Ihnen gewählten Postfächern zu senden.',
      },
      {
        name: 'E-Mails lesen und organisieren',
        why: 'Um Antworten in den von Nova gestarteten Verläufen zu lesen und deren Status aktuell zu halten. Dauerhaftes Löschen von E-Mails ist nicht erlaubt.',
      },
    ],
    note: 'Kalender- und Verzeichnisberechtigungen werden auf der Seite zu Google Workspace erklärt.',
    noteLink: { label: 'Google-Workspace-Integration', href: '/integrations/google-workspace' },
  },
  faqs: [
    {
      question: 'Funktioniert es mit einer persönlichen @gmail.com-Adresse?',
      answer: 'Noch nicht. Heute benötigt 247Meetings Google Workspace. Die Unterstützung für Gmail-Konten außerhalb von Workspace ist in Arbeit.',
    },
    {
      question: 'Erscheinen die E-Mails in meinem Ordner Gesendet?',
      answer: 'Ja. Die E-Mails werden aus Ihrem eigenen Postfach gesendet und erscheinen daher wie jede von Ihnen geschriebene E-Mail in Gesendet.',
    },
    {
      question: 'Kann ich mehrere Postfächer verbinden?',
      answer: 'Ja. Jedes Postfach wird einzeln verbunden, mit eigenem Hochlauf-Plan und eigener Tagesobergrenze.',
    },
    {
      question: 'Mit welchen E-Mails arbeitet Nova?',
      answer: 'Nova arbeitet mit den Verläufen, die seine Kampagnen starten, und den Antworten darauf.',
    },
  ],
  cta: { title: 'Ihre Postfächer, auf Autopilot', description: 'Verbinden Sie ein Testpostfach mit uns in einer 30-minütigen Demo.' },
}
