// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'E-Mail-Freigabewarteschlange für KI-Outreach | 247Meetings',
    description: 'Prüfen Sie KI-geschriebene E-Mails, bevor sie versendet werden. Mit einem Klick freigeben, bearbeiten oder ablehnen, gesammelt freigeben und Nova mit jeder Ablehnung schulen.',
  },
  hero: {
    description: 'Während Sie Vertrauen in Nova aufbauen, warten Entwürfe in einer einzigen Warteschlange. Geben Sie jeden mit einem Klick frei, bearbeiten oder lehnen Sie ihn ab, oder geben Sie eine ganze Persona auf einmal frei. Jeder Ablehnungsgrund verbessert den nächsten Entwurf.',
  },
  problem: {
    title: 'Dem Versand per KI Ihre Domain anzuvertrauen braucht Belege',
    description: 'Outbound am ersten Tag an eine KI zu übergeben ist ein großer Schritt. Entwürfe einzeln in einem gemeinsamen Dokument zu prüfen ist kein Prozess.',
    before: {
      title: 'Entwürfe heute prüfen',
      points: [
        'Entwürfe in Dokumenten, Tabellen und Chat-Verläufen',
        'Feedback, das einmal gegeben und dann verloren geht',
        'Keine Aufzeichnung, wer was freigegeben hat',
        'Alles oder nichts: vollständig manuell oder vollständig automatisch',
      ],
    },
    after: {
      title: 'Mit der Freigabewarteschlange',
      points: [
        'Jeder ausstehende Entwurf an einem Ort',
        'Ablehnungsgründe fließen in spätere Entwürfe ein',
        'Jede Freigabe protokolliert',
        'Weniger prüfen, je höher Ihre Autonomiestufe steigt',
      ],
    },
  },
  benefitsTitle: 'Schnell prüfen, dann weniger prüfen',
  benefits: [
    {
      eyebrow: 'Bearbeiten',
      title: 'Einen Entwurf korrigieren und dann freigeben',
      text: 'Ändern Sie vor der Freigabe ein Wort oder einen ganzen Absatz. Die bearbeitete Version wird versendet, im selben Verlauf.',
      bullets: [
        'Bearbeitung direkt im Entwurf',
        'Die bearbeitete Version freigeben',
        'Verlauf und Betreff bleiben erhalten',
      ],
      link: {
        label: 'Mehr über KI-E-Mail-Entwürfe',
      },
    },
    {
      eyebrow: 'Schulen',
      title: 'Ablehnungen sind Feedback',
      text: 'Lehnen Sie einen Entwurf mit Grund ab, etwa „zu aufdringlich“ oder „falsches Produkt“. Nova nutzt diese Gründe beim Schreiben der nächsten Entwürfe.',
      bullets: [
        'Mit Grund ablehnen',
        'Gründe prägen spätere Entwürfe',
        'Im Lauf der Zeit weniger Ablehnungen',
      ],
    },
    {
      eyebrow: 'Skalieren',
      title: 'Gesammelt freigeben oder gar nicht',
      text: 'Geben Sie eine ganze Persona gesammelt frei, wenn die Entwürfe passen. Erhöhen Sie dann die Autonomiestufe, damit weniger Entwürfe Ihre Prüfung brauchen.',
      bullets: [
        'Gesammelte Freigabe pro Persona',
        'Stufe 1 prüft alles',
        'Stufe 2 prüft nur die ersten E-Mails',
      ],
      link: {
        label: 'Mehr über Autonomiestufen',
      },
    },
  ],
  steps: {
    title: 'So funktionieren Freigaben',
    items: [
      {
        title: 'Nova entwirft',
        text: 'Entwürfe, die eine Prüfung brauchen, kommen in die Warteschlange.',
      },
      {
        title: 'Sie prüfen',
        text: 'Freigeben, bearbeiten oder mit Grund ablehnen.',
      },
      {
        title: 'Nova versendet',
        text: 'Freigegebene E-Mails werden innerhalb der Geschäftszeiten des Leads versendet.',
      },
      {
        title: 'Nova lernt',
        text: 'Bearbeitungen und Gründe verbessern künftige Entwürfe.',
      },
    ],
  },
  faqs: [
    {
      question: 'Welche E-Mails durchlaufen die Freigabewarteschlange?',
      answer: 'Das hängt von Ihrer Autonomiestufe ab. Stufe 1 stellt jede E-Mail in die Warteschlange, Stufe 2 nur die ersten E-Mails, Stufe 3 nur Entwürfe außerhalb genehmigter Vorlagen und Stufe 4 keine.',
    },
    {
      question: 'Was passiert mit einem abgelehnten Entwurf?',
      answer: 'Er wird nicht versendet. Nova schreibt einen neuen mit Ihrem Ablehnungsgrund.',
    },
    {
      question: 'Können mehrere Personen Entwürfe freigeben?',
      answer: 'Ja. Jede Person, deren Rolle das Freigeben erlaubt, kann mit der Warteschlange arbeiten.',
    },
    {
      question: 'Werde ich an ausstehende Entwürfe erinnert?',
      answer: 'Freigabe-Erinnerungen und SLA-Warnungen sind in Planung. Derzeit werden ausstehende Entwürfe in der Warteschlange angezeigt.',
    },
  ],
  cta: {
    title: 'Behalten Sie die Kontrolle, während Nova lernt',
    description: 'Sehen Sie die Freigabewarteschlange in einer 30-minütigen Demo in Aktion.',
  },
}
