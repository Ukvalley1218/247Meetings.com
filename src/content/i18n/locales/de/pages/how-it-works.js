// DRAFT translation by Claude — needs native-speaker review before launch.
export const howItWorksPage = {
  breadcrumb: {
    product: 'Produkt',
    self: 'So funktioniert es',
  },
  actions: {
    setup: 'Mit der Einrichtung beginnen',
  },
  faqTitle: 'Fragen zum Einstieg',
  meta: {
    title: 'So funktioniert KI-gestützte E-Mail-Akquise, Schritt für Schritt | 247Meetings',
    description: 'Von der Verbindung mit Google Workspace bis zum gebuchten Termin: wie 247Meetings Ihre Kaltakquise einrichtet, startet und betreibt – und wo Sie die Kontrolle behalten.',
  },
  hero: {
    title: 'So funktioniert 247Meetings, Schritt für Schritt',
    description: 'Sie richten alles einmal ein. Danach übernimmt Nova die tägliche Arbeit der Kaltakquise, und Sie greifen ein, wo Sie möchten. Hier sehen Sie genau, was in welcher Reihenfolge passiert.',
  },
  setup: {
    eyebrow: 'Teil 1 · Einrichtung',
    title: 'Vor der ersten E-Mail',
    description: 'Vier Dinge, die Sie einmal erledigen. Unser Team kann sie im Onboarding gemeinsam mit Ihnen umsetzen.',
    dialOf: 'von {n} · einmal einrichten',
    visuals: {
      example: 'Beispiel',
      connect: {
        title: 'Google-Workspace-Verbindung',
        scopes: [
          'E-Mails im Namen Ihres Teams senden',
          'Antworten im selben Thread lesen',
          'Frei/Gebucht in Kalendern sehen',
          'Kalendereinträge erstellen',
        ],
      },
      domain: {
        title: 'Domain-Zustand · yourcompany.com',
        blacklists: 'Blacklists',
        pass: 'OK',
        clear: 'Sauber',
        ramp: 'Postfach-Hochlauf',
        week: 'Woche 1 von 4',
      },
      persona: {
        title: 'Personas, für die Nova schreibt',
        pain: 'Problem:',
        tone: 'Ton:',
        items: [
          {
            name: 'CFO',
            pain: 'Der Monatsabschluss dauert zu lange',
            tone: 'Direkt',
          },
          {
            name: 'Leitung Operations',
            pain: 'Manuelle Arbeit bremst das Team',
            tone: 'Praktisch',
          },
          {
            name: 'Gründer',
            pain: 'Keine Zeit für Kaltakquise',
            tone: 'Knapp',
          },
        ],
      },
      import: {
        title: 'leads.csv · Prüfung',
        mapped: 'Zugeordnete Spalten: E-Mail, Vorname, Firma, Position',
        funnel: [
          'Hochgeladene Zeilen',
          'Gültige E-Mail-Adressen',
          'Nicht auf der Sperrliste',
          'Bereit zur Kontaktaufnahme',
        ],
      },
    },
    items: [
      {
        label: 'Schritt 1',
        title: 'Google Workspace verbinden',
        text: 'Autorisieren Sie 247Meetings per domainweiter Delegation. Nova sendet dann aus Ihren eigenen Postfächern, liest Antworten im selben Thread und bucht in Google Calendar.',
        bullets: [
          'E-Mails als Ihr Team senden und lesen',
          'In den Kalendern Ihrer Vertriebler buchen',
          'Vier eng gefasste Berechtigungen',
        ],
        link: {
          label: 'Mehr zur Google-Workspace-Verbindung',
        },
      },
      {
        label: 'Schritt 2',
        title: 'Domain prüfen',
        text: 'Nova prüft Ihre SPF-, DKIM- und DMARC-Einträge sowie Ihre Tracking-Domain, und jedes Postfach startet mit einem Hochlaufplan.',
        bullets: [
          'DNS- und Blacklist-Prüfung',
          'Hochlaufkurve pro Postfach',
          'Grenzwerte für Bounces und Beschwerden',
        ],
        link: {
          label: 'Mehr zum Zustellbarkeits-Schutz',
        },
      },
      {
        label: 'Schritt 3',
        title: 'Beschreiben, was Sie verkaufen',
        text: 'Hinterlegen Sie Ihr Unternehmensprofil, Ihre Produkte und die Personas, an die Sie verkaufen. Jede E-Mail von Nova baut darauf auf.',
        bullets: [
          'Unternehmensprofil und Produkte',
          'Personas mit Problemen und Tonalität',
          'KI-Vorschläge für weitere Personas',
        ],
        link: {
          label: 'Mehr zu ICP und Personas',
        },
      },
      {
        label: 'Schritt 4',
        title: 'Kontakte importieren',
        text: 'Laden Sie eine CSV hoch, bestätigen Sie die Spaltenzuordnung und lassen Sie die Prüfung ungültige und gesperrte Adressen entfernen.',
        bullets: [
          'Zuordnung mit Trefferquote',
          'Prüftrichter',
          'Sperrliste angewendet',
        ],
        link: {
          label: 'Mehr zum Kontaktimport',
        },
      },
    ],
  },
  launch: {
    eyebrow: 'Teil 2 · Start',
    title: 'Kampagne erstellen und Kontrollstufe wählen',
    rows: [
      {
        eyebrow: 'Kampagnen-Builder',
        title: 'In vier Schritten zur aktiven Kampagne',
        text: 'Wählen Sie Personas und Kontaktlisten, eine Sequenz, legen Sie das Tracking fest, prüfen Sie die Zusammenfassung und starten Sie.',
        bullets: [
          'Fertige oder eigene Sequenzen',
          'Tracking auf Ihrer eigenen Domain',
          'Prüfung vor dem Start',
        ],
        link: {
          label: 'Mehr zum Kampagnen-Builder',
        },
      },
      {
        eyebrow: 'Autonomiestufe',
        title: 'Legen Sie fest, was Nova allein erledigt',
        text: 'Starten Sie auf Stufe 1 und geben Sie jede E-Mail frei. Steigen Sie auf, wenn die Entwürfe Ihr Vertrauen gewinnen – bis zum vollen Autopiloten.',
        bullets: [
          'Vier Stufen',
          'Jederzeit änderbar',
          'Übergaben an einen Menschen auf jeder Stufe',
        ],
        link: {
          label: 'Mehr zu den Autonomiestufen',
        },
      },
    ],
  },
  lifecycle: {
    eyebrow: 'Teil 3 · Jeden Tag',
    title: 'Ein Kontakt, von der ersten E-Mail bis zum Termin',
    description: 'Ein Beispiel dafür, was Nova für einen einzelnen Kontakt tut. Dana ist fiktiv, die Schritte sind echt.',
    items: [
      {
        label: 'Tag 0 · 09:42 ihrer Zeit',
        title: 'Erste E-Mail gesendet',
        text: 'Für Danas Persona geschrieben und innerhalb ihrer Geschäftszeiten gesendet, im Rahmen des Tageslimits des Postfachs.',
      },
      {
        label: 'Tag 3',
        title: 'Follow-up im selben Thread',
        text: 'Noch keine Antwort, also geht der nächste Schritt als „Re:“ mit neuem Ansatz raus.',
      },
      {
        label: 'Tag 5 · 10:36',
        title: 'Dana antwortet: „Klingt relevant. Können wir nächste Woche sprechen?“',
        text: 'Nova stuft die Antwort als interessiert ein und storniert die restlichen Follow-ups.',
      },
      {
        label: 'Tag 5 · 10:39',
        title: 'Drei Zeiten vorgeschlagen',
        text: 'Freie Zeiten kommen aus dem Google Calendar des zugewiesenen Vertrieblers und gehen im selben Thread raus.',
      },
      {
        label: 'Tag 5 · 11:02',
        title: 'Termin gebucht',
        text: 'Dana wählt Dienstag. Die Einladung geht mit Google-Meet-Link raus, geschützt vor Doppelbuchungen.',
      },
      {
        label: 'Tag 9 und Tag 10',
        title: 'Erinnerungen gesendet',
        text: 'Erinnerungen 24 Stunden und 1 Stunde vor dem Gespräch. Erscheint Dana nicht, fasst Nova nach, um neu zu buchen.',
      },
    ],
  },
  yourRole: {
    eyebrow: 'Teil 4 · Ihr Part',
    title: 'Wo Sie eingreifen',
    description: 'Nova erledigt die wiederkehrende Arbeit. Das hier bleibt bei Ihnen.',
    items: [
      {
        title: 'Anfangs Entwürfe prüfen',
        text: 'Auf Stufe 1 und 2 geben Sie Entwürfe frei, bearbeiten oder verwerfen sie. Ihr Feedback prägt die nächsten.',
        link: 'Mehr zu Freigaben',
      },
      {
        title: 'Übergaben bearbeiten',
        text: 'Rechtliche Drohungen, Gesprächswünsche und Preise außerhalb Ihres Leitfadens landen in Ihrer Warteschlange.',
        link: 'Mehr zur Übergabe an Menschen',
      },
      {
        title: 'Die Termine führen',
        text: 'Nova bucht sie. Ihr Team gewinnt sie. Verfolgen Sie die Ergebnisse im Dashboard.',
        link: 'Mehr zu Analytics',
      },
    ],
  },
  faqs: [
    {
      question: 'Was brauche ich vor dem Start?',
      answer: 'Google Workspace für Ihre Versanddomain, Zugriff auf Ihre DNS-Einstellungen, eine Beschreibung dessen, was Sie verkaufen, und eine Kontaktliste.',
    },
    {
      question: 'Wann versendet Nova E-Mails?',
      answer: 'Werktags zwischen 9:00 und 17:00 Uhr in der Zeitzone jedes Kontakts, mit natürlichen Abständen zwischen den Sendungen.',
    },
    {
      question: 'Was, wenn ich alles stoppen möchte?',
      answer: 'Pausieren Sie jede Kampagne jederzeit. Die Auto-Bremse stoppt außerdem selbstständig jeden Versand, wenn Bounce- oder Beschwerderaten Ihre Grenzwerte überschreiten.',
    },
    {
      question: 'Kann Ihr Team bei der Einrichtung helfen?',
      answer: 'Ja. Buchen Sie eine Demo, und wir gehen gemeinsam die Verbindung mit Workspace, die Domainprüfung und Ihre erste Kampagne durch.',
    },
  ],
  cta: {
    title: 'Bereit, es mit Ihren eigenen Kontakten zu sehen?',
    description: 'Buchen Sie eine Demo, und wir gehen die ersten Schritte mit Ihnen.',
  },
}
