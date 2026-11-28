// DRAFT translation by Claude — needs native-speaker review before launch.
export const integrationsHubPage = {
  meta: {
    title: 'Integrationen: Gmail, Google Calendar, CRMs | 247Meetings',
    description:
      'Verbinden Sie 247Meetings mit Google Workspace, Gmail, Google Calendar, HubSpot, Salesforce, Pipedrive und Lead-Datenanbietern. Filtern und durchsuchen Sie jede Integration.',
  },
  hero: {
    title: 'Integrationen',
    description:
      'Google Workspace übernimmt Versand und Buchung. CRMs und Lead-Datenanbieter werden drum herum angebunden. Filtern Sie nach Kategorie oder suchen Sie nach Ihrem Tool.',
  },
  legend: [
    { text: 'Funktioniert heute.' },
    { text: 'Verbinden Sie Ihr Konto heute; die Datensynchronisierung wird noch entwickelt.' },
    { text: 'Im Katalog gelistet; CSV-Exporte können heute importiert werden.' },
  ],
  builders: [
    {
      title: 'REST API',
      text: 'Dieselbe API, auf der das Produkt läuft, mit auf die Organisation beschränkten Tokens.',
      link: 'API-Dokumentation lesen',
    },
    {
      title: 'MCP-Server',
      text: 'Verbinden Sie KI-Assistenten mit Ihrem Outbound. Im Early Access.',
      link: 'Warteliste beitreten',
      badge: 'Early Access',
    },
  ],
  faqs: [
    {
      question: 'Benötige ich Google Workspace?',
      answer: 'Heute ja. Versand, Lesen von Antworten und Buchung laufen alle über Google Workspace. Die Unterstützung für Gmail-Konten außerhalb von Workspace ist in Arbeit.',
    },
    {
      question: 'Was bedeutet „Verbinden · Sync folgt“?',
      answer: 'Sie können Ihr CRM-Konto jetzt verknüpfen, aber Daten fließen noch nicht hinein. Die Push-Synchronisierung wird gerade entwickelt.',
    },
    {
      question: 'Kann ich ein Tool verwenden, das nicht aufgelistet ist?',
      answer: 'Bei Leads ja: Jeder CSV-Export funktioniert mit dem Import-Assistenten. Für andere Tools sagen Sie uns, was Sie nutzen, und wir prüfen es.',
    },
    {
      question: 'Gibt es eine API?',
      answer: 'Ja. Eine REST-API mit auf die Organisation beschränkten Tokens. Ein MCP-Server für KI-Assistenten ist im Early Access.',
    },
  ],
  cta: {
    title: 'Sie wissen nicht, was zu Ihrem Stack passt?',
    description: 'Zeigen Sie uns Ihre Tools in einer Demo, dann skizzieren wir das Setup.',
  },
  labels: {
    home: 'Startseite',
    integrations: 'Integrationen',
    connectionEyebrow: 'Verbindungsübersicht',
    connectionTitle: 'Alles, womit Nova verbunden ist',
    connectionDescription: 'Durchgezogene Linien sind heute aktiv. Gestrichelte Linien sind verbunden, die Synchronisierung folgt. Gepunktete Linien kommen noch.',
    developersEyebrow: 'Für Entwickler',
    buildTitle: 'Bauen Sie Ihre eigene Verbindung',
    filterLabel: 'Nach Kategorie filtern',
    searchLabel: 'Integrationen durchsuchen',
    searchPlaceholder: 'Integrationen durchsuchen',
    clearSearch: 'Suche löschen',
    integrationOne: 'Integration',
    integrationMany: 'Integrationen',
    noMatch: 'Keine Integration passt zu „{query}“.',
    csvLead: 'Jede Lead-Quelle, die CSV exportiert, funktioniert mit dem',
    importWizard: 'Import-Assistenten',
    csvOther: 'Für alles andere',
    tellUs: 'sagen Sie uns, was Sie nutzen',
    dataProviderText: 'Exporte von {name} können heute importiert werden. Der direkte Abruf kommt bald.',
    faqTitle: 'Fragen zu Integrationen',
  },
}
