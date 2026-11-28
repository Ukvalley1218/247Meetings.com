// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold E-Mails für Immobilienunternehmen | 247Meetings',
    description:
      'B2B-Outbound für Unternehmen, die an Maklerhäuser, Immobilienverwaltungen und Projektentwickler verkaufen: persönliche E-Mails, beständiges Follow-up und automatisch gebuchte Termine.',
  },
  hero: {
    eyebrow: 'Für Immobilien',
    title: 'Outbound an Maklerhäuser, Immobilienverwalter und Projektentwickler',
    description:
      'Immobilienunternehmen leben von Beziehungen und sind immer beschäftigt. Nova schreibt persönliche B2B-E-Mails an die Menschen, die sie führen, folgt zwischen Abschlüssen nach und bucht Gespräche, wenn sie bereit sind.',
    pains: ['Entscheider sind den ganzen Tag bei Besichtigungen', 'Beziehungen brauchen Monate, um aufgebaut zu werden', 'Saisonale Schwankungen bei der Aufmerksamkeit'],
  },
  personas: {
    title: 'Zwei Käufer, die ein Immobilien-Anbieter ansprechen könnte',
    description: 'Beispiel-Personas für ein Unternehmen, das Software für die Immobilienverwaltung verkauft.',
    items: [
      {
        title: 'Leiter Immobilienverwaltung',
        company: 'Wohnportfolio, 500–5.000 Einheiten',
        pain: 'Instandhaltungsanfragen und Mietermitteilungen verteilen sich auf verschiedene Postfächer.',
        tone: 'Freundlich und praxisnah. Sie schätzen gesparte Zeit mehr als Funktionen.',
        angle: 'Weniger Anrufe von Mietern und schnellere Bearbeitung von Reparaturen.',
      },
      {
        title: 'Inhaber eines Maklerhauses',
        company: 'Unabhängiges Maklerhaus, 10–50 Makler',
        pain: 'Makler verlieren Leads zwischen den Systemen.',
        tone: 'Beziehungsorientiert, kurz und persönlich.',
        angle: 'Mehr der bereits vorhandenen Leads, die zu Abschlüssen werden.',
      },
    ],
  },
  thread: {
    title: 'Ein Beispiel-Verlauf für Immobilien',
    description: 'Von Nova für die Persona Leiter Immobilienverwaltung geschrieben. Namen sind fiktiv.',
    subject: 'Instandhaltungsanfragen über 1.200 Einheiten',
    email: {
      from: 'Leo von Keyline',
      to: 'Maria S., Leiterin Immobilienverwaltung',
      body: [
        'Hallo Maria,',
        'Die Verwaltung von 1.200 Einheiten bedeutet meist, dass Instandhaltungsanfragen gleichzeitig per Telefon, E-Mail und Textnachricht eingehen. Keyline bündelt sie in einer Warteschlange und hält Mieter automatisch auf dem Laufenden.',
        'Hätten Sie Lust auf einen 20-minütigen Blick?',
        'Leo',
      ],
    },
    reply: { from: 'Maria S.', body: 'Könnte interessant sein. Ich bin fast jeden Tag an den Objekten unterwegs, ist ein später Nachmittag möglich?' },
    nova: {
      from: 'Leo von Keyline',
      body: ['Selbstverständlich, Maria. Hier sind einige Termine am späten Nachmittag (Ihre Zeitzone):'],
      slots: ['Mo 16:30', 'Mi 17:00', 'Do 16:00'],
      close: 'Wählen Sie den passenden aus, dann sende ich Ihnen eine Google-Meet-Einladung.',
    },
    outcome: 'Als Interessiert eingestuft · Do 16:00 mit Leo gebucht · Google-Meet-Link gesendet',
    notes: [
      { title: 'Nutzt ihre Größenordnung', text: 'Es bezieht sich auf die Größe des Portfolios, was dieser Persona wichtig ist.' },
      { title: 'Richtet sich nach ihrem Tag', text: 'Nova bot die Termine am späten Nachmittag an, die Maria erbeten hatte.' },
      { title: 'Ein klarer Nutzen', text: 'Weniger verstreute Anfragen, in einem Satz erklärt.' },
      { title: 'Beziehungston', text: 'Kurz und freundlich, wie unter Kollegen, nicht wie eine Verkaufspräsentation.' },
    ],
  },
  plays: {
    title: 'Drei Vorgehensweisen, die in der Immobilienbranche funktionieren',
    items: [
      { title: 'Saisonale Kampagnen', text: 'Planen Sie Kampagnen für ruhigere Monate und stellen Sie Antworten aus der Hochsaison zurück.' },
      { title: 'Personas nach Portfoliogröße', text: 'Schreiben Sie anders an kleine Agenturen und große Verwaltungsgesellschaften.' },
      { title: 'Regionale Ansprechpartner', text: 'Leiten Sie Termine nach Region weiter, damit Interessenten mit jemandem sprechen, der ihren Markt kennt.' },
    ],
  },
  compliance: {
    title: 'Compliance-Hinweise für Outreach in der Immobilienbranche',
    points: [
      'Nutzen Sie 247Meetings für Business-to-Business-Outreach, nicht für Marketing an Kaufinteressenten oder Mieter.',
      'Vermeiden Sie Versprechen zu Immobilienwerten, Renditen oder Mieterträgen.',
      'Regeln zu unverlangter E-Mail unterscheiden sich je nach Land; prüfen Sie, wo Ihre Leads ansässig sind.',
      'Jede E-Mail enthält einen Abmeldelink und Ihre Postanschrift.',
    ],
    note: 'Allgemeine Informationen, keine Rechtsberatung.',
  },
  faqs: [
    { question: 'Können wir Kaufinteressenten oder Mieter per E-Mail anschreiben?', answer: '247Meetings ist für B2B-Outreach an Unternehmen gedacht. Verbrauchermarketing unterliegt anderen Regeln und gehört in andere Werkzeuge.' },
    { question: 'Können Termine an regionale Ansprechpartner gehen?', answer: 'Ja. Die Kalenderzuweisung kann Termine nach Segment oder Verantwortlichem vergeben, sodass lokale Leads lokale Ansprechpartner erreichen.' },
    { question: 'Unser Markt ist saisonal. Können Kampagnen pausieren?', answer: 'Ja. Kampagnen lassen sich jederzeit pausieren und fortsetzen, und zurückgestellte Leads werden später wieder angesprochen.' },
  ],
  cta: { title: 'Mehr Gespräche mit Immobilienunternehmen', description: 'Sehen Sie in einer Demo, wie Nova für einen Immobilien-Anbieter schreibt.' },
}
