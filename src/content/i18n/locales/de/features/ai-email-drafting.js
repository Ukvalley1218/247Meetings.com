// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'KI-Texter für Kaltakquise-E-Mails | 247Meetings',
    description: 'Nova schreibt jede Kaltakquise-E-Mail auf Basis Ihres Unternehmens, Produkts, der Persona, des Kontakts und des bisherigen Threads und prüft sie vor dem Versand auf Spam-Auslöser.',
  },
  hero: {
    description: 'Jede E-Mail von Nova beginnt mit dem, was Sie hinterlegt haben: Ihr Unternehmen, Ihr Produkt, die Persona, der Kontakt, der Sequenzschritt und der bisherige Thread. Danach wird sie auf Spam-Auslöser geprüft, bevor irgendetwas versendet wird.',
  },
  problem: {
    title: 'Generische KI-E-Mails bringen generische Ergebnisse',
    description: 'Eine Vorlage mit Vornamen-Variable ist nicht persönlich, und eine KI, die nichts über Ihr Geschäft weiß, auch nicht.',
    before: {
      title: 'Typische KI-Schreibtools',
      points: [
        'Ein Prompt, dieselbe E-Mail für alle',
        'Keine Ahnung, was im Thread schon gesagt wurde',
        'Reißerische Wörter und Gedankenstriche, die nach Bot klingen',
        'Ihre Korrekturen sind beim nächsten Mal vergessen',
      ],
    },
    after: {
      title: 'Entwürfe mit Nova',
      points: [
        'Geschrieben aus Ihrem Profil, Produkt und Ihrer Persona',
        'Kennt den Sequenzschritt und frühere E-Mails',
        'Spam-geprüft, klare Sprache, keine Gedanken- oder Halbgeviertstriche',
        'Ihre Korrekturen und Ablehnungsgründe verbessern spätere Entwürfe',
      ],
    },
  },
  benefitsTitle: 'E-Mails, die wie Ihr bester Vertriebler klingen',
  benefits: [
    {
      eyebrow: 'Kontext',
      title: 'Sechs Grundlagen hinter jeder E-Mail',
      text: 'Nova kombiniert Ihr Unternehmensprofil, das Produkt, das Sie verkaufen, die Persona, Details zum Kontakt, den Schritt in der Sequenz und den bisherigen Thread. Ein Follow-up wiederholt nie die erste E-Mail.',
      bullets: [
        'Unternehmensprofil und Produkt',
        'Probleme und Tonalität der Persona',
        'Kontaktdetails, Schritt und Thread-Verlauf',
      ],
      link: {
        label: 'Mehr zu ICP und Personas',
      },
    },
    {
      eyebrow: 'Qualität',
      title: 'Geprüft, bevor sie rausgehen kann',
      text: 'Jeder Entwurf durchläuft einen Spam-Check, der Auslöserwörter und -muster markiert. Antworten behalten den exakten Originalbetreff, damit sie im Postfach des Kontakts als „Re:“ im Thread landen.',
      bullets: [
        'Spam-Auslöser-Prüfung bei jedem Entwurf',
        'Keine Gedanken- oder Halbgeviertstriche',
        'Exaktes „Re:“-Threading im Betreff',
      ],
      link: {
        label: 'Mehr zum Zustellbarkeits-Schutz',
      },
    },
    {
      eyebrow: 'Lernen',
      title: 'Wird besser, je mehr Sie prüfen',
      text: 'Wenn Sie einen Entwurf bearbeiten oder mit Begründung ablehnen, fließt dieses Feedback in spätere Entwürfe ein. Teams prüfen in der ersten Woche meist genau und danach deutlich weniger.',
      bullets: [
        'Vor der Freigabe bearbeiten',
        'Mit Begründung ablehnen',
        'Feedback prägt künftige Entwürfe',
      ],
      link: {
        label: 'Mehr zu Freigaben',
      },
    },
  ],
  steps: {
    title: 'So entsteht ein Entwurf',
    items: [
      {
        title: 'Kontext sammeln',
        text: 'Profil, Produkt, Persona, Kontakt, Schritt und Thread.',
      },
      {
        title: 'Entwurf schreiben',
        text: 'Eine kurze, klare E-Mail im Ton der Persona.',
      },
      {
        title: 'Prüfen',
        text: 'Spam-Check, Formatregeln und Threading.',
      },
      {
        title: 'Freigeben oder senden',
        text: 'Je nach Autonomiestufe zur Prüfung eingereiht oder versendet.',
      },
    ],
  },
  faqs: [
    {
      question: 'Kann ich den Ton der E-Mails steuern?',
      answer: 'Ja. Der Ton wird pro Persona festgelegt, zusammen mit den Problemen, auf die es ankommt, und Themen, die zu meiden sind. Ändern Sie die Persona, folgen die nächsten Entwürfe.',
    },
    {
      question: 'Bekommt jeder Kontakt eine andere E-Mail?',
      answer: 'Ja. Jeder Entwurf nutzt die Details des Kontakts und seine Position in der Sequenz, sodass keine zwei E-Mails gleich sind.',
    },
    {
      question: 'Kann ich einen Entwurf vor dem Versand sehen?',
      answer: 'Auf den Autonomiestufen 1 und 2 warten Entwürfe in der Freigabe-Warteschlange. Sie können jeden bearbeiten, freigeben oder ablehnen.',
    },
    {
      question: 'Muss ich Prompts schreiben?',
      answer: 'Nein. Nova nutzt ein führendes großes Sprachmodell, gesteuert durch Ihr Unternehmensprofil, Ihre Produkte, Personas und die obigen Prüfungen. Sie füllen einfache Felder aus, Nova übernimmt das Prompting.',
    },
  ],
  cta: {
    title: 'Sehen Sie, wie Nova für Ihren Markt schreibt',
    description: 'Bringen Sie eine Persona zur Demo mit und sehen Sie live, wie Nova dafür schreibt.',
  },
}
