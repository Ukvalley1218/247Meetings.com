// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Event- und Webinar-Nachfassen für Marketing | 247Meetings',
    description: 'Verwandeln Sie Event- und Webinar-Listen in gebuchte Termine. Nova schreibt persönliche Follow-ups, beantwortet Antworten und bucht Gespräche für den Vertrieb, solange das Interesse frisch ist.',
  },
  hero: {
    eyebrow: 'Für Marketing-Teams',
    description: 'Events und Webinare wecken Interesse, das innerhalb weniger Tage verblasst. Nova folgt jedem Teilnehmer persönlich nach, beantwortet deren Antworten und bucht Termine für den Vertrieb, bevor der Moment vorbei ist.',
    pains: [
      'Event-Listen, die eine Woche unberührt liegen',
      'Pauschale „Danke für Ihre Teilnahme“-Mails',
      'Leads ohne Kontext an den Vertrieb übergeben',
    ],
  },
  beforeAfter: {
    title: 'Von der Teilnehmerliste zum Vertriebstermin',
    description: 'Das Follow-up nach einem Event ist wichtiger als das Event selbst. Und genau dieser Schritt verrutscht meist.',
    before: {
      title: 'Event-Follow-up heute',
      points: [
        'Listen, die Tage nach dem Event hochgeladen werden',
        'Eine newsletterartige E-Mail an alle',
        'Antworten landen in einem Marketing-Postfach',
        'Der Vertrieb soll „nachfassen“, ohne Kontext',
      ],
    },
    after: {
      title: 'Event-Follow-up mit Nova',
      points: [
        'Listen am selben Tag importiert und geprüft',
        'Persönliche E-Mails, die das Event erwähnen',
        'Antworten beantwortet und Termine gebucht',
        'Gebuchte Termine landen in den Vertriebskalendern',
      ],
    },
  },
  workflows: {
    title: 'Vier Abläufe, die Marketing-Teams an Nova übergeben',
    description: 'Was jeden einzelnen auslöst, was Nova tut und was bei Ihnen bleibt.',
    items: [
      {
        title: 'Teilnehmerliste importieren',
        text: 'Badge-Scans und Registrierungsexporte werden zu geprüften Leads.',
        steps: [
          {
            who: 'trigger',
            text: 'Das Event oder Webinar endet',
          },
          {
            who: 'nova',
            text: 'Ordnet die CSV zu, prüft sie und entfernt Opt-outs',
          },
          {
            who: 'you',
            text: 'Kampagne und Persona auswählen',
          },
        ],
      },
      {
        title: 'Nachfassen, solange das Interesse frisch ist',
        text: 'Jede E-Mail bezieht sich auf das Event und die Rolle des Teilnehmers.',
        steps: [
          {
            who: 'trigger',
            text: 'Die Kampagne startet',
          },
          {
            who: 'nova',
            text: 'Versendet persönliche Follow-ups und stoppt bei einer Antwort',
          },
          {
            who: 'you',
            text: 'Erste E-Mails freigeben, wenn Sie möchten',
          },
        ],
      },
      {
        title: 'Termine für den Vertrieb buchen',
        text: 'Interessierte Teilnehmer gehen direkt in einen Vertriebskalender.',
        steps: [
          {
            who: 'trigger',
            text: 'Ein Teilnehmer antwortet mit Interesse',
          },
          {
            who: 'nova',
            text: 'Bucht ein Gespräch im Kalender des zugewiesenen Vertriebsmitarbeiters',
          },
          {
            who: 'you',
            text: 'Melden Sie die Termine, die durch das Event entstanden sind',
          },
        ],
      },
      {
        title: 'Fragen an die richtige Person weitergeben',
        text: 'Preis- und Gesprächsanfragen gehen an eine Person, mit dem Verlauf im Anhang.',
        steps: [
          {
            who: 'trigger',
            text: 'Ein Teilnehmer fragt etwas Heikles',
          },
          {
            who: 'nova',
            text: 'Übergibt den Verlauf, statt zu antworten',
          },
          {
            who: 'you',
            text: 'An den Vertrieb weiterleiten oder selbst beantworten',
          },
        ],
      },
    ],
  },
  recommended: [
    'lead-import',
    'follow-up-sequences',
    'calendar-routing',
  ],
  quote: {
    text: 'Unsere Webinar-Listen wurden kalt, bevor sie überhaupt jemand angeschrieben hat. Jetzt gehen die Follow-ups am nächsten Morgen raus, und der Vertrieb sieht die Termine in seinen Kalendern.',
    name: 'Jonas Weber',
    role: 'Head of Demand Generation, Orbitly',
  },
  faqs: [
    {
      question: 'Können die E-Mails das konkrete Event erwähnen?',
      answer: 'Ja. Beschreiben Sie das Event in den Details der Persona oder des Produkts, und Nova schreibt Follow-ups, die darauf Bezug nehmen.',
    },
    {
      question: 'Ersetzt das unser E-Mail-Marketing-Tool?',
      answer: 'Nein. Newsletter und Nurturing bleiben, wo sie sind. Nova übernimmt das persönliche Follow-up mit dem Ziel eines Termins.',
    },
    {
      question: 'Wohin gehen die gebuchten Termine?',
      answer: 'An Ihre Vertriebsmitarbeiter, per Kalender-Routing: Round Robin, gewichtet, frühester freier Termin oder nach Eigentümer.',
    },
    {
      question: 'Können wir Termine pro Event messen?',
      answer: 'Ja. Führen Sie jedes Event als eigene Kampagne und vergleichen Sie die gebuchten Termine im Dashboard.',
    },
  ],
  cta: {
    title: 'Verwandeln Sie Ihr nächstes Event in Termine',
    description: 'Bringen Sie eine Teilnehmerliste zur Demo mit und sehen Sie das Follow-up, das Nova versenden würde.',
  },
}
