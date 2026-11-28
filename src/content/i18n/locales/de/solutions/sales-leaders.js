// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Pipeline und Kontrolle für Vertriebsleiter | 247Meetings',
    description: 'Ein gleichmäßiger Fluss gebuchter Termine, mit Autonomiestufen, die festlegen, was die KI allein tut, und einem Dashboard jeder Aktion, die sie ausführt.',
  },
  hero: {
    eyebrow: 'Für Vertriebsleiter',
    description: 'Sie brauchen jede Woche Termine im Kalender und müssen wissen, wie sie dorthin gekommen sind. Nova führt das Outbound jeden Tag auf dieselbe Weise aus, und mit Autonomiestufen legen Sie genau fest, wie viel es ohne Prüfung durch einen Menschen tut.',
    pains: [
      'Die Pipeline schwankt von Woche zu Woche',
      'Kein Überblick, was die Vertriebler tatsächlich gesendet haben',
      'Sorge um KI auf der Unternehmensdomain',
    ],
  },
  beforeAfter: {
    title: 'Konsistenz, die Sie steuern können',
    description: 'Outbound wird ungleichmäßig, wenn es davon abhängt, wer eine volle Woche hatte. Ein System erledigt jeden Tag dieselbe Arbeit.',
    before: {
      title: 'Outbound heute',
      points: [
        'Die Aktivität hängt von der Woche jedes Vertriebsmitarbeiters ab',
        'Die Disziplin beim Nachfassen schwankt von Person zu Person',
        'Berichte enden bei Öffnungen und Klicks',
        'KI-Tools sind ganz oder gar nicht',
      ],
    },
    after: {
      title: 'Outbound mit Nova',
      points: [
        'Derselbe Rhythmus, jeden Tag, für jeden Lead',
        'Follow-ups immer gesendet, bei Antwort immer gestoppt',
        'Gebuchte Termine als Hauptkennzahl',
        'Vier Autonomiestufen, die Sie steuern',
      ],
    },
  },
  workflows: {
    title: 'Vier Abläufe, auf die sich Vertriebsleiter verlassen',
    description: 'Was jeden einzelnen auslöst, was Nova tut und was bei Ihnen bleibt.',
    items: [
      {
        title: 'Führen Sie KI in Ihrem Tempo ein',
        text: 'Beginnen Sie damit, jede E-Mail zu prüfen, und geben Sie mehr ab, sobald die Ergebnisse stimmen.',
        steps: [
          {
            who: 'trigger',
            text: 'Eine neue Kampagne startet auf Stufe 1',
          },
          {
            who: 'nova',
            text: 'Entwirft jede E-Mail zur Prüfung',
          },
          {
            who: 'you',
            text: 'Erhöhen Sie die Stufe, wenn die Entwürfe durchgehend stimmen',
          },
        ],
      },
      {
        title: 'Termine fair verteilen',
        text: 'Termine landen beim richtigen Vertriebsmitarbeiter, ohne dass jemand überlastet wird.',
        steps: [
          {
            who: 'trigger',
            text: 'Ein Lead akzeptiert eine Zeit',
          },
          {
            who: 'nova',
            text: 'Leitet nach Ihren Regeln und Wochenlimits weiter',
          },
          {
            who: 'you',
            text: 'Passen Sie die Gewichtungen an, wenn sich das Team ändert',
          },
        ],
      },
      {
        title: 'Die Woche in Minuten überprüfen',
        text: 'Ein Dashboard für Versendungen, Antworten und Termine, pro Kampagne und pro Vertriebsmitarbeiter.',
        steps: [
          {
            who: 'trigger',
            text: 'Ihre wöchentliche Pipeline-Besprechung',
          },
          {
            who: 'nova',
            text: 'Hat jede Aktion im Aktivitätsfeed protokolliert',
          },
          {
            who: 'you',
            text: 'Vergleichen Sie Kampagnen nach gebuchten Terminen',
          },
        ],
      },
      {
        title: 'Die Marke schützen',
        text: 'Schutzmechanismen stoppen Probleme, bevor sie Kunden oder die Domain erreichen.',
        steps: [
          {
            who: 'trigger',
            text: 'Eine rechtliche Drohung oder ein Bounce-Anstieg',
          },
          {
            who: 'nova',
            text: 'Übergibt den Verlauf oder aktiviert die Auto-Bremse',
          },
          {
            who: 'you',
            text: 'Prüfen Sie den Vorfall und entscheiden Sie über die nächsten Schritte',
          },
        ],
      },
    ],
  },
  recommended: [
    'autonomy-levels',
    'analytics',
    'calendar-routing',
  ],
  quote: {
    text: 'Überzeugt hat mich die Kontrolle. Wir haben mit der Prüfung jeder E-Mail begonnen, und jetzt sehe ich genau, was Nova jeden Tag getan und was es gebucht hat.',
    name: 'Maya Chen',
    role: 'Head of Sales, Northfield Analytics',
  },
  faqs: [
    {
      question: 'Können Sie eine bestimmte Anzahl von Terminen garantieren?',
      answer: 'Nein, und ehrlicherweise kann das niemand. Die Ergebnisse hängen von Ihrem Angebot, Ihrer Liste und Ihrem Markt ab. Nova garantiert Konsistenz: jedes Follow-up gesendet und jede Antwort bearbeitet.',
    },
    {
      question: 'Wie behalte ich die Kontrolle darüber, was die KI sagt?',
      answer: 'Über die Autonomiestufen, Personas, die Ton und zu meidende Themen festlegen, und die Freigabewarteschlange. Heikle Antworten gehen immer an eine Person.',
    },
    {
      question: 'Wer kann die Autonomiestufe ändern?',
      answer: 'Nur Personen, deren Rolle dies erlaubt, in der Regel Inhaber und Administratoren.',
    },
    {
      question: 'Berichtet das in unser CRM?',
      answer: 'Sie können HubSpot, Salesforce oder Pipedrive schon heute verbinden. Die Übertragung von Terminen und Aktivitäten ins CRM kommt bald.',
    },
  ],
  cta: {
    title: 'Mehr Pipeline, mit den Kontrollen, die Sie brauchen',
    description: 'Sehen Sie das Dashboard und die Autonomiestufen in einer 30-minütigen Demo.',
  },
}
