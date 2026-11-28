// DRAFT translation by Claude — needs native-speaker review before launch.
export const trustPage = {
  meta: {
    title: 'Trust Center: Unterauftragsverarbeiter und Daten | 247Meetings',
    description:
      'Das Trust Center von 247Meetings: Sicherheitslage, Unterauftragsverarbeiter, Datenstandort, Rechtsdokumente und wie Sie ein Sicherheitsproblem melden.',
  },
  hero: {
    eyebrow: 'Trust Center',
    title: 'Trust Center',
    description:
      'Alles, was Ihre Sicherheits-, Rechts- und Einkaufsabteilung braucht, an einem Ort: wie wir Daten schützen, wer sie verarbeitet, wo sie liegen und welche Dokumente sie regeln.',
  },
  pillars: [
    { title: 'Sicherheit', text: 'Berechtigungen, Rollen, 2FA, Audit-Protokoll und Domainsicherheit.', link: 'Zur Sicherheitsübersicht' },
    { title: 'Rechtsdokumente', text: 'Datenschutzerklärung, AGB, AVV, Cookie-Richtlinie und Nutzungsrichtlinie.', link: 'Dokumente ansehen' },
    { title: 'Verantwortungsvolle KI', text: 'Autonomiestufen, Übergabe an Menschen und ein vollständiges Aktionsprotokoll.', link: 'Über Autonomiestufen' },
  ],
  subprocessors: {
    title: 'Unterauftragsverarbeiter',
    description: 'Dritte, die Kundendaten in unserem Auftrag verarbeiten.',
    columns: ['Unterauftragsverarbeiter', 'Zweck', 'Betroffene Daten', 'Standort'],
    rows: [
      ['Google LLC', 'Gmail- und Google-Calendar-APIs über Ihren Workspace', 'E-Mails, Antworten, Kalendertermine, Verzeichnisbenutzer', 'Je nach Ihren Google-Workspace-Einstellungen'],
      [{ text: 'KI-Modellanbieter (noch zu bestätigen)', tone: 'warn' }, 'Entwerfen von E-Mails und Klassifizieren von Antworten', 'E-Mail-Inhalte, Persona- und Lead-Details', { text: 'Noch zu bestätigen', tone: 'warn' }],
      [{ text: 'Hosting-Anbieter (noch zu bestätigen)', tone: 'warn' }, 'Hosting der Anwendung und Datenbank', 'Alle Kundendaten', { text: 'Noch zu bestätigen', tone: 'warn' }],
      [{ text: 'E-Mail-Anbieter (noch zu bestätigen)', tone: 'warn' }, 'Produkt- und Newsletter-E-Mails', 'Name und E-Mail-Adresse', { text: 'Noch zu bestätigen', tone: 'warn' }],
      [{ text: 'Analytics (nach Einwilligung)', tone: 'warn' }, 'Website-Analytics, nur nach Cookie-Einwilligung', 'Nutzungsdaten', { text: 'Noch zu bestätigen', tone: 'warn' }],
    ],
    note: 'Diese Liste ist ein Platzhalter, bis sie mit unseren Rechtsberatern final abgestimmt ist. Wir informieren Kunden über Änderungen, wie im AVV beschrieben.',
  },
  data: [
    { term: 'Datenstandort', value: 'Noch mit der Entwicklung zu klären' },
    { term: 'Datenaufbewahrung', value: 'Noch zu klären; beschrieben in der Datenschutzerklärung und im AVV' },
    { term: 'Zugriff auf Kundendaten', value: 'Auf Ihre Organisation beschränkt; der Google-Zugriff wird von Ihrem Administrator erteilt und ist widerrufbar' },
    { term: 'Löschanfragen', value: 'Kontaktieren Sie uns; Bearbeitung wie im AVV beschrieben' },
  ],
  documents: [
    { label: 'Datenschutzerklärung' },
    { label: 'Nutzungsbedingungen' },
    { label: 'Auftragsverarbeitungsvertrag (AVV)' },
    { label: 'Cookie-Richtlinie' },
    { label: 'Richtlinie zur akzeptablen Nutzung' },
  ],
  faqs: [
    { question: 'Können Sie unseren AVV oder Fragebogen unterzeichnen?', answer: 'Schicken Sie uns Ihre Unterlagen, und wir prüfen sie mit unserem Rechtsteam.' },
    { question: 'Verwenden Sie Kundendaten, um KI-Modelle zu trainieren?', answer: 'Das wird vor dem Start anhand der Bedingungen unseres KI-Anbieters bestätigt. Fragen Sie uns nach dem aktuellen Stand.' },
    { question: 'Wie erfahren wir von Änderungen bei Unterauftragsverarbeitern?', answer: 'Wie im Auftragsverarbeitungsvertrag beschrieben.' },
  ],
  cta: { title: 'Brauchen Sie etwas für Ihre Prüfung?', description: 'Sprechen Sie mit unserem Team über Dokumentation, Fragebögen und Ihre Anforderungen.' },
  labels: {
    home: 'Startseite',
    trustCenter: 'Trust Center',
    subprocessors: 'Unterauftragsverarbeiter',
    yourData: 'Ihre Daten',
    dataTitle: 'Wo sie liegen und wer sie sehen kann',
    documents: 'Dokumente',
    legalTitle: 'Rechtsdokumente',
    faqTitle: 'Fragen zum Vertrauen',
    toConfirm: 'Noch zu bestätigen',
  },
}
