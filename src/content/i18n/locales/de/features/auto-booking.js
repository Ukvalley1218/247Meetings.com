// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Automatische Terminplanung aus Antworten | 247Meetings',
    description: 'Nova schlägt in der Antwort echte freie Zeiten vor und bucht den Termin mit Google-Meet-Link, Schutz vor Doppelbuchungen und Erinnerungen.',
  },
  hero: {
    description: 'Sagt ein Kontakt ja, antwortet Nova mit Zeiten, zu denen Ihr Vertriebler wirklich frei ist, bucht die gewählte und verschickt eine Google-Meet-Einladung. Keine Buchungslinks, kein Hin und Her.',
  },
  problem: {
    title: 'Interessiert ist nicht gleich gebucht',
    description: 'Jede E-Mail, die für die Terminabstimmung draufgeht, ist eine Chance, dass ein interessierter Kontakt abkühlt.',
    before: {
      title: 'Terminplanung von Hand',
      points: [
        'Fünf E-Mails für einen Termin',
        'Angebotene Zeiten sind schon vergeben',
        'Einladungen ohne Videolink',
        'Keine Erinnerung, also vergisst der Kontakt den Termin',
      ],
    },
    after: {
      title: 'Terminbuchung mit Nova',
      points: [
        'Zeiten schon in der ersten Antwort',
        'Echte Verfügbarkeit mit Schutz vor Doppelbuchungen',
        'Google-Meet-Link in jeder Einladung',
        'Erinnerungen 24 Stunden und 1 Stunde vorher',
      ],
    },
  },
  benefitsTitle: 'Von der Antwort zur Kalendereinladung',
  benefits: [
    {
      eyebrow: 'Buchen',
      title: 'Im richtigen Kalender gebucht',
      text: 'Freie Zeiten kommen aus den Google Calendars Ihrer Vertriebler. Wählt der Kontakt eine, wird der Termin mit Google-Meet-Link gebucht und die Zeit vor Doppelbuchung geschützt.',
      bullets: [
        'Echte Verfügbarkeit aus Google Calendar',
        'Schutz vor Doppelbuchungen',
        'Google-Meet-Link inklusive',
      ],
    },
    {
      eyebrow: 'Routing',
      title: 'Immer der richtige Vertriebler',
      text: 'Das Routing legt fest, aus wessen Kalender die Zeiten kommen: Round Robin, gewichtet, sequenziell, früheste Verfügbarkeit oder nach Verantwortlichem.',
      bullets: [
        'Mehrere Routing-Modi',
        'Wochenlimits pro Vertriebler',
        'Pro Kampagne einstellbar',
      ],
      link: {
        label: 'Mehr zum Kalender-Routing',
      },
    },
    {
      eyebrow: 'Erscheinen',
      title: 'Erinnerungen und Follow-up bei Nichterscheinen',
      text: 'Nova verschickt Erinnerungen 24 Stunden und 1 Stunde vor dem Termin. Erscheint der Kontakt nicht, fasst Nova nach, um neu zu buchen.',
      bullets: [
        'Erinnerung 24 Stunden vorher',
        'Erinnerung 1 Stunde vorher',
        'Follow-up bei Nichterscheinen',
      ],
    },
  ],
  steps: {
    title: 'So wird ein Termin gebucht',
    items: [
      {
        title: 'Kontakt sagt ja',
        text: 'Die Antwort wird als interessiert eingeordnet.',
      },
      {
        title: 'Zeiten gefunden',
        text: 'Freie Zeiten werden aus dem Kalender des zugewiesenen Vertrieblers gelesen.',
      },
      {
        title: 'Zeiten vorgeschlagen',
        text: 'Nova antwortet im selben Thread.',
      },
      {
        title: 'Kontakt wählt',
        text: 'Der Termin wird mit Meet-Link gebucht.',
      },
      {
        title: 'Erinnerungen',
        text: 'Versendet 24 Stunden und 1 Stunde vorher.',
      },
    ],
  },
  faqs: [
    {
      question: 'Müssen Kontakte einen Buchungslink nutzen?',
      answer: 'Nein. Nova bietet Zeiten in einer normalen E-Mail-Antwort an, und der Kontakt antwortet einfach mit seiner Wahl. Eine öffentliche Buchungsseite zur Selbstbedienung ist geplant.',
    },
    {
      question: 'Welche Kalender werden unterstützt?',
      answer: 'Google Calendar, über Ihre Google-Workspace-Verbindung.',
    },
    {
      question: 'Was, wenn die Zeit vergeben ist, bevor der Kontakt antwortet?',
      answer: 'Der Schutz vor Doppelbuchungen prüft den Kalender vor dem Buchen erneut, sodass eine vergebene Zeit nicht doppelt gebucht wird.',
    },
    {
      question: 'Was passiert, wenn ein Termin in Google Calendar abgesagt wird?',
      answer: 'Die Synchronisierung von Absagen direkt im Kalender ist auf der Roadmap. Aktualisieren Sie den Buchungsstatus bis dahin in 247Meetings.',
    },
  ],
  cta: {
    title: 'Überlassen Sie Nova die Terminplanung',
    description: 'Antworten Sie in der Demo mit „interessiert“ auf eine Test-E-Mail und erhalten Sie eine echte Einladung.',
  },
}
