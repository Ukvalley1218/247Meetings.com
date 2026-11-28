// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold E-Mails für Unternehmen, die an E-Commerce verkaufen | 247Meetings',
    description:
      'B2B-Outbound für Agenturen, Apps und Dienstleister, die an Online-Marken verkaufen: persönliche E-Mails an E-Commerce-Verantwortliche und automatisch gebuchte Termine.',
  },
  hero: {
    eyebrow: 'Für E-Commerce',
    title: 'Outbound für Online-Marken und Händler',
    description:
      'Wenn Sie an E-Commerce-Marken verkaufen, bekommen Ihre Käufer ständig Angebote. Nova schreibt E-Mails über deren Shop und Saison, folgt im richtigen Moment nach und bucht Gespräche mit Ihrem Team.',
    pains: ['Markengründer, die in Anbieterangeboten untergehen', 'Die Hochsaison beendet jedes Gespräch', 'Agenturen konkurrieren auf denselben Listen'],
  },
  personas: {
    title: 'Zwei Käufer, die ein E-Commerce-Anbieter ansprechen könnte',
    description: 'Beispiel-Personas für ein Unternehmen für Versand- und Retourensoftware. Nur B2B-Kontakte.',
    items: [
      {
        title: 'Leiter E-Commerce',
        company: 'Direct-to-Consumer-Marke, Umsatz im Millionenbereich',
        pain: 'Retouren fressen Marge und Zeit im Kundenservice.',
        tone: 'Schnell und konkret. Sie denken in Conversion und Marge.',
        angle: 'Geringere Retourenkosten und weniger „Wo ist meine Bestellung?“-Anfragen.',
      },
      {
        title: 'Gründer',
        company: 'Wachsende Shopify-Marke, 5–30 Mitarbeitende',
        pain: 'Zu viel Zeit im Betrieb statt im Wachstum.',
        tone: 'Locker und direkt, Gründer an Gründer.',
        angle: 'Jede Woche Stunden zurück bei Versand und Retouren.',
      },
    ],
  },
  thread: {
    title: 'Ein Beispiel-Verlauf für E-Commerce',
    description: 'Von Nova für die Persona Leiter E-Commerce geschrieben. Namen und Marken sind fiktiv.',
    subject: 'Retouren nach Ihrem Sommerschlussverkauf',
    email: {
      from: 'Mia von Parcelith',
      to: 'Oscar L., Leiter E-Commerce',
      body: [
        'Hallo Oscar,',
        'Marken in Ihrer Größe sehen oft zwei Wochen nach einem großen Sale einen Anstieg der Retouren, genau dann, wenn das Team ohnehin schon am Limit ist. Parcelith automatisiert Retourenetiketten und Updates zu „Wo ist meine Bestellung?“.',
        'Lohnt sich ein kurzer Blick vor dem nächsten Sale?',
        'Mia',
      ],
    },
    reply: { from: 'Oscar L.', body: 'Passend. Wir planen gerade den Herbst-Sale. Können wir diese Woche sprechen?' },
    nova: {
      from: 'Mia von Parcelith',
      body: ['Perfektes Timing, Oscar. Hier sind Termine dieser Woche mit Mia (Ihre Zeitzone):'],
      slots: ['Mi 11:00', 'Do 14:00', 'Fr 09:30'],
      close: 'Wählen Sie einen aus, dann sende ich Ihnen eine Google-Meet-Einladung.',
    },
    outcome: 'Als Interessiert eingestuft · Do 14:00 mit Mia gebucht · Google-Meet-Link gesendet',
    notes: [
      { title: 'Am Kalender orientiert', text: 'Er bezieht sich auf die Sale-Saison, an der sich jede Marke orientiert.' },
      { title: 'Ein Problem', text: 'Retouren nach einem Sale statt einer Liste von Funktionen.' },
      { title: 'Schnelle Reaktion', text: 'Oscar wollte diese Woche, und Nova bot diese Woche an.' },
      { title: 'Vermeidet die Hochsaison', text: 'Die Kampagne wurde auf das Planungsfenster gelegt, nicht auf den Ansturm.' },
    ],
  },
  plays: {
    title: 'Drei Vorgehensweisen, die im E-Commerce funktionieren',
    items: [
      { title: 'Um die Hochsaison planen', text: 'Kampagnen in Planungsfenstern fahren und Antworten während des Ansturms zurückstellen.' },
      { title: 'Plattformspezifische Personas', text: 'Schreiben Sie anders an Marken auf verschiedenen Shop-Plattformen und Größen.' },
      { title: 'Gründer gegen Team', text: 'Getrennte Personas für Gründer und für E-Commerce-Leiter größerer Marken.' },
    ],
  },
  compliance: {
    title: 'Compliance-Hinweise für Outreach im E-Commerce',
    points: [
      'Nutzen Sie 247Meetings, um Unternehmen zu erreichen, nicht Shopper. Für E-Mail-Marketing an Verbraucher gelten strengere Einwilligungsregeln.',
      'Verwenden Sie keine Kundenlisten anderer Marken und keine abgegriffenen Shopper-Daten.',
      'Versprechen Sie keine konkreten Steigerungen bei Conversion oder Umsatz.',
      'Jede E-Mail enthält einen Abmeldelink und Ihre Postanschrift.',
    ],
    note: 'Allgemeine Informationen, keine Rechtsberatung.',
  },
  faqs: [
    { question: 'Können wir Shopper mit diesem Tool anschreiben?', answer: 'Nein. 247Meetings dient dem B2B-Outreach an Unternehmen. Für Shopper nutzen Sie Ihre E-Mail-Marketing-Plattform, mit Einwilligung.' },
    { question: 'Können wir während des Black Friday pausieren?', answer: 'Ja. Kampagnen lassen sich jederzeit pausieren, und „jetzt nicht“-Antworten werden zurückgestellt und später wieder aufgenommen.' },
    { question: 'Können Agenturen das für mehrere Marken betreiben?', answer: 'Ja. Agenturen können pro Kunde einen eigenen Arbeitsbereich nutzen.' },
  ],
  cta: { title: 'Marken im richtigen Moment erreichen', description: 'Sehen Sie in einer Demo, wie Nova für einen E-Commerce-Anbieter schreibt.' },
}
