// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Kampagnen-Builder für Kaltakquise-E-Mails | 247Meetings',
    description: 'Starten Sie eine Outbound-Kampagne in vier Schritten: Ziel und Zielgruppe, Sequenz, Tracking, dann Prüfung und Start. Nova übernimmt ab dort.',
  },
  hero: {
    description: 'Vier Schritte von der Idee zur laufenden Kampagne: Wählen Sie, wen Sie ansprechen, wählen Sie eine Sequenz, legen Sie das Tracking fest, dann prüfen und starten Sie. Nova führt von der ersten E-Mail bis zum gebuchten Termin.',
  },
  problem: {
    title: 'Outbound-Einrichtung sollte keine Woche dauern',
    description: 'Die meisten Kampagnentools verlangen zwanzig Einstellungen, bevor die erste E-Mail geht. Die meisten dieser Entscheidungen sollten Standardwerte sein.',
    before: {
      title: 'Kampagneneinrichtung heute',
      points: [
        'Listen, Vorlagen und Zeitpläne liegen in verschiedenen Tools',
        'Versandlimits werden geschätzt und dann überschritten',
        'Niemand prüft die gesamte Einrichtung, bevor sie live geht',
        'Der Start bedeutet, die letzte Kampagne zu kopieren und zu hoffen',
      ],
    },
    after: {
      title: 'Mit dem Kampagnen-Builder',
      points: [
        'Zielgruppe, Sequenz und Tracking in einem Ablauf',
        'Postfach-Limits und Versandfenster werden für Sie angewendet',
        'Ein Prüfschritt zeigt genau, was passieren wird',
        'Ein Klick zum Starten, Pausieren oder Fortsetzen',
      ],
    },
  },
  benefitsTitle: 'Vier Schritte, dann führt Nova die Kampagne aus',
  benefits: [
    {
      eyebrow: 'Schritt 1 · Ziel und Zielgruppe',
      title: 'Beginnen Sie damit, wem Sie verkaufen',
      text: 'Wählen Sie die Personas und Lead-Listen für diese Kampagne. Nova kennt bereits Ihr Unternehmensprofil und Ihre Produkte, sodass jede E-Mail für die gewählten Personen geschrieben wird.',
      bullets: [
        'Eine oder mehrere Personas ansprechen',
        'Importierte, geprüfte Lead-Listen verwenden',
        'Unterdrückte Kontakte werden automatisch ausgeschlossen',
      ],
      link: {
        label: 'Mehr über ICPs und Personas',
      },
    },
    {
      eyebrow: 'Schritt 2 · Sequenz',
      title: 'Wählen Sie, wie die Follow-ups ablaufen',
      text: 'Nutzen Sie eine integrierte oder eine eigene Sequenz. Legen Sie die Anzahl der Schritte und die Tage dazwischen fest. Jeder Schritt wird unter der ersten E-Mail eingereiht und stoppt bei einer Antwort.',
      bullets: [
        'Integrierte und eigene Sequenzen',
        'Zeitplanung pro Schritt',
        'Stopp bei Antwort immer aktiv',
      ],
      link: {
        label: 'Mehr über Follow-up-Sequenzen',
      },
    },
    {
      eyebrow: 'Schritt 3 · Tracking',
      title: 'Legen Sie fest, was Sie messen',
      text: 'Schalten Sie Öffnungs- und Klick-Tracking pro Kampagne ein oder aus. Das Tracking läuft über Ihre eigene Domain, und jede E-Mail enthält einen Abmeldelink.',
      bullets: [
        'Schalter für Öffnungs- und Klick-Tracking',
        'Eigene Tracking-Domain',
        'Abmeldelink in jeder E-Mail',
      ],
      link: {
        label: 'Mehr über Tracking',
      },
    },
  ],
  steps: {
    title: 'Vom leeren Blatt zur laufenden Kampagne',
    items: [
      {
        title: 'Ziel und Zielgruppe',
        text: 'Wählen Sie Personas und die Lead-Listen, die Sie erreichen möchten.',
      },
      {
        title: 'Sequenz',
        text: 'Wählen Sie eine integrierte oder eigene Sequenz und deren Timing.',
      },
      {
        title: 'Tracking',
        text: 'Legen Sie die Optionen für Öffnungen, Klicks und Abmeldungen fest.',
      },
      {
        title: 'Prüfen und starten',
        text: 'Prüfen Sie die Zusammenfassung, wählen Sie eine Autonomiestufe und starten Sie.',
      },
    ],
  },
  faqs: [
    {
      question: 'Wie lange dauert der Start einer Kampagne?',
      answer: 'Sobald Ihre Postfächer, Ihr Unternehmensprofil und die Leads bereitstehen, sind es vier kurze Schritte. Der Großteil der Arbeit besteht darin, die Zielgruppe festzulegen.',
    },
    {
      question: 'Kann ich eine Kampagne nach dem Start bearbeiten?',
      answer: 'Sie können eine Kampagne jederzeit pausieren und fortsetzen. Pausieren Sie zuerst, wenn Sie Zielgruppe oder Sequenz ändern möchten, damit während der Änderung nichts versendet wird.',
    },
    {
      question: 'Welche Autonomiestufe sollte eine neue Kampagne verwenden?',
      answer: 'Beginnen Sie mit Stufe 1, damit Sie jede E-Mail freigeben. Nach einer Woche guter Entwürfe wechseln Sie zu Stufe 2 oder höher.',
    },
    {
      question: 'Könnte eine neue Kampagne meine Versanddomain schädigen?',
      answer: 'Kampagnen beachten das Aufwärmlimit und das Versandfenster jedes Postfachs, und die Auto-Bremse pausiert den Versand, wenn Bounce- oder Beschwerderaten steigen.',
    },
  ],
  cta: {
    title: 'Starten Sie Ihre erste Kampagne mit Nova',
    description: 'Wir bauen sie gemeinsam mit Ihnen live in der Demo.',
  },
}
