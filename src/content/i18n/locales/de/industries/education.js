// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold E-Mails für EdTech- und Bildungsanbieter | 247Meetings',
    description:
      'Outbound für Schulen, Hochschulen und Universitäten: respektvolle E-Mails an Bildungsverantwortliche, Follow-ups rund um Schultermine und automatisch gebuchte Termine.',
  },
  hero: {
    eyebrow: 'Für Bildung',
    title: 'Outbound für Schulen, Hochschulen und Universitäten',
    description:
      'Käufer im Bildungsbereich richten sich nach Schulterminen und Budgetzyklen. Nova schreibt respektvolle E-Mails an Verantwortliche an Schulen und Hochschulen, folgt im richtigen Moment des Jahres nach und bucht Gespräche, wenn sie tatsächlich Zeit haben.',
    pains: ['Kaufzeitfenster, die an das Schuljahr gebunden sind', 'Viele Entscheidungsbeteiligte pro Entscheidung', 'Beschäftigte Mitarbeitende mit wenig Zeit für Anbieter'],
  },
  personas: {
    title: 'Zwei Käufer, die ein Bildungsanbieter ansprechen könnte',
    description: 'Beispiel-Personas für ein Unternehmen, das Software für die Unterrichtsplanung verkauft. Nur Mitarbeitende, niemals Schüler.',
    items: [
      {
        title: 'Leitung Unterricht und Lernen',
        company: 'Weiterführende Schule oder Schulverbund',
        pain: 'Lehrkräfte verbringen Abende mit Planung und Verwaltung.',
        tone: 'Herzlich und respektvoll gegenüber der Zeit der Lehrkräfte.',
        angle: 'Jede Woche Stunden zurück für die Lehrkräfte.',
      },
      {
        title: 'Leitung Digitales Lernen',
        company: 'Hochschule oder Universität',
        pain: 'Zu viele Tools und geringe Nutzung.',
        tone: 'Besonnen und evidenzorientiert.',
        angle: 'Weniger Tools und bessere Nutzung, mit einem klaren Pilotplan.',
      },
    ],
  },
  thread: {
    title: 'Ein Beispiel-Verlauf für Bildung',
    description: 'Von Nova für die Persona Leitung Unterricht und Lernen geschrieben. Namen sind fiktiv.',
    subject: 'Planungszeit für Ihre Lehrkräfte im nächsten Halbjahr',
    email: {
      from: 'Owen von Lessonvine',
      to: 'Grace T., Leitung Unterricht und Lernen',
      body: [
        'Hallo Grace,',
        'Viele Schulen überlegen, wie sie ihren Lehrkräften vor dem nächsten Halbjahr wieder Planungszeit verschaffen können. Lessonvine hilft Fachbereichen, Unterrichtspläne an einem Ort zu teilen und anzupassen.',
        'Wäre ein kurzes Gespräch vor Ende des Halbjahres hilfreich?',
        'Owen',
      ],
    },
    reply: { from: 'Grace T.', body: 'Ja, aber nicht vor den Prüfungen. Die erste Ferienwoche würde passen.' },
    nova: {
      from: 'Owen von Lessonvine',
      body: ['Verstanden, Grace. Hier sind einige Termine in der ersten Ferienwoche (Ihre Zeitzone):'],
      slots: ['Mo 10:00', 'Di 13:30', 'Mi 11:00'],
      close: 'Wählen Sie einen aus, dann sende ich Ihnen eine Google-Meet-Einladung.',
    },
    outcome: 'Als Interessiert eingestuft · Di 13:30 mit Owen gebucht · Google-Meet-Link gesendet',
    notes: [
      { title: 'Passt zum Schuljahr', text: 'Der Zeitpunkt richtet sich nach dem nächsten Halbjahr, wenn Entscheidungen fallen.' },
      { title: 'Respektiert Prüfungen', text: 'Grace bat um einen Termin nach den Prüfungen, also schlug Nova diese Woche vor.' },
      { title: 'Nutzen zuerst für Lehrkräfte', text: 'Zeit zurück für Lehrkräfte statt Software-Funktionen.' },
      { title: 'Keine Schülerdaten', text: 'Informationen zu einzelnen Schülern tauchen nirgends auf.' },
    ],
  },
  plays: {
    title: 'Drei Vorgehensweisen, die in der Bildung funktionieren',
    items: [
      { title: 'Nach Schulterminen planen', text: 'Kampagnen vor Budget- und Planungsfenstern starten; Antworten während der Prüfungen zurückstellen.' },
      { title: 'Die ganze Gruppe erreichen', text: 'Getrennte Personas für Unterrichtsleitung, IT und Finanzen innerhalb derselben Einrichtung.' },
      { title: 'Ein Pilotprojekt anbieten', text: 'Machen Sie die erste Anfrage zu einem kleinen Pilotprojekt, das sich leichter genehmigen lässt.' },
    ],
  },
  compliance: {
    title: 'Compliance-Hinweise für Outreach im Bildungsbereich',
    points: [
      'Schreiben Sie Mitarbeitende nur an ihre dienstlichen Adressen an; kontaktieren Sie niemals Schüler.',
      'Halten Sie Schülerdaten aus Ihrem Outreach und Ihren Lead-Listen heraus. Gesetze wie FERPA in den USA schützen Schülerakten.',
      'Öffentliche Einrichtungen können Vergaberegeln haben; suggerieren Sie nicht, dass ein Kauf diese umgehen kann.',
      'Jede E-Mail enthält einen Abmeldelink und Ihre Postanschrift.',
    ],
    note: 'Allgemeine Informationen, keine Rechtsberatung.',
  },
  faqs: [
    { question: 'Können Kampagnen dem Schulkalender folgen?', answer: 'Ja. Starten und pausieren Sie Kampagnen rund um die Schultermine; zurückgestellte Antworten werden später wieder aufgenommen.' },
    { question: 'Können wir mehrere Personen an einer Schule kontaktieren?', answer: 'Ja, mit getrennten Personas für jede Rolle, damit jede E-Mail zu ihrem Leser passt.' },
    { question: 'Werden Schülerdaten verwendet?', answer: 'Nein. Importieren Sie nur Kontakte von Mitarbeitenden und halten Sie Schülerinformationen aus 247Meetings heraus.' },
  ],
  cta: { title: 'Bildungseinkäufer zur richtigen Zeit erreichen', description: 'Sehen Sie in einer Demo, wie Nova für einen Bildungsanbieter schreibt.' },
}
