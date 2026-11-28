// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'KI für SDR-Teams: Schluss mit manuellem Nachfassen | 247Meetings',
    description: 'Geben Sie Ihren SDRs ihren Tag zurück. Nova versendet Follow-ups, sortiert jede Antwort und bucht Termine, damit Ihr Team seine Zeit auf echte Gespräche verwendet.',
  },
  hero: {
    eyebrow: 'Für SDR-Teams',
    description: 'Ihre SDRs wurden eingestellt, um Gespräche zu beginnen, nicht um Follow-ups zu kopieren und einzufügen oder Kalenderslots zu jagen. Nova übernimmt die repetitive Arbeit, und Ihr Team verbringt seine Zeit mit den Antworten, die einen Menschen brauchen.',
    pains: [
      'Stunden am Tag für manuelle Follow-ups',
      'Warme Antworten gehen in geteilten Posteingängen verloren',
      'Hin und her beim Terminabstimmen',
    ],
  },
  beforeAfter: {
    title: 'Dasselbe Team, eine ganz andere Woche',
    description: 'Der größte Teil der SDR-Zeit geht in Arbeit, die kein Urteilsvermögen braucht. Genau diesen Teil übernimmt Nova.',
    before: {
      title: 'Die Woche eines SDR heute',
      points: [
        'Follow-up-Schritte von Hand versendet, oft verspätet',
        'Abwesenheits- und Abmeldeantworten manuell sortiert',
        'Fünf E-Mails, um einen Besprechungstermin festzulegen',
        'Jeder Vertriebler mit eigenen Vorlagen und eigenem Timing',
      ],
    },
    after: {
      title: 'Die Woche eines SDR mit Nova',
      points: [
        'Follow-ups pünktlich versandt, bei Antwort gestoppt',
        'Antworten automatisch in neun Typen sortiert',
        'Interessierte Leads direkt in die Kalender gebucht',
        'Ein einheitlicher Standard für Timing, Tonalität und Verläufe',
      ],
    },
  },
  workflows: {
    title: 'Vier Abläufe, die SDR-Teams an Nova übergeben',
    description: 'Was jeden einzelnen auslöst, was Nova tut und was bei Ihren Vertriebsmitarbeitern bleibt.',
    items: [
      {
        title: 'Follow-up ohne Copy-and-Paste',
        text: 'Jeder Schritt geht pünktlich im selben Verlauf für jeden Lead raus.',
        steps: [
          {
            who: 'trigger',
            text: 'Keine Antwort nach dem von Ihnen festgelegten Abstand',
          },
          {
            who: 'nova',
            text: 'Schreibt und sendet den nächsten Schritt als „Re:“',
          },
          {
            who: 'you',
            text: 'Nichts, außer sie antworten',
          },
        ],
      },
      {
        title: 'Den Posteingang sortieren',
        text: 'Die langweiligen Antworten werden erledigt. Die interessanten erreichen eine Person.',
        steps: [
          {
            who: 'trigger',
            text: 'Eine Antwort kommt an',
          },
          {
            who: 'nova',
            text: 'Klassifiziert sie und stellt sie dann zurück, unterdrückt sie oder antwortet',
          },
          {
            who: 'you',
            text: 'Übernehmen Sie die Übergaben, die Urteilsvermögen brauchen',
          },
        ],
      },
      {
        title: 'Buchen ohne Hin und Her',
        text: 'Interessierte Leads erhalten echte Zeiten für ein Treffen im selben Verlauf.',
        steps: [
          {
            who: 'trigger',
            text: 'Ein Lead sagt zu',
          },
          {
            who: 'nova',
            text: 'Schlägt Slots vor und bucht im Kalender des zugewiesenen Vertriebsmitarbeiters',
          },
          {
            who: 'you',
            text: 'Bereiten Sie das Gespräch vor',
          },
        ],
      },
      {
        title: 'Im Block prüfen, nicht einzeln',
        text: 'Während sich Vertrauen aufbaut, geben Sie ganze Personas auf einmal frei.',
        steps: [
          {
            who: 'trigger',
            text: 'Entwürfe warten in der Freigabewarteschlange',
          },
          {
            who: 'nova',
            text: 'Gruppiert sie und lernt aus den Ablehnungsgründen',
          },
          {
            who: 'you',
            text: 'Gesammelt freigeben, bearbeiten oder ablehnen',
          },
        ],
      },
    ],
  },
  recommended: [
    'follow-up-sequences',
    'reply-handling',
    'approvals',
  ],
  quote: {
    text: 'Mein Team hat aufgehört, in Tabellen mit Follow-up-Terminen zu leben. Sie verbringen den Vormittag mit Übergaben und Gesprächen, und Nova erledigt den Rest.',
    name: 'Lena Fischer',
    role: 'SDR Manager, Orbitly',
  },
  faqs: [
    {
      question: 'Ersetzt Nova meine SDRs?',
      answer: 'Es ersetzt die repetitiven Teile der Arbeit: Follow-ups, Sortierung der Antworten und Terminplanung. Ihre Vertriebler behalten die Gespräche, die einen Menschen brauchen.',
    },
    {
      question: 'Kann jeder Vertriebsmitarbeiter von seinem eigenen Postfach aus senden?',
      answer: 'Ja. Jedes Postfach wird über Google Workspace verbunden, mit eigenem Hochlaufplan und eigenem Tageslimit.',
    },
    {
      question: 'Wie werden die Termine im Team verteilt?',
      answer: 'Das Kalender-Routing entscheidet: Round Robin, gewichtet, sequenziell, frühester freier Termin oder nach Eigentümer, mit wöchentlichen Limits pro Person.',
    },
    {
      question: 'Können Führungskräfte sehen, was jeder Vertriebsmitarbeiter und Nova getan haben?',
      answer: 'Ja. Jede Aktion steht im Aktivitätsfeed, und Freigaben sowie Übergabeaktionen sind der Person zugeordnet, die sie ausgeführt hat.',
    },
  ],
  cta: {
    title: 'Geben Sie Ihren SDRs ihre Vormittage zurück',
    description: 'Sehen Sie in der Demo einen ganzen Tag Arbeit von Nova für ein SDR-Team.',
  },
}
