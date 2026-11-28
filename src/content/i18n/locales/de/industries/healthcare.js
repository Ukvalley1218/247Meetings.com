// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold E-Mails für Gesundheitsanbieter, ohne Patientendaten | 247Meetings',
    description:
      'B2B-Outbound für Unternehmen, die an Gesundheitseinrichtungen verkaufen: keine Patientendaten im Outreach, jede E-Mail prüfbar und Termine automatisch gebucht.',
  },
  hero: {
    eyebrow: 'Für das Gesundheitswesen',
    title: 'Outbound an Gesundheitseinrichtungen, mit Sorgfalt',
    description:
      'Der Verkauf an Praxen, Kliniken und Pflegeanbieter bedeutet vielbeschäftigte Käufer und strenge Regeln. Nova schreibt respektvolle B2B-E-Mails an operative Verantwortliche, verwendet niemals Patienteninformationen und lässt Sie jede Nachricht prüfen.',
    pains: ['Käufer, die unter klinischen Prioritäten begraben sind', 'Strenge Regeln für Daten und Aussagen', 'Vorzimmer und lange Freigaben'],
  },
  personas: {
    title: 'Zwei Käufer, die ein Anbieter im Gesundheitswesen ansprechen könnte',
    description: 'Beispiel-Personas für ein Unternehmen, das Terminsoftware für Praxen verkauft. Nur Geschäftsrollen, niemals Patienten.',
    items: [
      {
        title: 'Praxismanager',
        company: 'Ambulante Praxisgruppe mit mehreren Standorten',
        pain: 'Verpasste Termine und Mitarbeiterzeit, die am Telefon für die Terminvergabe verloren geht.',
        tone: 'Respektvoll und knapp. Sie werden den ganzen Tag unterbrochen.',
        angle: 'Weniger Ausfälle und weniger Telefonzeit, in operativen Begriffen.',
      },
      {
        title: 'Leiter Betrieb',
        company: 'Regionaler Pflegeanbieter, 5–20 Standorte',
        pain: 'Uneinheitliche Abläufe zwischen den Standorten und wenig Transparenz.',
        tone: 'Besonnen und sachlich. Klinische Aussagen vermeiden.',
        angle: 'Ein einheitlicher Ablauf an jedem Standort.',
      },
    ],
  },
  thread: {
    title: 'Ein Beispiel-Verlauf für das Gesundheitswesen',
    description: 'Von Nova für die Persona Praxismanager geschrieben. Es werden keine Patienteninformationen verwendet. Namen sind fiktiv.',
    subject: 'Weniger verpasste Termine in allen Ihren Praxen',
    email: {
      from: 'Nina von Tendrix',
      to: 'James O., Praxismanager',
      body: [
        'Hallo James,',
        'Praxisgruppen mit mehreren Standorten verlieren oft jede Woche Stunden durch telefonische Umbuchungen. Tendrix lässt Patienten Termine selbst bestätigen oder verschieben und gibt Ihrem Team eine Gesamtansicht über alle Standorte.',
        'Wäre eine 20-minütige Vorstellung hilfreich?',
        'Nina',
      ],
    },
    reply: { from: 'James O.', body: 'Ja, Umbuchungen sind ein ständiges Ärgernis. Frühe Morgenstunden passen mir am besten.' },
    nova: {
      from: 'Nina von Tendrix',
      body: ['Danke, James. Hier sind einige frühe Termine (Ihre Zeitzone):'],
      slots: ['Di 08:00', 'Mi 08:30', 'Fr 08:00'],
      close: 'Wählen Sie einen aus, dann sende ich Ihnen eine Google-Meet-Einladung.',
    },
    outcome: 'Als Interessiert eingestuft · Mi 08:30 mit Nina gebucht · Google-Meet-Link gesendet',
    notes: [
      { title: 'Keine Patientendaten', text: 'Die E-Mail spricht über Abläufe, nie über einzelne Personen oder Gesundheitsinformationen.' },
      { title: 'Keine klinischen Aussagen', text: 'Sie beschreibt die Terminplanung, nicht Gesundheitsergebnisse.' },
      { title: 'Berücksichtigt Vorlieben', text: 'James wollte frühe Morgenstunden, also bot Nova frühe Termine an.' },
      { title: 'Prüfbar', text: 'Gesundheitsteams arbeiten meist auf Stufe 1, damit jede E-Mail freigegeben wird.' },
    ],
  },
  plays: {
    title: 'Drei Vorgehensweisen, die im Gesundheitswesen funktionieren',
    items: [
      { title: 'Operative Rollen ansprechen', text: 'Schreiben Sie an Praxis- und Betriebsleitungen, nicht an Behandelnde mitten in der Schicht.' },
      { title: 'Vor dem Versand prüfen', text: 'Nutzen Sie die Freigaben auf Stufe 1, damit Ihr Team jede Nachricht kontrolliert.' },
      { title: 'Timing respektieren', text: 'Stellen Sie Antworten wie „nach unserer Prüfung“ zurück und melden Sie sich, wenn es ruhiger ist.' },
    ],
  },
  compliance: {
    title: 'Compliance-Hinweise für Outreach im Gesundheitswesen',
    points: [
      'Nehmen Sie niemals geschützte Gesundheitsinformationen (PHI) oder Patientendetails in Outreach oder Lead-Listen auf.',
      'Schreiben Sie geschäftliche Kontakte nur in ihrer beruflichen Rolle an; schreiben Sie keine Patienten an.',
      'Vermeiden Sie klinische oder ergebnisbezogene Aussagen, sofern Ihr Regulatory-Team sie nicht freigegeben hat.',
      'Regeln wie HIPAA in den USA gelten für Patientendaten; halten Sie diese vollständig aus Ihren Vertriebswerkzeugen heraus.',
    ],
    note: 'Allgemeine Informationen, keine Rechts- oder Aufsichtsberatung.',
  },
  faqs: [
    { question: 'Können Patienteninformationen in E-Mails landen?', answer: 'Nur wenn sie in Ihrer Lead-Liste oder Persona stehen, also halten Sie sie heraus. Importieren Sie nur geschäftliche Kontakte und prüfen Sie jede E-Mail auf Stufe 1.' },
    { question: 'Können wir jede E-Mail prüfen, bevor sie versendet wird?', answer: 'Ja. Autonomiestufe 1 hält jede E-Mail zur Freigabe zurück.' },
    { question: 'Kann Nova medizinische Aussagen vermeiden?', answer: 'Ja. Fügen Sie „keine klinischen oder ergebnisbezogenen Aussagen“ zu den zu vermeidenden Themen der Persona hinzu.' },
  ],
  cta: { title: 'Sorgfältiger Outbound für den Gesundheitsmarkt', description: 'Sehen Sie in einer 30-minütigen Demo den Prüfprozess und die Schutzmaßnahmen.' },
}
