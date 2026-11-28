// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold E-Mails für FinTech-Unternehmen | 247Meetings',
    description:
      'Outbound für FinTechs: sorgfältige, belastbare E-Mails an Finanzverantwortliche, Prüfung vor dem Versand und Termine, die direkt in den Kalendern Ihres Vertriebsteams landen.',
  },
  hero: {
    eyebrow: 'Für FinTech',
    title: 'Outbound für FinTechs, mit Aussagen, zu denen Sie stehen können',
    description:
      'Finanzkäufer sind skeptisch, und regulierte Aussagen verlangen Sorgfalt. Nova schreibt schlichte E-Mails an Finanzverantwortliche, und Freigabestufen lassen Ihr Team jedes Wort prüfen, bevor es versendet wird.',
    pains: ['Jede Aussage braucht eine Compliance-Prüfung', 'CFOs ignorieren Hype', 'Lange Kaufzyklen mit mehreren Beteiligten'],
  },
  personas: {
    title: 'Zwei Käufer, die ein FinTech-Unternehmen ansprechen könnte',
    description: 'Beispiel-Personas für ein Unternehmen, das Software für Finanzoperationen verkauft.',
    items: [
      {
        title: 'Leiter Finanzen',
        company: 'FinTech oder Scale-up, 50–500 Mitarbeitende',
        pain: 'Ein langsamer Monatsabschluss und Freigaben, die per E-Mail nachverfolgt werden.',
        tone: 'Direkt und zahlenorientiert. Kein Hype, keine Übertreibung.',
        angle: 'Tage, die am Monatsende gespart werden, konkret erklärt.',
      },
      {
        title: 'Finanzcontroller',
        company: 'Mittelständisches Unternehmen, das sich auf ein Audit vorbereitet',
        pain: 'Die Audit-Vorbereitung hängt an Tabellen und Gedächtnis.',
        tone: 'Präzise und sorgfältig. Genauigkeit zählt mehr als Begeisterung.',
        angle: 'Ein sauberer Audit-Trail für jede Freigabe.',
      },
    ],
  },
  thread: {
    title: 'Ein Beispiel-Verlauf für FinTech',
    description: 'Von Nova für die Persona Leiter Finanzen geschrieben und auf Autonomiestufe 1 freigegeben. Namen sind fiktiv.',
    subject: 'Monatsabschluss bei einem FinTech mit 200 Beschäftigten',
    email: {
      from: 'Sam von Closeflow',
      to: 'Dana R., Leiterin Finanzen',
      body: [
        'Hallo Dana,',
        'Die meisten Finanzteams Ihrer Größe jagen Freigaben in der letzten Woche des Monats noch per E-Mail hinterher. Closeflow bündelt jede Freigabe in einer Warteschlange mit vollständigem Audit-Trail.',
        'Lohnt sich ein 20-minütiger Blick nächste Woche?',
        'Sam',
      ],
    },
    reply: { from: 'Dana R.', body: 'Klingt relevant. Können wir nächste Woche sprechen? Unser Controller sollte auch dabei sein.' },
    nova: {
      from: 'Sam von Closeflow',
      body: ['Gerne, Dana. Diese Termine passen Sam nächste Woche (Ihre Zeitzone), und Sie können Ihren Controller in die Einladung aufnehmen:'],
      slots: ['Di 10:00', 'Mi 14:30', 'Do 11:00'],
      close: 'Wählen Sie einen aus, dann sende ich Ihnen eine Google-Meet-Einladung.',
    },
    outcome: 'Als Interessiert eingestuft · Di 10:00 mit Sam gebucht · Google-Meet-Link gesendet',
    notes: [
      { title: 'Keine Versprechen', text: 'Die E-Mail beschreibt, was das Produkt tut, ohne garantierte Einsparungen oder Renditen.' },
      { title: 'Zuerst geprüft', text: 'Auf Stufe 1 hat das Team die E-Mail vor dem Versand freigegeben.' },
      { title: 'Kümmert sich um die Kaufgruppe', text: 'Nova machte es leicht, den Controller in die Einladung aufzunehmen.' },
      { title: 'Klare Sprache', text: 'Finanzverantwortliche vertrauen auf Konkretes, nicht auf Adjektive.' },
    ],
  },
  plays: {
    title: 'Drei Vorgehensweisen, die im FinTech funktionieren',
    items: [
      { title: 'Zu Beginn alles prüfen', text: 'Starten Sie neue Kampagnen auf Stufe 1, damit die Compliance jede E-Mail freigeben kann.' },
      { title: 'Themen zum Meiden, schriftlich festgehalten', text: 'Tragen Sie verbotene Aussagen und Formulierungen in die Persona ein, damit Nova sie nie verwendet.' },
      { title: 'Mehrere Ansprechpartner', text: 'Erreichen Sie Finanzleitung und Controller mit getrennten Personas und Kampagnen.' },
    ],
  },
  compliance: {
    title: 'Compliance-Hinweise für Outreach im FinTech',
    points: [
      'Vermeiden Sie Versprechen zu Renditen, Einsparungen oder regulatorischen Ergebnissen; beschreiben Sie, was das Produkt tut.',
      'Manche Länder haben Regeln zur Finanzwerbung, die für Marketingnachrichten gelten. Klären Sie das mit Ihrer Compliance-Abteilung.',
      'Erwecken Sie nicht den Eindruck einer Zulassung oder Empfehlung durch eine Aufsichtsbehörde.',
      'Nutzen Sie Autonomiestufe 1, damit jede E-Mail vor dem Versand geprüft werden kann.',
    ],
    note: 'Allgemeine Informationen, keine Rechts- oder Aufsichtsberatung.',
  },
  faqs: [
    { question: 'Kann unser Compliance-Team jede E-Mail freigeben?', answer: 'Ja. Auf Autonomiestufe 1 wartet jede E-Mail in der Freigabe-Warteschlange, und Ablehnungsgründe prägen spätere Entwürfe.' },
    { question: 'Können wir Nova bestimmte Wörter verbieten?', answer: 'Ja. Listen Sie in jeder Persona Themen und Formulierungen auf, die vermieden werden sollen, und Nova hält sich daran.' },
    { question: 'Bleiben unsere Daten getrennt?', answer: 'Ja. Ihr Arbeitsbereich, Ihre Postfächer und Ihre Leads gehören nur Ihrer Organisation. Details finden Sie auf unserer Sicherheitsseite.' },
  ],
  cta: { title: 'Outbound, das Ihr Compliance-Team freigeben kann', description: 'Sehen Sie in einer Demo den Freigabeprozess für regulierten Outreach.' },
}
