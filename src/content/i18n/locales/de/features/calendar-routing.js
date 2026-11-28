// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Round-Robin-Terminverteilung für Vertriebsteams | 247Meetings',
    description: 'Verteilen Sie gebuchte Termine an den richtigen Vertriebler – per Round Robin, sequenziell, gewichtet, nach frühester Verfügbarkeit oder nach Verantwortlichem, mit Wochenlimits.',
  },
  hero: {
    description: 'Legen Sie fest, wer jeden Termin bekommt, den Nova bucht. Verteilen Sie gleichmäßig, gewichten Sie zugunsten Ihrer besten Closer, geben Sie sie an den, der am frühesten frei ist, oder belassen Sie sie beim Account-Verantwortlichen.',
  },
  problem: {
    title: 'Wer den Termin übernimmt, sollte keine Diskussion sein',
    description: 'Ungleich verteilte Termine überlasten manche Vertriebler und lassen andere leer ausgehen.',
    before: {
      title: 'Verteilung von Hand',
      points: [
        'Termine gehen an den, der die Antwort zuerst gesehen hat',
        'Top-Vertriebler werden überlastet',
        'Account-Verantwortliche verpassen ihre eigenen Kontakte',
        'Niemand weiß, wer was bekommen hat',
      ],
    },
    after: {
      title: 'Verteilung mit 247Meetings',
      points: [
        'Klare Regeln entscheiden jede Buchung',
        'Wochenlimits schützen den Kalender jedes Vertrieblers',
        'Verantwortliche behalten ihre Accounts',
        'Jede Buchung zeigt, an wen sie ging',
      ],
    },
  },
  benefitsTitle: 'Jeder Termin an die richtige Person',
  benefits: [
    {
      eyebrow: 'Closer',
      title: 'Fügen Sie die Personen hinzu, die Termine übernehmen',
      text: 'Fügen Sie jeden Closer hinzu und verbinden Sie seinen Google Calendar. Nova bietet nur Zeiten an, zu denen diese Person wirklich frei ist.',
      bullets: [
        'Ein Kalender pro Closer',
        'Echte Verfügbarkeit',
        'Schutz vor Doppelbuchungen',
      ],
      link: {
        label: 'Mehr zur automatischen Terminbuchung',
      },
    },
    {
      eyebrow: 'Limits',
      title: 'Wochenlimits sorgen für Fairness',
      text: 'Legen Sie fest, wie viele Termine jede Person pro Woche höchstens übernimmt. Ist das Limit erreicht, geht das Routing zur nächsten Person über.',
      bullets: [
        'Wöchentliches Terminlimit pro Person',
        'Automatischer Überlauf',
        'Sichtbare Auslastung pro Vertriebler',
      ],
    },
    {
      eyebrow: 'Ergebnisse',
      title: 'Sehen, wer was gebucht hat',
      text: 'Jede Buchung hält fest, an welchen Vertriebler sie ging, sodass das Dashboard Termine pro Person und pro Kampagne zeigt.',
      bullets: [
        'Termine pro Vertriebler',
        'Termine pro Kampagne',
        'Jede Buchung im Aktivitäts-Feed',
      ],
      link: {
        label: 'Mehr zu Analytics',
      },
    },
  ],
  table: {
    eyebrow: 'Routing-Modi',
    title: 'Wählen Sie den Modus, der zu Ihrem Team passt',
    columns: [
      'Modus',
      'So funktioniert es',
      'Ideal für',
    ],
    rows: [
      [
        'Round Robin',
        'Jeder neue Termin geht reihum an die nächste Person.',
        'Teams mit gleichwertigen Vertrieblern',
      ],
      [
        'Sequenziell',
        'Eine Person bis zu ihrem Limit füllen, dann die nächste.',
        'Ein Haupt-Closer mit Vertretung',
      ],
      [
        'Gewichtet',
        'Termine prozentual verteilen, etwa 50 / 30 / 20.',
        'Teams mit gemischter Erfahrung',
      ],
      [
        'Früheste Verfügbarkeit',
        'Die Person mit dem frühesten freien Slot anbieten.',
        'Schnell zum Termin',
      ],
      [
        'Nach Segment oder Verantwortlichem',
        'Kontakte an den Vertriebler senden, dem das Segment oder der Account gehört.',
        'Teams mit Gebietsaufteilung',
      ],
    ],
  },
  steps: {
    title: 'Routing einrichten',
    items: [
      {
        title: 'Closer hinzufügen',
        text: 'Den Google Calendar jeder Person verbinden.',
      },
      {
        title: 'Limits festlegen',
        text: 'Ein wöchentliches Terminlimit pro Person wählen.',
      },
      {
        title: 'Modus wählen',
        text: 'Round Robin, gewichtet, früheste Verfügbarkeit und mehr.',
      },
      {
        title: 'Buchen',
        text: 'Nova bietet Zeiten aus dem gewählten Kalender an.',
      },
    ],
  },
  faqs: [
    {
      question: 'Können verschiedene Kampagnen unterschiedlich routen?',
      answer: 'Ja. Jede Kampagne kann ihren eigenen Routing-Modus und ihre eigenen Closer nutzen.',
    },
    {
      question: 'Woher weiß Nova, wann ein Vertriebler frei ist?',
      answer: 'Nova liest frei und belegt aus dem Google Calendar des Vertrieblers, bietet nur offene Zeiten an und prüft vor dem Buchen erneut.',
    },
    {
      question: 'Bekommt jeder verteilte Termin einen Videolink?',
      answer: 'Ja. Jeder Termin, den Nova bucht, enthält einen Google-Meet-Link, egal an welchen Vertriebler er geht.',
    },
    {
      question: 'Ist das Routing mit meinen CRM-Verantwortlichen verknüpft?',
      answer: 'Routing nach Verantwortlichem nutzt die Verantwortlichen, die Sie in 247Meetings festlegen. Die Rückübertragung von Daten in Ihr CRM folgt in Kürze.',
    },
  ],
  cta: {
    title: 'Termine fair verteilen, automatisch',
    description: 'Richten Sie in der Demo das Routing für Ihr Team ein.',
  },
}
