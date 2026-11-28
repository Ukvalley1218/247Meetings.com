// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Autopilot: Kaltakquise, die von selbst läuft | 247Meetings',
    description: 'Nova versendet Ihre Erst-E-Mails und Follow-ups, liest und beantwortet jede Antwort und bucht Termine im richtigen Kalender. Jede Aktion wird protokolliert.',
  },
  hero: {
    description: 'Starten Sie eine Kampagne, und Nova übernimmt den ganzen Ablauf: erste E-Mail, Follow-ups, Antworten lesen, beantworten und den Termin buchen. Jeder Schritt wird protokolliert, und Sie entscheiden, wie viel Nova allein erledigt.',
  },
  problem: {
    title: 'Kaltakquise scheitert an den Lücken zwischen Tools',
    description: 'Versenden ist der einfache Teil. Pipeline geht verloren im Follow-up, das niemand geschickt hat, in der Antwort, die niemand gelesen hat, und in den zehn E-Mails, bis ein Termin steht.',
    before: {
      title: 'Kaltakquise von Hand',
      points: [
        'Follow-ups gehen zu spät raus – oder gar nicht',
        'Interessierte Antworten warten bis morgen im Postfach',
        'Zehn E-Mails hin und her für einen einzigen Termin',
        'Niemand weiß, was wem warum geschickt wurde',
      ],
    },
    after: {
      title: 'Kaltakquise mit Autopilot',
      points: [
        'Follow-ups gehen pünktlich raus, im selben Thread',
        'Jede Antwort wird gelesen, eingeordnet und beantwortet',
        'Zeitvorschläge basieren auf echter Kalenderverfügbarkeit',
        'Jede Agent-Aktion steht in einem Aktivitäts-Feed',
      ],
    },
  },
  benefitsTitle: 'Ein Agent für den ganzen Outbound-Ablauf',
  benefits: [
    {
      eyebrow: 'Senden',
      title: 'Erst-E-Mails und Follow-ups, pünktlich',
      text: 'Nova schreibt jede E-Mail auf Basis Ihres Unternehmensprofils, Produkts und Ihrer Persona und versendet sie während der Geschäftszeiten des Kontakts. Follow-ups landen im selben „Re:“-Thread und stoppen, sobald jemand antwortet.',
      bullets: [
        'Versandfenster werktags, 9:00–17:00 in der Zeitzone des Kontakts',
        'Hochlauf-Limits pro Postfach schützen Ihre Domain',
        'Stopp bei Antwort in jeder Sequenz',
      ],
      link: {
        label: 'Mehr zu Follow-up-Sequenzen',
      },
    },
    {
      eyebrow: 'Antworten',
      title: 'Jede Antwort gelesen, eingeordnet und beantwortet',
      text: 'Jede Antwort erhält einen von neun Typen, von interessiert und „gerade nicht“ bis Abwesenheit, Abmeldung und rechtliche Drohung. Jeder Typ löst die passende Aktion aus: Ein interessierter Kontakt wartet nie, und eine Abmeldung erhält nie wieder eine E-Mail.',
      bullets: [
        'Interessierte Antworten erhalten Terminvorschläge',
        '„Gerade nicht“ wird zurückgestellt und später wieder aufgegriffen',
        'Abmeldungen werden sofort gesperrt',
      ],
      link: {
        label: 'Mehr zur Antwortbearbeitung',
      },
    },
    {
      eyebrow: 'Buchen',
      title: 'Von „interessiert“ zum gebuchten Termin',
      text: 'Nova liest freie Zeiten aus den Google Calendars Ihrer Vertriebler, schlägt in der Antwort Zeiten vor und bucht die, die der Kontakt wählt. Die Einladung enthält einen Google-Meet-Link, und vor dem Gespräch gehen Erinnerungen raus.',
      bullets: [
        'Schutz vor Doppelbuchungen in jedem Kalender',
        'Routing per Round Robin, gewichtet oder nach frühester Verfügbarkeit',
        'Erinnerungen 24 Stunden und 1 Stunde vorher, plus Follow-up bei Nichterscheinen',
      ],
      link: {
        label: 'Mehr zur automatischen Terminbuchung',
      },
    },
    {
      eyebrow: 'Steuern',
      title: 'Jede Aktion protokolliert. Nichts verborgen.',
      text: 'Autopilot heißt nicht Blackbox. Jede E-Mail, Einordnung, Übergabe und Buchung erscheint im Aktivitäts-Feed des Agenten, und Sie bestimmen, wie viel Nova ohne Rückfrage tun darf.',
      bullets: [
        'Vier Autonomiestufen, von „alles prüfen“ bis voll automatisch',
        'Rechtliche Drohungen und Gesprächswünsche gehen an einen Menschen',
        'Jede Kampagne jederzeit pausieren',
      ],
      link: {
        label: 'Mehr zu den Autonomiestufen',
      },
    },
  ],
  steps: {
    title: 'Was nach dem Start passiert',
    items: [
      {
        title: 'Sie starten eine Kampagne',
        text: 'Wählen Sie Personas, eine Sequenz und eine Autonomiestufe und klicken Sie auf Start.',
      },
      {
        title: 'Nova versendet',
        text: 'Erst-E-Mails gehen während der Geschäftszeiten jedes Kontakts raus, innerhalb Ihrer Postfach-Limits.',
      },
      {
        title: 'Nova fasst nach',
        text: 'Nach Ihrem Zeitplan, im selben Thread, bis jemand antwortet.',
      },
      {
        title: 'Nova liest Antworten',
        text: 'Jede Antwort wird eingeordnet und dann beantwortet oder an einen Menschen übergeben.',
      },
      {
        title: 'Nova bucht',
        text: 'Zeiten werden vorgeschlagen, der Termin wird gebucht und Erinnerungen werden versendet.',
      },
    ],
  },
  faqs: [
    {
      question: 'Bedeutet Autopilot, dass die KI ohne meine Prüfung versendet?',
      answer: 'Nur wenn Sie das möchten. Auf Autonomiestufe 1 geben Sie jede E-Mail vor dem Versand frei. Die meisten Teams starten dort, prüfen eine Woche lang Entwürfe und steigen dann Stufe für Stufe auf.',
    },
    {
      question: 'Was passiert, wenn eine Antwort einen Menschen braucht?',
      answer: 'Nova übergibt sie. Rechtliche Drohungen, Gesprächswünsche und Preisfragen außerhalb Ihres Leitfadens landen in der Übergabe-Warteschlange Ihres Teams statt einer automatischen Antwort.',
    },
    {
      question: 'Kann ich den Autopiloten pausieren?',
      answer: 'Ja. Pausieren oder starten Sie jede Kampagne jederzeit. Der Versand pausiert außerdem von selbst, wenn Ihre Bounce- oder Beschwerderate den festgelegten Grenzwert überschreitet.',
    },
    {
      question: 'Aus welchen Postfächern versendet Nova?',
      answer: 'Aus Ihren eigenen Google-Workspace-Postfächern. E-Mails kommen von Ihrer echten Domain, und Antworten landen im selben Thread, sodass Kontakte ein normales Gespräch mit Ihrem Team sehen.',
    },
  ],
  cta: {
    title: 'Schalten Sie Ihre Kaltakquise auf Autopilot',
    description: 'Sehen Sie in einer 30-minütigen Demo, wie Nova eine Kampagne von der ersten E-Mail bis zum gebuchten Termin durchführt.',
  },
}
