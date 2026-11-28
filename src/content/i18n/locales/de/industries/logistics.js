// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold E-Mails für Logistik- und Speditionsunternehmen | 247Meetings',
    description:
      'Outbound für Logistikanbieter: konkrete E-Mails an Verantwortliche für Lieferkette und Betrieb, beharrliches Follow-up und automatisch gebuchte Termine.',
  },
  hero: {
    eyebrow: 'Für Logistik',
    title: 'Outbound für Logistik, Spedition und Lieferkette',
    description:
      'Verlader bleiben bei Frachtführern und Partnern, bis etwas schiefgeht. Nova hält Sie mit konkreten, zeitnahen E-Mails bei den Verantwortlichen für die Lieferkette präsent, sodass Sie der erste Anruf sind, wenn sie Partner prüfen.',
    pains: ['Verlader wechseln selten den Partner', 'Vertrieb hängt an RFP-Zyklen', 'Betriebsverantwortliche sind nie am Schreibtisch'],
  },
  personas: {
    title: 'Zwei Käufer, die ein Logistikunternehmen ansprechen könnte',
    description: 'Beispiel-Personas für einen regionalen Anbieter von Transport und Lagerhaltung.',
    items: [
      {
        title: 'Leiter Supply Chain',
        company: 'Hersteller oder Händler mit bundesweitem Versand',
        pain: 'Verpasste Lieferfenster und wenig Transparenz über Sendungen.',
        tone: 'Operativ und präzise. Routen, Volumina und Servicelevels.',
        angle: 'Verlässliche Kapazität auf ihren stärksten Routen.',
      },
      {
        title: 'Leiter Betrieb',
        company: 'E-Commerce- oder Handelsmarke mit einem 3PL-Dienstleister',
        pain: 'Kapazität in der Hochsaison und steigende Kosten.',
        tone: 'Direkt und praxisnah.',
        angle: 'Ein Ersatzpartner vor der Hochsaison, nicht während ihr.',
      },
    ],
  },
  thread: {
    title: 'Ein Beispiel-Verlauf für Logistik',
    description: 'Von Nova für die Persona Leiter Supply Chain geschrieben. Namen sind fiktiv.',
    subject: 'Kapazität auf Ihren Routen im Mittleren Westen vor der Hochsaison',
    email: {
      from: 'Hannah von Routelane',
      to: 'Victor N., Leiter Supply Chain',
      body: [
        'Hallo Victor,',
        'Verlader mit hohem Volumen im Mittleren Westen haben in den Wochen vor der Hochsaison oft Probleme mit Kapazität. Routelane fährt auf diesen Routen planbaren regionalen Transport, mit Sendungsverfolgung, die Ihr Team einsehen kann.',
        'Lohnt sich ein Austausch, bevor Ihre nächste Frachtführerprüfung ansteht?',
        'Hannah',
      ],
    },
    reply: { from: 'Victor N.', body: 'Wir prüfen Frachtführer nächsten Monat. Schicken Sie mir ein paar Termine und laden Sie unseren Logistikleiter ein.' },
    nova: {
      from: 'Hannah von Routelane',
      body: ['Danke, Victor. Hier sind Termine für Hannah (Ihre Zeitzone); gern können Sie Ihren Logistikleiter in die Einladung aufnehmen:'],
      slots: ['Mo 09:30', 'Mi 14:00', 'Do 10:00'],
      close: 'Wählen Sie einen aus, dann sende ich Ihnen eine Google-Meet-Einladung.',
    },
    outcome: 'Als Interessiert eingestuft · Mi 14:00 mit Hannah gebucht · Google-Meet-Link gesendet',
    notes: [
      { title: 'Routenspezifisch', text: 'Es nennt die Routen und Zeitpunkte, die für diesen Verlader wichtig sind.' },
      { title: 'Auf die Prüfung abgestimmt', text: 'Frachtführerprüfungen sind das Fenster, um Geschäft zu gewinnen.' },
      { title: 'Bringt das Team mit', text: 'Nova machte es leicht, den Logistikleiter hinzuzufügen.' },
      { title: 'Keine Garantien', text: 'Es bietet Transparenz und planbare Kapazität, keine zugesagten Lieferzeiten.' },
    ],
  },
  plays: {
    title: 'Drei Vorgehensweisen, die in der Logistik funktionieren',
    items: [
      { title: 'Vor der Hochsaison', text: 'Erreichen Sie Verlader, während sie Kapazitäten planen, nicht während sie Brände löschen.' },
      { title: 'Routenbasierte Personas', text: 'Schreiben Sie nach Region und Frachtart, damit jede E-Mail konkret ist.' },
      { title: 'RFP-Timing', text: 'Stellen Sie Antworten wie „wir prüfen im Frühjahr“ zurück und melden Sie sich, wenn die Prüfung beginnt.' },
    ],
  },
  compliance: {
    title: 'Compliance-Hinweise für Outreach in der Logistik',
    points: [
      'Vermeiden Sie Zusagen zu Lieferzeiten oder Tarifen, die Sie nicht schriftlich einhalten können.',
      'Nennen Sie Verlader oder deren Volumina nicht ohne Genehmigung.',
      'Die Regeln für B2B-E-Mails unterscheiden sich je nach Land; prüfen Sie, wo Ihre Leads ansässig sind.',
      'Jede E-Mail enthält einen Abmeldelink und Ihre Postanschrift.',
    ],
    note: 'Allgemeine Informationen, keine Rechtsberatung.',
  },
  faqs: [
    { question: 'Können E-Mails auf Regionen oder Routen zugeschnitten sein?', answer: 'Ja. Legen Sie Personas pro Region oder Frachtart an, und Nova schreibt an jede.' },
    { question: 'Können Termine an regionale Vertriebsmitarbeiter gehen?', answer: 'Ja. Die Kalenderzuweisung kann Termine nach Segment oder Verantwortlichem vergeben.' },
    { question: 'Unsere Käufer prüfen Partner einmal im Jahr. Lohnt sich Outbound?', answer: 'Ja, wenn Sie vor der Prüfung in Kontakt sind. Zurückgestellte Antworten sorgen dafür, dass Sie zur richtigen Zeit zurückkommen.' },
  ],
  cta: { title: 'Seien Sie der erste Anruf bei der nächsten Frachtführerprüfung', description: 'Sehen Sie in einer Demo, wie Nova für einen Logistikanbieter schreibt.' },
}
