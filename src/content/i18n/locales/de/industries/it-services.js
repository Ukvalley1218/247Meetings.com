// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold E-Mails für IT-Dienstleister und MSPs | 247Meetings',
    description:
      'Outbound für IT-Dienstleister und MSPs: E-Mails, die die echten Probleme der IT-Verantwortlichen ansprechen, beständiges Follow-up und automatisch gebuchte Erstgespräche.',
  },
  hero: {
    eyebrow: 'Für IT-Dienstleister',
    title: 'Outbound für IT-Dienstleister und MSPs',
    description:
      'IT-Verantwortliche misstrauen Anbietern und haben wenig Zeit. Nova schreibt schlichte, konkrete E-Mails über die Probleme, die sie tatsächlich haben, folgt geduldig nach und bucht Erstgespräche, sobald sie bereit sind.',
    pains: ['Empfehlungen allein reichen nicht zum Wachstum', 'Ingenieure machen nebenbei Vertrieb', 'Lange Zyklen und vergessene Follow-ups'],
  },
  personas: {
    title: 'Zwei Käufer, die ein IT-Dienstleister ansprechen könnte',
    description: 'Beispiel-Personas für einen Anbieter von Managed IT und Security.',
    items: [
      {
        title: 'IT-Leiter',
        company: 'Mittelständisches Unternehmen, 200–1.000 Mitarbeitende',
        pain: 'Ein kleines Team, das zwischen Support-Tickets, Sicherheit und Projekten aufgerieben wird.',
        tone: 'Technisch und schlicht. Keine Buzzwords; die erkennen sie sofort.',
        angle: 'Eine konkrete Last von ihrem Team nehmen, etwa Patching oder Überwachung außerhalb der Geschäftszeiten.',
      },
      {
        title: 'COO oder Leiter Operations',
        company: 'Wachsendes Unternehmen ohne vollständige IT-Abteilung',
        pain: 'IT-Probleme unterbrechen den Betrieb, und niemand ist klar für die Sicherheit verantwortlich.',
        tone: 'Geschäftsorientiert. Erklären Sie Ergebnisse, nicht Technik.',
        angle: 'Weniger Unterbrechungen und ein verantwortlicher Partner.',
      },
    ],
  },
  thread: {
    title: 'Ein Beispiel-Verlauf für IT-Dienstleistungen',
    description: 'Von Nova für die Persona IT-Leiter geschrieben. Namen und Unternehmen sind fiktiv.',
    subject: 'Überwachung außerhalb der Geschäftszeiten für ein Team von drei Personen',
    email: {
      from: 'Ravi von Northgate IT',
      to: 'Helen K., IT-Leiterin',
      body: [
        'Hallo Helen,',
        'Wenn drei Personen den Support für 400 Mitarbeitende abdecken, landen Alarme außerhalb der Geschäftszeiten meist bei der Person, die am wenigsten geschlafen hat. Wir übernehmen nächtliches Monitoring und Patching für Teams Ihrer Größe, damit Ihre Leute den Tag mit einem Bericht statt mit einem Vorfall beginnen.',
        'Hätten Sie Lust auf ein kurzes Gespräch, um zu prüfen, ob es passt?',
        'Ravi',
      ],
    },
    reply: { from: 'Helen K.', body: 'Das ist für uns ein echtes Problem. Können wir nach unserem Audit reden, in der Woche ab dem 20.?' },
    nova: {
      from: 'Ravi von Northgate IT',
      body: ['Selbstverständlich, Helen. Hier sind einige Termine in dieser Woche (Ihre Zeitzone):'],
      slots: ['Mo 20., 14:00', 'Di 21., 10:30', 'Mi 22., 16:00'],
      close: 'Wählen Sie einen aus, dann sende ich Ihnen die Einladung mit Meet-Link.',
    },
    outcome: 'Als Interessiert eingestuft · Di 21., 10:30 mit Ravi gebucht · Google-Meet-Link gesendet',
    notes: [
      { title: 'Konkret, nicht generisch', text: 'Es nennt eine reale Situation für ein Team aus drei Personen, statt „IT-Lösungen“.' },
      { title: 'Respektiert den Zeitplan', text: 'Helen bat um eine spätere Woche, also bot Nova Termine in dieser Woche an.' },
      { title: 'Kurz und schlicht', text: 'Technische Käufer vertrauen E-Mails, die klingen, als hätte sie ein Ingenieur geschrieben.' },
      { title: 'Im richtigen Kalender gebucht', text: 'Das Routing leitete den Termin an Ravi weiter, der diese Region betreut.' },
    ],
  },
  plays: {
    title: 'Drei Vorgehensweisen, die bei IT-Dienstleistungen funktionieren',
    items: [
      { title: 'Mit einer Aufgabe beginnen', text: 'Bieten Sie an, eine klar umrissene Aufgabe zu übernehmen, und erweitern Sie, wenn Sie Vertrauen gewonnen haben.' },
      { title: 'Geduldiges Follow-up', text: 'Kaufzyklen sind lang. Stellen Sie „Nicht jetzt“-Antworten zurück und melden Sie sich, wenn die Budgets neu verteilt werden.' },
      { title: 'Nach Region oder Spezialisierung routen', text: 'Leiten Sie Security-Leads an Security-Spezialisten und lokale Leads an lokale Account Manager weiter.' },
    ],
  },
  compliance: {
    title: 'Compliance-Hinweise für Outreach im IT-Dienstleistungsbereich',
    points: [
      'Nennen Sie bestehende Kunden, deren Systeme oder Vorfälle nicht ohne schriftliche Genehmigung.',
      'Halten Sie Sicherheitsaussagen präzise; vermeiden Sie Wörter wie „garantiert“ oder „unhackbar“.',
      'Jede E-Mail enthält einen Abmeldelink, einen List-Unsubscribe-Header und Ihre Postanschrift.',
      'Die Regeln für B2B-E-Mails unterscheiden sich in der EU und im Vereinigten Königreich je nach Land; prüfen Sie, wo Ihre Leads ansässig sind.',
    ],
    note: 'Allgemeine Informationen, keine Rechtsberatung.',
  },
  faqs: [
    { question: 'Können Ingenieure E-Mails freigeben, bevor sie versendet werden?', answer: 'Ja. Auf Autonomiestufe 1 wartet jede E-Mail auf Freigabe, und jede Person mit der passenden Rolle kann sie prüfen.' },
    { question: 'Unser Verkaufszyklus dauert Monate. Kann Nova da mithalten?', answer: 'Ja. „Nicht jetzt“-Antworten werden zurückgestellt und später wieder aufgenommen, und Sequenzen können über Wochen laufen.' },
    { question: 'Können wir nur Unternehmen einer bestimmten Größe ansprechen?', answer: 'Ja. Importieren Sie nach Größe gefilterte Listen und beschreiben Sie die Unternehmensgröße in der Persona, damit die E-Mails passen.' },
  ],
  cta: { title: 'Mehr Erstgespräche, weniger Kaltakquise-Anrufe', description: 'Sehen Sie in einer Demo, wie Nova für einen IT-Dienstleister schreibt.' },
}
