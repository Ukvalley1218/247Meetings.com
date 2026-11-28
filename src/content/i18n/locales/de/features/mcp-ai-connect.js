// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'MCP für Vertriebsautomatisierung (früher Zugang) | 247Meetings',
    description: 'Ein geplanter MCP-Server lässt KI-Assistenten Ihren Outbound steuern: Kampagnen anlegen, Antworten prüfen, Entwürfe freigeben und Termine buchen. Tragen Sie sich auf die Warteliste ein.',
  },
  hero: {
    description: 'Wir entwickeln einen MCP-Server, damit der KI-Assistent, den Sie bereits nutzen, Ihren Outbound steuern kann: „Lege eine Kampagne für CFOs aus dem Fintech-Bereich an, zeig mir die gestrigen Antworten, gib die Entwürfe frei.“ Er ist im frühen Zugang, und Sie können sich noch heute auf die Warteliste setzen.',
    secondary: {
      label: 'Auf die Warteliste',
    },
  },
  problem: {
    title: 'Ihr KI-Assistent erreicht Ihren Outbound noch nicht',
    description: 'Sie bitten einen Assistenten, eine Kampagne zu planen, und kopieren seine Antwort dann von Hand in ein anderes Tool.',
    before: {
      title: 'Heute',
      points: [
        'Der Assistent schreibt, Sie kopieren und fügen ein',
        'Antworten prüfen heißt, zwischen Apps wechseln',
        'Freigaben laufen auf einem separaten Bildschirm',
        'Kein gemeinsamer Kontext zwischen den Tools',
      ],
    },
    after: {
      title: 'Mit MCP (geplant)',
      points: [
        'Bitten Sie Ihren Assistenten, Kampagnen anzulegen und zu starten',
        'Fragen Sie, welche Antworten einen Menschen brauchen',
        'Entwürfe im selben Gespräch freigeben',
        'Jede Aktion protokolliert und durch Ihre Autonomiestufe begrenzt',
      ],
    },
  },
  benefitsTitle: 'Dafür ist der MCP-Server vorgesehen',
  benefits: [
    {
      eyebrow: 'Sicherheit',
      title: 'Ihre Autonomiestufe gilt weiterhin',
      text: 'Lesewerkzeuge wie das Auflisten von Kampagnen oder Antworten sind standardmäßig sicher. Schreibende Werkzeuge wie das Starten einer Kampagne oder das Freigeben von Entwürfen sind durch Ihre Autonomiestufe begrenzt und fragen nach einer Bestätigung.',
      bullets: [
        'Lesewerkzeuge standardmäßig aktiv',
        'Schreibwerkzeuge brauchen eine Bestätigung',
        'Nur für Administratoren: Bremse und Autonomie',
      ],
      link: {
        label: 'Mehr über Autonomiestufen',
      },
    },
    {
      eyebrow: 'Audit',
      title: 'Jede Aktion des Assistenten wird protokolliert',
      text: 'Über MCP ausgeführte Aktionen erscheinen im selben Aktivitätsfeed des Agenten wie alles andere, sodass Sie jederzeit sehen, was Ihr Assistent getan hat.',
      bullets: [
        'Derselbe Aktivitätsfeed',
        'Organisationsbezogene Zugriffstoken',
        'Minimalrechte durch Design',
      ],
      link: {
        label: 'Mehr über Analysen',
      },
    },
    {
      eyebrow: 'Zugriff',
      title: 'Auf Ihre Organisation begrenzt',
      text: 'Der Server soll die bestehende 247Meetings-API mit organisationsbezogenen Token kapseln, sodass ein Assistent nur Ihren Arbeitsbereich sieht und nur tut, was sein Token erlaubt.',
      bullets: [
        'Kapselt die bestehende REST-API',
        'Organisationsbezogene Token',
        'Funktioniert mit jedem MCP-Client',
      ],
      link: {
        label: 'Mehr über Teamrollen',
      },
    },
  ],
  table: {
    eyebrow: 'Geplante Werkzeuge',
    title: 'Die vorgeschlagene MCP-Werkzeugliste',
    description: 'Diese Liste ist ein Vorschlag und kann sich vor der Veröffentlichung ändern.',
    columns: [
      'Werkzeuge',
      'Was sie tun',
      'Typ',
    ],
    rows: [
      [
        'list_campaigns, get_campaign_stats',
        'Kampagnen und ihre Ergebnisse ansehen',
        {
          text: 'Lesen',
        },
      ],
      [
        'create_campaign, launch_campaign, pause_campaign, resume_campaign',
        'Kampagnen erstellen und steuern',
        {
          text: 'Schreiben',
        },
      ],
      [
        'import_leads, list_leads',
        'Leads hinzufügen und durchsuchen',
        {
          text: 'Lesen / schreiben',
        },
      ],
      [
        'list_pending_approvals, approve_draft, edit_draft, reject_draft',
        'Freigabewarteschlange bearbeiten',
        {
          text: 'Schreiben',
        },
      ],
      [
        'list_replies, reclassify_reply, list_handoffs, take_handoff',
        'Antworten und Übergaben prüfen',
        {
          text: 'Lesen / schreiben',
        },
      ],
      [
        'find_free_slots, book_meeting, list_bookings, update_booking_status',
        'Termine verwalten',
        {
          text: 'Schreiben',
        },
      ],
      [
        'get_dashboard, get_deliverability, list_incidents',
        'Leistung und Zustand prüfen',
        {
          text: 'Lesen',
        },
      ],
      [
        'set_autonomy_level, engage_or_release_brake',
        'Sicherheitseinstellungen ändern',
        {
          text: 'Admin',
        },
      ],
    ],
  },
  steps: {
    title: 'So soll es funktionieren',
    items: [
      {
        title: 'Verbinden',
        text: 'Fügen Sie den 247Meetings-MCP-Server zu Ihrem KI-Client hinzu.',
      },
      {
        title: 'Autorisieren',
        text: 'Verwenden Sie ein organisationsbezogenes Token.',
      },
      {
        title: 'Fragen',
        text: 'Sprechen Sie in einfacher Sprache mit Ihrem Assistenten.',
      },
      {
        title: 'Bestätigen',
        text: 'Schreibende Aktionen fragen, bevor sie ausgeführt werden.',
      },
    ],
  },
  waitlist: {
    title: 'Frühen Zugang zu MCP sichern',
    description: 'Sagen Sie uns, welchen KI-Assistenten Sie nutzen. Wir laden Wartelisten-Mitglieder ein, sobald der MCP-Server geöffnet wird.',
  },
  faqs: [
    {
      question: 'Ist der MCP-Server bereits verfügbar?',
      answer: 'Noch nicht. Er befindet sich in der Planung für den frühen Zugang. Tragen Sie sich auf die Warteliste ein, dann informieren wir Sie per E-Mail, wenn er öffnet.',
    },
    {
      question: 'Welche KI-Assistenten funktionieren damit?',
      answer: 'Jeder Client, der das Model Context Protocol unterstützt, etwa Claude, ChatGPT-ähnliche Clients und eigene Agenten.',
    },
    {
      question: 'Könnte ein Assistent E-Mails ohne meine Freigabe senden?',
      answer: 'Nur innerhalb der Autonomiestufe, die Sie festlegen. Schreibende Aktionen sollen eine Bestätigung verlangen, und die Sicherheitseinstellungen sind nur für Administratoren.',
    },
    {
      question: 'Welche Arten von Anfragen werden unterstützt?',
      answer: 'Zum Beispiel: „Zeig Antworten der letzten 24 Stunden, die einen Menschen brauchen“, „Starte die CFO-Kampagne aus dem Fintech-Bereich auf Autonomiestufe 2“ oder „Warum ist meine Bremse aktiv?“',
    },
  ],
  cta: {
    title: 'Wollen Sie MCP früher? Sagen Sie uns, wie Sie es nutzen würden.',
    description: 'Buchen Sie eine Demo, um zu sehen, was heute funktioniert, und teilen Sie Ihren MCP-Anwendungsfall mit dem Team.',
  },
}
