// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Outbound für RevOps: Zustellbarkeit und Daten | 247Meetings',
    description: 'Domain-Schutz, verifizierte Lead-Importe, Unterdrückungslisten und ein Prüfprotokoll jeder KI-Aktion. CRM-Verbindungen heute, Push-Synchronisation folgt in Kürze.',
  },
  hero: {
    eyebrow: 'Für RevOps',
    description: 'Sie verantworten die Domain-Reputation, die Daten und die Systeme. 247Meetings bietet Ihnen Schutzmechanismen auf jedem Postfach, saubere Importe, eine Unterdrückungsliste und ein Protokoll aller KI-Aktionen.',
    pains: [
      'Eine Bounce-Spitze, die niemand bemerkt hat',
      'Schmutzige Listen aus fünf Quellen',
      'Tools, die niemand prüfen kann',
    ],
  },
  beforeAfter: {
    title: 'Outbound, das Sie tatsächlich steuern können',
    description: 'Wenn sich Vertriebstools vermehren, erbt RevOps das Risiko. Hier sind die Kontrollen bereits eingebaut.',
    before: {
      title: 'Outbound-Betrieb heute',
      points: [
        'Zustellbarkeitsprobleme, die erst nach dem Schaden auffallen',
        'Lead-Listen ohne Verifizierung importiert',
        'Opt-outs an drei Stellen erfasst',
        'Keine Aufzeichnung, was die Tools gesendet haben oder warum',
      ],
    },
    after: {
      title: 'Outbound-Betrieb mit 247Meetings',
      points: [
        'Auto-Bremse und automatische Postfach-Pause bei Ihren Grenzwerten',
        'Importe werden verifiziert, bevor jemand eine E-Mail erhält',
        'Eine Unterdrückungsliste, einschließlich ganzer Domains',
        'Jede Agentenaktion in einem Aktivitätsfeed',
      ],
    },
  },
  workflows: {
    title: 'Vier Abläufe, die RevOps an Nova übergibt',
    description: 'Was jeden einzelnen auslöst, was Nova tut und was bei Ihnen bleibt.',
    items: [
      {
        title: 'Die Versanddomain schützen',
        text: 'Grenzwerte werden automatisch durchgesetzt, nicht durch einen Wochenbericht.',
        steps: [
          {
            who: 'trigger',
            text: 'Bounce- oder Beschwerderate überschreitet Ihre Grenze',
          },
          {
            who: 'nova',
            text: 'Stoppt den Versand und eröffnet einen Vorfall',
          },
          {
            who: 'you',
            text: 'Ursache beheben und die Bremse lösen',
          },
        ],
      },
      {
        title: 'Saubere Daten schon beim Eingang',
        text: 'Jede Liste durchläuft dieselben Prüfungen, unabhängig von ihrer Quelle.',
        steps: [
          {
            who: 'trigger',
            text: 'Ein Vertriebsmitarbeiter lädt eine CSV hoch',
          },
          {
            who: 'nova',
            text: 'Ordnet Spalten zu, verifiziert und entfernt unterdrückte Kontakte',
          },
          {
            who: 'you',
            text: 'Prüfen Sie die Trichterzahlen',
          },
        ],
      },
      {
        title: 'Eine einzige Quelle der Wahrheit für Opt-outs',
        text: 'Opt-outs aus Antworten, Abmelde-Klicks und Bounces landen alle in einer Liste.',
        steps: [
          {
            who: 'trigger',
            text: 'Jemand sagt Stopp, in welcher Form auch immer',
          },
          {
            who: 'nova',
            text: 'Unterdrückt die Adresse in allen Kampagnen',
          },
          {
            who: 'you',
            text: 'Fügen Sie Domain-Sperren für Kunden oder Wettbewerber hinzu',
          },
        ],
      },
      {
        title: 'Auf die CRM-Synchronisation vorbereiten',
        text: 'Verbinden Sie Ihr CRM schon heute, damit es bereit ist, sobald die Push-Synchronisation startet.',
        steps: [
          {
            who: 'trigger',
            text: 'Sie verbinden HubSpot, Salesforce oder Pipedrive',
          },
          {
            who: 'nova',
            text: 'Hält die Verbindung für die Synchronisation bereit',
          },
          {
            who: 'you',
            text: 'Nutzen Sie den Aktivitätsfeed, bis die Synchronisation aktiv ist',
          },
        ],
      },
    ],
  },
  recommended: [
    'deliverability-guardrails',
    'compliance-suppression',
    'lead-import',
  ],
  quote: {
    text: 'Die Auto-Bremse und der Aktivitätsfeed sind der Grund, warum die IT zugestimmt hat. Ich sehe jede Aktion, und der Versand stoppt, bevor eine schlechte Liste zu einem Reputationsproblem wird.',
    name: 'Priya Raman',
    role: 'RevOps Lead, Brightway Logistics',
  },
  faqs: [
    {
      question: 'Welche DNS-Einträge prüfen Sie?',
      answer: 'SPF, DKIM und DMARC für jede Versanddomain, den CNAME für Ihre eigene Tracking-Domain sowie Blacklist-Prüfungen.',
    },
    {
      question: 'Wer kann Grenzwerte ändern und die Bremse lösen?',
      answer: 'Nur die Rollen, die Sie erlauben, typischerweise Administratoren. Änderungen sind der Person zugeordnet, die sie vorgenommen hat.',
    },
    {
      question: 'Wird die Unterdrückungsliste über Teams hinweg geteilt?',
      answer: 'Ja. Es gibt eine Liste pro Organisation, die auf jede Kampagne und jeden Import angewendet wird.',
    },
    {
      question: 'Wann steht die CRM-Push-Synchronisation zur Verfügung?',
      answer: 'Sie ist in Entwicklung. Sie können HubSpot, Salesforce oder Pipedrive schon heute verbinden, und wir informieren Sie, sobald die Synchronisation aktiviert ist.',
    },
  ],
  cta: {
    title: 'Outbound, das Ihr Operations-Team freigeben kann',
    description: 'Gehen Sie Schutzmechanismen, Importe und Prüfprotokoll in einer Demo durch.',
  },
}
