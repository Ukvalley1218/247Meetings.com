// DRAFT translation by Claude — needs native-speaker review before launch.
/** Home page text in de. Same shape as en.js; anything missing falls back to English. */
export default {
  days: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],

  intro: {
    ariaLabel: 'Intro-Animation',
  },

  globe: {
    srDescription:
      'Nova versendet jede E-Mail um 09:42 in der Zeitzone des Kontakts, liest dann die Antworten und bucht den Termin.',
    timeCaption: 'in der Zeitzone jedes Kontakts',
    legend: ['E-Mail um 09:42 Ortszeit gesendet', 'Antwort gelesen', 'Termin gebucht'],
    labels: {
      sent: '{city} · {time} · gesendet',
      replied: '{city} · geantwortet',
      booked: '{city} · Termin gebucht',
      bookedAt: 'Termin gebucht · {city} · {slot}',
    },
  },

  logoStrip: {
    ariaLabel: 'Kunden',
    title: 'Teams, die mit Nova Termine buchen',
  },

  story: {
    eyebrow: 'Beispiel · ein Kontakt',
    title: 'Ein Kontakt, ein Tag',
    description:
      'Begleiten Sie einen Beispielkontakt, Dana R., von Novas erster E-Mail bis zum Termin im Kalender Ihres Vertriebsmitarbeiters. Alle Uhrzeiten sind in ihrer Zeitzone.',
    leadRole: 'VP Finance',
    email: {
      subject: 'Ein schnellerer Monatsabschluss?',
      lines: [
        'Hallo Dana, ich leite ein kleines Team, das Finanzverantwortlichen hilft, den Abschluss zu verkürzen.',
        'Wäre ein 20-minütiges Gespräch nächste Woche hilfreich?',
      ],
    },
    reply: 'Klingt relevant. Können wir nächste Woche sprechen?',
    replyTypes: ['Einwand', 'Nicht jetzt', 'Abwesend', 'Abmeldung', 'Rückruf', 'Weitergeleitet', 'Interessiert'],
    booked: 'Google-Meet-Link gesendet · Erinnerungen 24 Std. und 1 Std. vorher',
    beats: [
      {
        label: 'Verfassen',
        title: 'Nova schreibt die erste E-Mail',
        text: 'Verfasst auf Basis Ihres Unternehmensprofils, Produkts und Ihrer Persona sowie dessen, was Nova über Dana weiß, und anschließend auf Spam-Auslöser geprüft.',
        detail:
          'Beispiel-E-Mail an Dana R., VP Finance. Betreff: Ein schnellerer Monatsabschluss? Hallo Dana, ich leite ein kleines Team, das Finanzverantwortlichen hilft, den Abschluss zu verkürzen. Wäre ein 20-minütiges Gespräch nächste Woche hilfreich?',
      },
      {
        label: 'Gesendet',
        title: 'Gesendet aus Ihrem eigenen Postfach',
        text: 'Sie geht aus Ihrem Google-Workspace-Postfach um 09:42 in Danas Zeitzone hinaus, innerhalb des Versandfensters werktags von 9:00 bis 17:00.',
      },
      {
        label: 'Antwort',
        title: 'Dana antwortet',
        text: 'Die Antwort wird ihrem Kontakt und Thread zugeordnet, und die restlichen Follow-ups ihrer Sequenz werden gestoppt.',
        detail: 'Ihre Antwort: „Klingt relevant. Können wir nächste Woche sprechen?“',
      },
      {
        label: 'Klassifiziert',
        title: 'Gelesen und eingeordnet: Interessiert',
        text: 'Nova ordnet jede Antwort einem von neun Typen zu, jeder mit eigener Aktion. Sie können jede Antwort neu klassifizieren.',
        detail: 'Antworttyp: Interessiert.',
      },
      {
        label: 'Zeitfenster',
        title: 'Drei Terminvorschläge',
        text: 'Nova antwortet im selben Thread mit echten freien Zeitfenstern aus dem Google Calendar Ihres Vertriebsmitarbeiters.',
        detail: 'Vorgeschlagene Zeiten: {slots}.',
      },
      {
        label: 'Gebucht',
        title: 'Termin gebucht',
        text: 'Dana wählt Dienstag um 10:00. Der Termin landet mit einem Google-Meet-Link im Kalender Ihres Vertriebsmitarbeiters, und Erinnerungen gehen 24 Stunden und 1 Stunde vorher hinaus.',
        detail: 'Google-Meet-Link gesendet · Erinnerungen 24 Std. und 1 Std. vorher.',
      },
    ],
    list: {
      step: '{n}/{total} · {label}',
      typesIntro: 'Neun Antworttypen. Dieser ist:',
    },
    pinned: {
      example: 'Beispiel',
      localTime: 'Danas Ortszeit',
      sendingWindow: 'Versandfenster, werktags 09:00–17:00',
      step: '{n} von {total} · {label}',
      threadWith: 'Thread mit Dana R., VP Finance',
      status: ['Entwurf', 'Gesendet', 'Antwort da', 'Interessiert', 'Zeiten vorgeschlagen', 'Gebucht'],
    },
    screen: {
      to: 'An',
      draftedBy: 'Entwurf von Nova',
      subject: 'Betreff:',
      spamChecked: 'Auf Spam-Auslöser geprüft',
      send: 'Senden',
      you: 'Sie',
      sentTo: 'An {name} · {day} {time} ihre Zeit',
      sent: 'Gesendet',
      sentFrom: 'Gesendet aus Ihrem Google-Workspace-Postfach',
      followUpScheduled: 'Follow-up 1 geplant',
      followUpsStopped: 'Follow-ups gestoppt: Dana hat geantwortet',
      replyType: 'Antworttyp',
      novaInThread: 'Nova, im selben Thread',
      slotsMessage: 'Freut mich, dass es hilfreich ist, Dana. Passt einer dieser Termine?',
      repsCalendar: 'Kalender des Vertriebs',
      nextWeek: 'nächste Woche',
    },
  },

  howItWorks: {
    eyebrow: 'So funktioniert es',
    title: 'Einmal einrichten. Nova erledigt den Rest.',
    description: 'Vier Schritte vom verbundenen Postfach bis zu Terminen in Ihrem Kalender.',
    stepLabel: 'Schritt {n}: ',
    steps: [
      {
        title: 'Google Workspace verbinden',
        text: 'Einmal autorisieren. Nova sendet aus Ihren eigenen Postfächern und liest Antworten in denselben Threads.',
      },
      {
        title: 'Zielgruppe beschreiben',
        text: 'Hinterlegen Sie Unternehmensprofil, Produkte und Personas und importieren Sie Kontakte mit dem CSV-Assistenten.',
      },
      {
        title: 'Autonomiestufe wählen',
        text: 'Prüfen Sie anfangs jede E-Mail. Wechseln Sie zum Vollautomatik-Modus, wenn Sie den Entwürfen vertrauen.',
      },
      {
        title: 'Nova bucht die Termine',
        text: 'Antworten werden beantwortet, Zeitfenster vorgeschlagen und Termine landen in den Kalendern Ihrer Vertriebsmitarbeiter.',
      },
    ],
  },

  featureGrid: {
    eyebrow: 'Funktionen',
    title: 'Mit dem Versand ist es nicht getan',
    description: 'Die meisten Tools versenden E-Mails. Nova bearbeitet auch die Antwort und bucht den Termin.',
    learnMore: 'Mehr erfahren',
    learnMoreAbout: 'über {title}',
    items: [
      {
        title: 'KI-E-Mail-Entwürfe',
        text: 'Jede E-Mail entsteht aus Ihrem Unternehmensprofil, Produkt, Ihrer Persona, dem Kontakt und dem bisherigen Thread und wird dann auf Spam-Auslöser geprüft.',
      },
      {
        title: 'Follow-ups, die bei Antwort stoppen',
        text: 'Sequenzen mit festem Timing senden im selben „Re:“-Thread und stoppen, sobald jemand antwortet.',
      },
      {
        title: 'Jede Antwort bearbeitet',
        text: 'Nova ordnet Antworten neun Typen zu, von „interessiert“ über „abwesend“ bis „rechtliche Drohung“, und führt für jeden die passende Aktion aus.',
      },
      {
        title: 'Automatische Buchung',
        text: 'Freie Zeitfenster kommen aus dem Google Calendar. Buchungen enthalten einen Meet-Link, Schutz vor Doppelbuchungen und Erinnerungen.',
      },
      {
        title: 'Kalender-Routing',
        text: 'Leiten Sie Termine an den richtigen Vertriebsmitarbeiter weiter: per Round Robin, gewichtet, sequenziell oder nach frühester Verfügbarkeit.',
      },
      {
        title: 'Schutz der Zustellbarkeit',
        text: 'Ramp-up-Limits, DNS-Prüfungen und eine automatische Bremse bei Bounce- und Beschwerderaten schützen Ihre Versanddomain.',
      },
    ],
  },

  replies: {
    eyebrow: 'Antwortbearbeitung',
    title: 'Jede Antwort eingeordnet und beantwortet',
    description:
      'Nova liest jede Antwort, ordnet sie einem von neun Typen zu und führt die passende Aktion aus: buchen, zurückstellen, sperren oder an eine Person übergeben.',
    incoming: 'Eingehende Antworten',
    example: 'Beispiel',
    play: 'Antworten abspielen',
    pause: 'Antworten pausieren',
    pausedWhileLooking: 'Pausiert, während Sie hinsehen',
    reading: 'Nova liest die Antwort',
    justSorted: 'Gerade eingeordnet',
    nineTypes: 'Neun Antworttypen',
    sorted: 'Eingeordnet:',
    hint: 'Klicken Sie auf einen Typ, um zu sehen, wie Nova ihn bearbeitet',
    exampleReply: 'Beispielantwort',
    whatNovaDoes: 'Was Nova tut',
    types: [
      {
        name: 'Interessiert',
        example: '„Klingt hilfreich, können wir sprechen?“',
        action: 'Schlägt Zeitfenster vor und bucht den Termin',
        short: 'Zeiten gesendet',
      },
      {
        name: 'Einwand',
        example: '„Wir nutzen dafür bereits ein Tool.“',
        action: 'Geht auf den Einwand ein, im Rahmen Ihres Playbooks',
        short: 'beantwortet',
      },
      {
        name: 'Nicht jetzt',
        example: '„Vielleicht nächstes Quartal.“',
        action: 'Stellt den Kontakt zurück und meldet sich später erneut',
        short: 'zurückgestellt',
      },
      {
        name: 'Abwesend',
        example: '„Ab dem 14. wieder da.“',
        action: 'Pausiert und macht nach dem Rückkehrdatum weiter',
        short: 'pausiert bis Rückkehr',
      },
      { name: 'Abmeldung', example: '„Bitte entfernen Sie mich.“', action: 'Sperrt die Adresse sofort', short: 'gesperrt' },
      {
        name: 'Rechtliche Drohung',
        example: '„Ich werde das melden.“',
        action: 'Stoppt den Thread und übergibt ihn an eine Person',
        short: 'an Person übergeben',
      },
      { name: 'Rückruf', example: '„Rufen Sie mich einfach an.“', action: 'Übergibt den Kontakt an den Vertrieb', short: 'an Vertrieb übergeben' },
      {
        name: 'Weitergeleitet',
        example: '„Ich nehme meinen Kollegen Sam dazu.“',
        action: 'Führt das Gespräch mit dem neuen Kontakt fort',
        short: 'neuer Kontakt übernommen',
      },
      {
        name: 'Bounce',
        example: 'Unzustellbarkeitsmeldung',
        action: 'Sperrt die Adresse und zählt sie für die automatische Bremse',
        short: 'gesperrt, zählt für Bremse',
      },
    ],
    stream: [
      { from: 'Maya, Acme', text: 'Klingt hilfreich, können wir sprechen?' },
      { from: 'Abwesenheitsnotiz', text: 'Ich bin bis zum 14. abwesend und habe nur eingeschränkt Zugriff auf E-Mails.' },
      { from: 'Jonas, Northwind', text: 'Wir nutzen dafür bereits ein Tool.' },
      { from: 'Priya, Helix', text: 'Vielleicht nächstes Quartal, die Budgets stehen vorerst fest.' },
      { from: 'Leo, Brightpath', text: 'Bitte entfernen Sie mich von Ihrer Liste.' },
      { from: 'Mail Delivery System', text: 'Zustellung fehlgeschlagen: Adresse nicht gefunden.' },
      { from: 'Sara, Kinetic', text: 'Rufen Sie mich einfach morgen Vormittag an.' },
      { from: 'Tom, Orbital', text: 'Ich nehme meinen Kollegen Sam dazu, er ist dafür zuständig.' },
      { from: 'Dan, Vertex', text: 'Donnerstag passt. Welche Zeiten haben Sie?' },
      { from: 'R. Hale', text: 'Schreiben Sie mir noch einmal, und ich melde das.' },
      { from: 'Abwesenheitsnotiz', text: 'Ab Montag wieder da, dann antworte ich.' },
      { from: 'Ana, Lumen', text: 'Interessant. Schicken Sie mir ein paar Termine?' },
    ],
  },

  productTour: {
    eyebrow: 'Einblick ins Produkt',
    title: 'Sehen Sie genau, was Nova tut',
    description: 'Vier Ansichten, die Ihr Team jeden Tag nutzt.',
    tablistLabel: 'Produktansichten',
    tabs: [
      {
        label: 'Dashboard',
        title: 'Sehen Sie, was Nova heute erledigt hat',
        text: 'Versand, Antworten, Termine und jede Agentenaktion an einem Ort.',
        bullets: ['Kampagnenstatistiken und ein Jahresbericht', 'Aktivitätsfeed aller Agentenaktionen', 'Gebuchte Termine pro Kampagne'],
        more: 'Mehr zum Dashboard',
      },
      {
        label: 'Freigaben',
        title: 'Mit einem Klick freigeben, bearbeiten oder ablehnen',
        text: 'Auf den niedrigeren Autonomiestufen warten Entwürfe hier auf Sie.',
        bullets: ['Entwurf vor der Freigabe bearbeiten', 'Eine ganze Persona auf einmal freigeben', 'Ablehnungsgründe trainieren die KI'],
        more: 'Mehr zu Freigaben',
      },
      {
        label: 'Antworten',
        title: 'Jede Antwort eingeordnet und beantwortet',
        text: 'Jede Antwort erhält einen Typ, und jeder Typ eine Aktion.',
        bullets: [
          'Neun Antworttypen, je eine Aktion',
          'Abmeldungen automatisch gesperrt',
          'Rechtliche Drohungen und „Rufen Sie mich an“ gehen an einen Menschen',
        ],
        more: 'Mehr zu Antworten',
      },
      {
        label: 'Buchungen',
        title: 'Termine im richtigen Kalender',
        text: 'Gebucht nach echter Verfügbarkeit, ohne Hin und Her.',
        bullets: ['Zeitfenster aus der Google-Calendar-Verfügbarkeit', 'Meet-Link plus Erinnerungen 24 Std. und 1 Std. vorher', 'Follow-up bei Nichterscheinen'],
        more: 'Mehr zu Buchungen',
      },
    ],
  },

  autonomyDial: {
    eyebrow: 'Autonomiestufen',
    title: 'Sie entscheiden, wie viel Nova allein erledigt',
    description:
      'Die meisten Teams starten auf Stufe 1, prüfen eine Woche lang Entwürfe und gehen dann Stufe für Stufe höher.',
    levels: [
      {
        title: 'Jede E-Mail prüfen',
        text: 'Nova entwirft. Sie geben jede E-Mail vor dem Versand frei.',
        review: 'Jede E-Mail',
        alone: 'Entwirft und reiht ein',
      },
      {
        title: 'Nur erste E-Mails prüfen',
        text: 'Sie geben die erste E-Mail frei. Follow-ups und Antworten gehen automatisch hinaus.',
        review: 'Nur erste E-Mails',
        alone: 'Follow-ups und Antworten',
      },
      {
        title: 'Nur freigegebene Vorlagen',
        text: 'Nova sendet frei, aber nur mit Vorlagen, die Sie freigegeben haben.',
        review: 'Neue Vorlagen',
        alone: 'Sendet mit freigegebenen Vorlagen',
      },
      {
        title: 'Vollständiger Autopilot',
        text: 'Nova sendet, antwortet und bucht eigenständig. Übergaben landen weiterhin bei Ihnen.',
        review: 'Nur Übergaben',
        alone: 'Sendet, antwortet und bucht',
      },
    ],
    legend: 'Autonomiestufe',
    level: 'Stufe {n}',
    levelShort: 'S{n}',
    levelHeading: 'Stufe {n}: {title}',
    youReview: 'Sie prüfen',
    novaAlone: 'Nova erledigt allein',
    summary:
      'In diesem Beispiel mit {total} E-Mails warten {waiting} auf Ihre Freigabe, {handoffs} geht an eine Person und {sent} sendet Nova selbst.',
    counters: { waiting: 'Wartet auf Sie', sent: 'Von Nova gesendet', handoffs: 'An eine Person übergeben' },
    example: 'Beispiel',
    play: 'E-Mails abspielen',
    pause: 'E-Mails pausieren',
    track: { nova: 'Nova', check: 'Freigabeprüfung', sent: 'Gesendet' },
    waitingLane: 'Wartet auf Ihre Freigabe',
    approveAll: 'Alle freigeben',
    nothingWaiting: 'Nichts wartet. Nova sendet diese selbstständig.',
    more: 'und {n} weitere',
    handoffLane: 'An eine Person übergeben',
    handoffNote: 'Rückrufwünsche, rechtliche Drohungen und Preisfragen außerhalb des Playbooks landen auf jeder Stufe bei Ihnen.',
    kinds: { first: 'Erste E-Mail', followup: 'Follow-up', reply: 'Antwort', booking: 'Buchung', handoff: 'Übergabe' },
    routes: { approval: 'Freigabe nötig', handoff: 'An eine Person', sent: 'Wird gesendet' },
    approvedTemplate: 'Freigegebene Vorlage',
    newTemplate: 'Neue Vorlage',
    subjects: [
      'Idee für Acmes Outbound',
      'Re: Idee für Acmes Outbound',
      'Re: Klingt hilfreich',
      'Eine Frage an Northwind',
      'Donnerstag 10:30 ist gebucht',
      '„Rufen Sie mich einfach an.“',
      'Re: Eine Frage an Northwind',
      'Re: Wir nutzen bereits ein Tool',
    ],
  },

  deliverability: {
    eyebrow: 'Zustellbarkeit',
    title: 'Gebaut, um Ihre Domain zu schützen',
    description:
      'Nova sendet von Ihrer echten Domain und geht deshalb sorgsam mit ihr um. Schutzmechanismen laufen ständig auf jedem Postfach.',
    items: [
      { title: 'Ramp-up-Pläne', text: 'Neue Postfächer starten klein und wachsen schrittweise.' },
      { title: 'Automatische Bremse', text: 'Der Versand pausiert, wenn Bounce- oder Beschwerderaten Ihr Limit überschreiten.' },
      { title: 'DNS-Prüfungen', text: 'SPF-, DKIM-, DMARC- und Tracking-Einträge werden für Sie geprüft.' },
      { title: 'Sperrlisten', text: 'Sperren Sie einzelne Adressen oder ganze Domains mit *@domain.' },
      { title: 'Lokale Versandfenster', text: 'Werktags 9:00–17:00 in der Zeitzone jedes Kontakts.' },
      { title: 'Vorfälle', text: 'Probleme eröffnen einen Vorfall mit Zeitverlauf, damit nichts untergeht.' },
    ],
    button: 'Domain kostenlos prüfen',
  },

  autoBrake: {
    title: 'Simulator der automatischen Bremse',
    example: 'Beispiel',
    play: 'Diagramm abspielen',
    pause: 'Diagramm pausieren',
    paused: 'Pausiert',
    sending: 'Versand läuft',
    sendsPerMinute: 'Sendungen pro Minute',
    bounceRate: 'Bounce-Rate',
    complaintRate: 'Beschwerderate',
    overLimit: 'Über dem Limit',
    underLimit: 'Unter dem Limit',
    limit: 'Limit {limit}%',
    valueOver: '{value} Prozent, auf oder über dem Limit von {limit} Prozent',
    valueUnder: '{value} Prozent, unter dem Limit von {limit} Prozent',
    status: {
      normal: {
        title: 'Normaler Versand',
        text: 'Bounce- und Beschwerderaten liegen unter den Limits. Nova sendet weiter.',
      },
      paused: {
        title: 'Automatische Bremse: Versand pausiert',
        text: 'Ein Limit wurde überschritten, daher hat dieses Postfach den Versand gestoppt und ein Vorfall wurde eröffnet.',
      },
      recovered: {
        title: 'Automatische Bremse: weiterhin pausiert',
        text: 'Die Raten liegen wieder unter den Limits. Der Versand bleibt pausiert, bis ein Admin die Bremse löst.',
      },
    },
    release: 'Bremse lösen (Admin)',
    timeline: 'Vorfallverlauf',
    noIncidents: 'Keine Vorfälle. Die Limits werden ständig geprüft.',
    log: {
      paused: 'Postfach pausiert, Vorfall eröffnet und Team benachrichtigt',
      bounceCause: 'Bounce-Rate {value}% hat das Limit von {limit}% überschritten',
      complaintCause: 'Beschwerderate {value}% hat das Limit von {limit}% überschritten',
      backUnder: 'Raten wieder unter den Limits. Die Bremse bleibt aktiv, bis ein Admin sie löst',
      released: 'Admin hat die Bremse gelöst. Versand fortgesetzt, Vorfall behoben',
    },
  },

  integrations: {
    eyebrow: 'Integrationen',
    title: 'Funktioniert mit den Tools, die Sie bereits nutzen',
    description:
      'Google Workspace übernimmt Versand und Buchung. CRMs und Anbieter von Kontaktdaten werden darum herum angebunden.',
    seeAll: 'Alle Integrationen ansehen',
    statuses: { available: 'Verfügbar', connect: 'Verbinden · Sync folgt', soon: 'Katalog · Abruf folgt' },
    items: [
      { name: 'Gmail', text: 'Senden und Antworten lesen aus Ihren eigenen Postfächern.' },
      { name: 'Google Calendar', text: 'Freie Zeitfenster finden und mit Meet-Link buchen.' },
      { name: 'Google Workspace', text: 'Domainweite Delegierung mit vier eng gefassten Berechtigungen.' },
      { name: 'HubSpot', text: 'Verbinden Sie Ihr Portal schon heute. Push-Sync ist in Arbeit.' },
      { name: 'Salesforce', text: 'Verbinden Sie Ihre Org schon heute. Push-Sync ist in Arbeit.' },
      { name: 'Pipedrive', text: 'Verbinden Sie Ihr Konto schon heute. Push-Sync ist in Arbeit.' },
      { name: 'Apollo & Datenanbieter', text: 'Apollo, ZoomInfo, Lusha, Hunter, Clearbit und weitere.' },
    ],
  },

  stats: {
    heading: '247Meetings in Zahlen',
    items: [
      { label: 'Antworttypen, klassifiziert und bearbeitet' },
      { label: 'Autonomiestufen, von „alles prüfen“ bis Vollautomatik' },
      { label: 'Terminerinnerungen, automatisch gesendet' },
      { label: 'Versandfenster an Werktagen, in der Zeitzone des Kontakts' },
    ],
  },

  testimonials: {
    eyebrow: 'Kunden',
    title: 'Was Teams über Nova sagen',
    description: 'Gründer, Vertriebsleiter und RevOps-Teams darüber, wie sie Outbound an einen KI-Agenten übergeben.',
    items: [
      {
        quote:
          'Früher gingen warme Antworten in irgendeinem Postfach verloren. Heute bekommt jede Antwort innerhalb von Minuten eine Reaktion, und der Termin steht bereits im Kalender des richtigen Vertriebsmitarbeiters.',
        name: 'Maya Chen',
        role: 'Head of Sales, Northfield Analytics',
      },
      {
        quote:
          'Ich bin Solo-Gründer ohne SDR. Nova bucht jede Woche meine Erstgespräche, und die erste E-Mail jeder Sequenz gebe ich weiterhin selbst frei.',
        name: 'Daniel Okafor',
        role: 'Gründer, Ledgerline',
      },
      {
        quote:
          'Die automatische Bremse hat ein Postfach pausiert, bevor unsere Bounce-Rate zum Problem wurde. Erst das hat die IT überzeugt, eine KI von unserer Domain senden zu lassen.',
        name: 'Priya Raman',
        role: 'RevOps Lead, Brightway Logistics',
      },
    ],
  },

  pricingTeaser: {
    eyebrow: 'Preise',
    title: 'Einfache Preise, die mit Terminen skalieren, nicht mit Lizenzen',
    description: 'Jeder Plan enthält den kompletten Ablauf: Entwürfe, Follow-ups, Antwortbearbeitung und Buchung.',
    recommended: 'Empfohlen',
    perMonth: '/ Monat',
    custom: 'Individuell',
    plans: {
      starter: {
        name: 'Starter',
        pitch: 'Für Gründer, die Outbound testen.',
        cta: 'Kostenlos starten',
        features: ['1 Versandpostfach', 'KI-Entwürfe und Follow-ups', 'Antwortklassifizierung'],
      },
      growth: {
        name: 'Growth',
        pitch: 'Für kleine Vertriebsteams.',
        cta: 'Kostenlos starten',
        features: ['Bis zu 5 Versandpostfächer', 'Alles aus Starter', 'Kalender-Routing über mehrere Vertriebsmitarbeiter'],
      },
      scale: {
        name: 'Scale',
        pitch: 'Für SDR-Teams und Agenturen.',
        cta: 'Kostenlos starten',
        features: ['Bis zu 15 Versandpostfächer', 'Alles aus Growth', 'Mehrere Workspaces'],
      },
    },
    needMore: 'Mehr Postfächer oder eine Sicherheitsprüfung nötig?',
    compareAll: 'Alle Pläne vergleichen',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Häufig gestellte Fragen',
    stillHaveQuestions: 'Noch Fragen?',
    talkToUs: 'Sprechen Sie mit uns',
    seeAll: 'Alle FAQs ansehen',
    items: [
      {
        question: 'Was genau macht Nova?',
        answer:
          'Nova schreibt und versendet Ihre ersten E-Mails und Follow-ups, liest jede Antwort, ordnet sie einem von neun Typen zu, beantwortet sie, schlägt Termine vor und bucht den Termin mit Meet-Link im Google Calendar des richtigen Vertriebsmitarbeiters. Außerdem versendet Nova Erinnerungen und fasst bei Nichterscheinen nach.',
      },
      {
        question: 'Muss ich die KI eigenständig senden lassen?',
        answer:
          'Nein. Es gibt vier Autonomiestufen. Auf Stufe 1 geben Sie jede E-Mail frei. Auf Stufe 4 arbeitet Nova eigenständig. Die meisten Teams starten auf Stufe 1 und gehen höher, sobald sie den Entwürfen vertrauen.',
      },
      {
        question: 'Welche E-Mail-Anbieter unterstützen Sie?',
        answer:
          'Derzeit Google Workspace. Nova sendet über domainweite Delegierung aus Ihren eigenen Postfächern und bucht im Google Calendar. Die Unterstützung für Gmail-Konten außerhalb von Workspace ist in Arbeit.',
      },
      {
        question: 'Wie schützen Sie meine Versanddomain?',
        answer:
          'Neue Postfächer werden langsam hochgefahren. Versendet wird werktags während der lokalen Geschäftszeiten jedes Kontakts. Überschreiten Bounce- oder Beschwerderaten Ihr Limit, pausiert eine automatische Bremse den Versand und eröffnet einen Vorfall. Außerdem prüfen wir Ihre SPF-, DKIM- und DMARC-Einträge und führen Blacklist-Prüfungen durch.',
      },
      {
        question: 'Was passiert, wenn jemand „Rufen Sie mich an“ schreibt oder mit rechtlichen Schritten droht?',
        answer:
          'Nova übergibt den Thread an einen Menschen. Rechtliche Drohungen, Rückrufwünsche und Preisfragen außerhalb Ihres Playbooks landen in der Übergabe-Warteschlange Ihres Teams, statt automatisch beantwortet zu werden.',
      },
      {
        question: 'Kann ich ChatGPT oder Claude mit 247Meetings verbinden?',
        answer:
          'Ein MCP-Server, mit dem KI-Assistenten Ihr Outbound steuern können, ist im Early Access. Tragen Sie sich auf der MCP-Seite in die Warteliste ein, und wir informieren Sie, sobald er verfügbar ist.',
      },
    ],
  },

  ctaBand: {
    ariaLabel: 'Wie Nova Ihnen einen Termin verschafft',
    stages: ['Kontakt', 'E-Mail', 'Antwort', 'Termin'],
  },
}
