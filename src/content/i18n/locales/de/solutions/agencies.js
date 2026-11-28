// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Outbound für Agenturen: ein Login, alle Kunden | 247Meetings',
    description: 'Steuern Sie das Outbound jedes Kunden über einen einzigen Login. Getrennte Arbeitsbereiche pro Kunde, jeweils mit eigenen Postfächern, Personas, Kampagnen und Ergebnissen.',
  },
  hero: {
    eyebrow: 'Für Agenturen',
    description: 'Steuern Sie das Outbound jedes Kunden über einen einzigen Login. Wechseln Sie mit einem Klick zwischen Kunden-Arbeitsbereichen, jeder mit eigenen Postfächern, Personas, Kampagnen und Ergebnissen, während Nova die tägliche Arbeit über alle hinweg erledigt.',
    pains: [
      'Für jeden Kunden ein anderes Tool-Setup',
      'Follow-ups geraten ins Rutschen, wenn die Kundenzahl wächst',
      'Berichte werden von Hand zusammengeklebt',
    ],
  },
  beforeAfter: {
    title: 'Mehr Kunden, dasselbe Team',
    description: 'Die Marge einer Agentur hängt davon ab, wie viel eine Person betreuen kann. Nova übernimmt die wiederkehrende Arbeit in jedem Konto.',
    before: {
      title: 'Agentur-Outbound heute',
      points: [
        'Eigene Logins und Tools für jeden Kunden',
        'Account Manager jagen Antworten über mehrere Posteingänge',
        'Die Domains der Kunden sind durch eine schlechte Liste gefährdet',
        'Monatsberichte von Hand erstellt',
      ],
    },
    after: {
      title: 'Agentur-Outbound mit 247Meetings',
      points: [
        'Ein Login, ein Arbeitsbereich pro Kunde',
        'Antworten bearbeitet und Termine gebucht in jedem Konto',
        'Schutzmechanismen auf der Domain jedes Kunden',
        'Dashboards pro Kunde, bereit, wenn Sie sie brauchen',
      ],
    },
  },
  workflows: {
    title: 'Vier Abläufe, die Agenturen an Nova übergeben',
    description: 'Was jeden einzelnen auslöst, was Nova tut und was bei Ihrem Team bleibt.',
    items: [
      {
        title: 'Einen neuen Kunden einbinden',
        text: 'Jeder Kunde bekommt einen eigenen Arbeitsbereich, eigene Postfächer und Einstellungen.',
        steps: [
          {
            who: 'trigger',
            text: 'Sie unterschreiben einen neuen Kunden',
          },
          {
            who: 'nova',
            text: 'Prüft die Domain und steigert die Postfächer schrittweise',
          },
          {
            who: 'you',
            text: 'Fügen Sie Profil, Produkte und Personas hinzu',
          },
        ],
      },
      {
        title: 'Schreibt in der Stimme jedes Kunden',
        text: 'Personas und Produkte werden pro Arbeitsbereich festgelegt, daher vermischen sich E-Mails nie.',
        steps: [
          {
            who: 'trigger',
            text: 'Eine Kampagne startet für einen Kunden',
          },
          {
            who: 'nova',
            text: 'Entwürfe auf Basis des Profils und der Personas dieses Kunden',
          },
          {
            who: 'you',
            text: 'Erste E-Mails freigeben, während der Kunde Vertrauen aufbaut',
          },
        ],
      },
      {
        title: 'Termine in die Kalender des Kunden eintragen',
        text: 'Die Termine landen bei den eigenen Vertriebsmitarbeitern des Kunden, nicht bei Ihren.',
        steps: [
          {
            who: 'trigger',
            text: 'Ein Lead sagt zu',
          },
          {
            who: 'nova',
            text: 'Bucht im weitergeleiteten Kalender des Kunden mit Meet-Link',
          },
          {
            who: 'you',
            text: 'Nichts, außer der Kunde wünscht eine Übergabe',
          },
        ],
      },
      {
        title: 'Berichte ohne Tabellen',
        text: 'Jeder Arbeitsbereich hat sein eigenes Dashboard und einen eigenen Aktivitätsfeed.',
        steps: [
          {
            who: 'trigger',
            text: 'Monatliche Kundenbesprechung',
          },
          {
            who: 'nova',
            text: 'Versendungen, Antworten und Termine sind pro Kampagne erfasst',
          },
          {
            who: 'you',
            text: 'Führen Sie den Kunden durch das Dashboard',
          },
        ],
      },
    ],
  },
  recommended: [
    'campaign-builder',
    'deliverability-guardrails',
    'team-roles',
  ],
  quote: {
    text: 'Früher brauchten wir einen Koordinator pro drei Kunden, nur damit die Follow-ups weiterlaufen. Heute betreut ein Account Manager acht, und jeder Kunde sieht sein eigenes Dashboard.',
    name: 'Tom Becker',
    role: 'Geschäftsführung, Kestrel Growth',
  },
  faqs: [
    {
      question: 'Sind die Arbeitsbereiche der Kunden getrennt?',
      answer: 'Ja. Jeder Kunde hat seinen eigenen Arbeitsbereich mit eigenen Postfächern, Personas, Kampagnen und Ergebnissen. Sie wechseln zwischen ihnen über einen einzigen Login.',
    },
    {
      question: 'Können Kunden sich einloggen, um ihre Ergebnisse zu sehen?',
      answer: 'Sie können Personen in den Arbeitsbereich eines Kunden einladen und deren Rolle wählen, damit sie sehen, was Sie ihnen zeigen möchten.',
    },
    {
      question: 'Wirkt sich das Problem eines Kunden auf die anderen aus?',
      answer: 'Jeder Kunde sendet von seiner eigenen Domain und seinen Postfächern, mit Schutzmechanismen für jeden, sodass ein Problem in einem Arbeitsbereich dort bleibt.',
    },
    {
      question: 'Gibt es ein Partnerprogramm?',
      answer: 'Ja, wir bauen gerade eines für Agenturen auf. Details finden Sie auf der Partnerseite.',
    },
  ],
  cta: {
    title: 'Mehr Kunden mit demselben Team betreuen',
    description: 'Sehen Sie sich den Arbeitsbereich-Umschalter und die Kunden-Dashboards in einer Demo an.',
  },
}
