// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold E-Mails für Beratungsunternehmen | 247Meetings',
    description:
      'Outbound für Beratungen: durchdachte E-Mails auf Partnerniveau, Follow-ups, die nie aufdringlich wirken, und Erstgespräche direkt in den Kalendern der Partner.',
  },
  hero: {
    eyebrow: 'Für Beratungen',
    title: 'Outbound für Beratungsunternehmen, in der Stimme eines Partners',
    description:
      'Beratung wird über Vertrauen verkauft, und Partner haben keine Zeit für Akquise. Nova schreibt durchdachte E-Mails auf Augenhöhe, folgt nach, ohne zu drängen, und bucht Erstgespräche direkt in die Kalender der Partner.',
    pains: ['Die Pipeline hängt von den Netzwerken weniger Partner ab', 'Keine Zeit für Akquise zwischen den Projekten', 'Starke Schwankungen bei der Auslastung'],
  },
  personas: {
    title: 'Zwei Käufer, die eine Beratung ansprechen könnte',
    description: 'Beispiel-Personas für eine Operations-Beratung.',
    items: [
      {
        title: 'Chief Operating Officer',
        company: 'Mittelständisches Unternehmen, 500–5.000 Mitarbeitende',
        pain: 'Ein Transformationsprogramm, das ins Stocken geraten ist.',
        tone: 'Partnerschaftlich und durchdacht. Erst die Erkenntnis, dann die Leistungen.',
        angle: 'Eine konkrete Beobachtung, warum Programme wie seines ins Stocken geraten.',
      },
      {
        title: 'Leiter Strategie',
        company: 'Schnell wachsendes Unternehmen, das die nächste Phase plant',
        pain: 'Zu viele Prioritäten und zu wenig Kapazität, um sie zu bewerten.',
        tone: 'Prägnant und analytisch.',
        angle: 'Ein strukturierter Weg zur Entscheidung, keine weiteren Folien.',
      },
    ],
  },
  thread: {
    title: 'Ein Beispiel-Verlauf für Beratung',
    description: 'Von Nova für die COO-Persona geschrieben. Namen und Unternehmen sind fiktiv.',
    subject: 'Warum Operations-Programme im zweiten Jahr stocken',
    email: {
      from: 'Claire von Halden Partners',
      to: 'Peter M., COO',
      body: [
        'Hallo Peter,',
        'Operations-Programme stocken oft im zweiten Jahr, wenn die schnellen Erfolge erzielt sind und die Verantwortlichkeiten unklar werden. Wir helfen COOs, Zuständigkeiten und Tempo neu zu ordnen, ohne neu anzufangen.',
        'Wäre ein 30-minütiges Gespräch hilfreich?',
        'Claire',
      ],
    },
    reply: { from: 'Peter M.', body: 'Genau da stehen wir. Gerne sprechen, aber ich möchte zuerst unseren Ansatz verstehen.' },
    nova: {
      from: 'Claire von Halden Partners',
      body: ['Das ist nachvollziehbar, Peter. Claire kann Ihnen den Ansatz in einem kurzen Gespräch erläutern. Hier sind einige Termine (Ihre Zeitzone):'],
      slots: ['Mo 11:00', 'Di 15:00', 'Fr 10:00'],
      close: 'Wählen Sie einen aus, dann sende ich Ihnen eine Google-Meet-Einladung.',
    },
    outcome: 'Als Interessiert eingestuft · Di 15:00 mit Claire gebucht · Google-Meet-Link gesendet',
    notes: [
      { title: 'Erst die Erkenntnis', text: 'Er beginnt mit einer Beobachtung, nicht mit einer Liste von Leistungen.' },
      { title: 'Partnerschaftlicher Ton', text: 'Geschrieben wie von einem Partner, nicht wie von einem Vertriebsteam.' },
      { title: 'Beantwortet den Einwand', text: 'Peter wollte den Ansatz verstehen, deshalb ist das Gespräch entsprechend gerahmt.' },
      { title: 'Kalender des Partners', text: 'Das Routing bucht den Partner, der diesen Sektor betreut.' },
    ],
  },
  plays: {
    title: 'Drei Vorgehensweisen, die in der Beratung funktionieren',
    items: [
      { title: 'Partnerbetreute Kunden', text: 'Leiten Sie Termine nach Verantwortlichem weiter, damit jeder Partner seine Beziehungen behält.' },
      { title: 'Inhaltsgetriebenes Follow-up', text: 'Folgen Sie mit einer Perspektive oder einem Standpunkt nach, nicht mit „wollte nur nachfragen“.' },
      { title: 'Heikle Antworten übergeben', text: 'Fragen zu Preisen und Umfang gehen an einen Partner, nicht an eine automatische Antwort.' },
    ],
  },
  compliance: {
    title: 'Compliance-Hinweise für Outreach in der Beratung',
    points: [
      'Nennen Sie niemals Kundenprojekte, Namen oder Ergebnisse ohne Genehmigung.',
      'Manche Berufe, etwa Recht und Steuerberatung, haben Regeln zur Mandantenakquise. Prüfen Sie die Hinweise Ihrer Berufskammer.',
      'Versprechen Sie keine konkreten Ergebnisse oder Einsparungen.',
      'Jede E-Mail enthält einen Abmeldelink und Ihre Postanschrift.',
    ],
    note: 'Allgemeine Informationen, keine Rechts- oder Berufsberatung.',
  },
  faqs: [
    { question: 'Klingt das nach einer Verkaufs-E-Mail?', answer: 'Nicht, wenn Ihre Persona etwas anderes vorgibt. Legen Sie einen Ton auf Augenhöhe und zu vermeidende Themen fest und genehmigen Sie frühe Entwürfe, bis es stimmt.' },
    { question: 'Können Partner ihre eigenen Kunden behalten?', answer: 'Ja. Das Routing nach Verantwortlichem bucht Termine mit dem Partner, dem der Kunde gehört.' },
    { question: 'Was ist mit Fragen zu Umfang und Preisen?', answer: 'Sie werden an eine Person übergeben, statt eine automatische Antwort zu erhalten.' },
  ],
  cta: { title: 'Mehr Erstgespräche, ohne dass Partner akquirieren müssen', description: 'Sehen Sie in einer Demo, wie Nova mit der Stimme eines Partners schreibt.' },
}
