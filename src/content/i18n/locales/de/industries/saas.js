// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold E-Mails für SaaS-Unternehmen: mehr Demos buchen | 247Meetings',
    description:
      'Outbound für SaaS: personaspezifische E-Mails, Follow-ups im selben Verlauf und Demos im Kalender des richtigen Account Executives. Sehen Sie einen SaaS-Beispielverlauf.',
  },
  hero: {
    eyebrow: 'Für SaaS',
    title: 'Outbound, das SaaS-Demos bucht',
    description:
      'SaaS-Käufer bekommen täglich ein Dutzend Kaltakquise-E-Mails. Nova schreibt über ihr tatsächliches Problem, folgt im selben Verlauf nach und macht aus „Zeigen Sie es mir“ eine Demo im Kalender des richtigen Account Executives.',
    pains: ['Die Demo-Pipeline hängt am Inbound', 'Generische Sequenzen werden ignoriert', 'Neue SDRs brauchen Monate, bis sie produktiv sind'],
  },
  personas: {
    title: 'Zwei Käufer, die ein SaaS-Team ansprechen könnte',
    description: 'Beispiel-Personas für ein Unternehmen, das Analysen von Kundenfeedback verkauft. Ihre werden Ihr eigenes Produkt widerspiegeln.',
    items: [
      {
        title: 'VP Product',
        company: 'B2B-SaaS, 100–500 Mitarbeitende',
        pain: 'Roadmap-Entscheidungen fallen aus dem Bauch, weil Kundenfeedback über verschiedene Tools verstreut ist.',
        tone: 'Neugierig und knapp. Produktverantwortliche überfliegen; eine klare Idee pro E-Mail.',
        angle: 'Eine konkrete Erkenntnis, die ihre eigenen Daten zeigen könnten, keine Funktionsliste.',
      },
      {
        title: 'Leiter Customer Success',
        company: 'B2B-SaaS-Scale-up, Series B und später',
        pain: 'Abwanderung wird erst bei der Kündigungs-E-Mail bemerkt, wenn es für den Kunden zu spät ist.',
        tone: 'Praxisnah und einfühlsam. Gemessen wird an Kundenbindung, nicht an Neuheit.',
        angle: 'Frühwarnung bei gefährdeten Konten und weniger Zeit beim Lesen von Tickets.',
      },
    ],
  },
  thread: {
    title: 'Ein SaaS-Beispielverlauf von Anfang bis Ende',
    description: 'Von Nova für die Persona Leiter Customer Success geschrieben. Namen und Unternehmen sind fiktiv.',
    subject: 'Abwanderungssignale in Ihren Support-Tickets',
    email: {
      from: 'Sam von Signalyst',
      to: 'Marco R., Leiter CS',
      body: [
        'Hallo Marco,',
        'Die meisten CS-Teams erfahren, dass ein Kunde unzufrieden ist, aus der Kündigungs-E-Mail. Signalyst liest Support-Tickets und markiert Konten, die abdriften, meist Wochen früher.',
        'Lohnt sich ein 20-minütiger Blick darauf, was es in Ihren Daten markieren würde?',
        'Sam',
      ],
    },
    reply: {
      from: 'Marco R.',
      body: 'Der Zeitpunkt passt. Wir haben gerade zwei Kunden verloren, die wir nicht kommen sahen. Können Sie es mir nächste Woche zeigen?',
    },
    nova: {
      from: 'Sam von Signalyst',
      body: ['Das tut mir leid mit den beiden Kunden, Marco. Hier sind drei Termine, die für Sam nächste Woche passen, in Ihrer Zeitzone:'],
      slots: ['Di 10:00', 'Mi 15:30', 'Do 11:00'],
      close: 'Wählen Sie einen aus, dann sende ich Ihnen eine Google-Meet-Einladung.',
    },
    outcome: 'Als Interessiert eingestuft · Mi 15:30 mit Sam gebucht · Google-Meet-Link gesendet',
    notes: [
      { title: 'Beginnt beim Problem', text: 'Zu spät erkannte Abwanderung ist das Kernproblem der Persona, also beginnt die E-Mail dort.' },
      { title: 'Eine kleine Bitte', text: 'Ein Blick von 20 Minuten, kein „kurzer Call, um Synergien auszuloten“.' },
      { title: 'Antwortet menschlich', text: 'Nova greift auf, was Marco gesagt hat, bevor Termine vorgeschlagen werden.' },
      { title: 'Echte Verfügbarkeit', text: 'Die Slots stammen aus Sams Google Calendar und werden in Marcos Zeitzone angezeigt.' },
    ],
  },
  plays: {
    title: 'Drei Vorgehensweisen, die bei SaaS funktionieren',
    items: [
      { title: 'Demos nach Segment routen', text: 'Schicken Sie Enterprise-Leads an Enterprise-AEs und kleinere Konten an das SMB-Team, mit wöchentlichen Obergrenzen pro Mitarbeiter.' },
      { title: 'Nach Webinaren nachfassen', text: 'Importieren Sie Teilnehmerlisten und lassen Sie Nova persönlich nachfassen, solange das Interesse frisch ist.' },
      { title: '„Nicht jetzt“-Leads reaktivieren', text: 'Antworten wie „nächstes Quartal“ werden zurückgestellt und wieder aufgenommen, wenn es so weit ist.' },
    ],
  },
  compliance: {
    title: 'Compliance-Hinweise für SaaS-Outreach',
    points: [
      'Jede E-Mail enthält einen Abmeldelink, einen List-Unsubscribe-Header und Ihre Postanschrift, wie es die US-Regeln von CAN-SPAM verlangen.',
      'In der EU und im Vereinigten Königreich unterscheiden sich die Regeln für B2B-Kaltakquise je nach Land; manche verlangen eine vorherige Einwilligung. Prüfen Sie, wo Ihre Leads ansässig sind.',
      'Nennen Sie Kunden oder zitieren Sie deren Ergebnisse nicht ohne schriftliche Genehmigung.',
      'Abmeldungen werden sofort und in allen Kampagnen berücksichtigt.',
    ],
    note: 'Allgemeine Informationen, keine Rechtsberatung.',
  },
  faqs: [
    {
      question: 'Können Demos je nach Segment an unterschiedliche Account Executives gehen?',
      answer: 'Ja. Die Kalenderzuweisung kann Termine nach Segment oder Verantwortlichem vergeben oder die Modi Round Robin, gewichtet oder frühestverfügbar nutzen.',
    },
    {
      question: 'Kann Nova vermeiden, Wettbewerber zu erwähnen?',
      answer: 'Ja. Jede Persona hat Themen, die vermieden werden sollen, und Nova hält sich beim Schreiben daran.',
    },
    {
      question: 'Funktioniert es für Unternehmen mit Product-led-Growth?',
      answer: 'Ja, für den vertrieblich begleiteten Teil: Konten erreichen, die zu Ihrem Ideal Customer Profile passen, und Demos mit Ihrem Vertriebsteam buchen.',
    },
  ],
  cta: { title: 'Füllen Sie die Kalender Ihrer AEs mit Demos', description: 'Sehen Sie in einer 30-minütigen Demo, wie Nova für Ihr SaaS-Produkt schreibt.' },
}
