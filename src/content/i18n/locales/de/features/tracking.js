// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'E-Mail-Tracking auf Ihrer eigenen Custom-Domain | 247Meetings',
    description: 'Erfassen Sie Öffnungen, Klicks und Abmeldungen über eine Tracking-Domain, die Ihnen gehört. Öffnungs- und Klick-Tracking können Sie pro Kampagne abschalten.',
  },
  hero: {
    description: 'Sehen Sie Öffnungen, Klicks und Abmeldungen, ohne eine Tracking-Domain mit Fremden zu teilen. Das Tracking läuft über eine Subdomain, die Ihnen gehört, und Sie legen pro Kampagne fest, was erfasst wird.',
  },
  problem: {
    title: 'Geteilte Tracking-Domains teilen ihren Ruf',
    description: 'Viele Tools leiten die Tracking-Links aller Kunden über dieselbe Domain. Missbraucht sie jemand anderes, zahlen Ihre E-Mails dafür.',
    before: {
      title: 'Übliches Tracking',
      points: [
        'Links werden auf eine geteilte Domain umgeschrieben',
        'Tracking immer aktiv, ob gewünscht oder nicht',
        'Öffnungsraten als Ziel behandelt',
        'Abmeldungen werden in einem separaten Tool gezählt',
      ],
    },
    after: {
      title: 'Tracking mit 247Meetings',
      points: [
        'Links und Pixel auf Ihrer eigenen Subdomain',
        'Öffnungs- und Klick-Tracking pro Kampagne abschaltbar',
        'Antworten und Termine als Ziel behandelt',
        'Abmeldungen werden zusammen mit Öffnungen und Klicks gezählt',
      ],
    },
  },
  benefitsTitle: 'Messen Sie, was zählt, nach Ihren Regeln',
  benefits: [
    {
      eyebrow: 'Ihre Domain',
      title: 'Eine Tracking-Subdomain, die Ihnen gehört',
      text: 'Richten Sie einen CNAME wie track.ihrefirma.de auf 247Meetings. Nova prüft den Eintrag zusammen mit Ihrem SPF, DKIM und DMARC.',
      bullets: [
        'Eigener Tracking-CNAME',
        'Mit Ihren DNS-Einträgen geprüft',
        'Keine geteilte Tracking-Domain',
      ],
      link: {
        label: 'Mehr über Zustellbarkeits-Schutzmechanismen',
      },
    },
    {
      eyebrow: 'Signale',
      title: 'Öffnungen, Klicks und Abmeldungen',
      text: 'Ein Öffnungspixel und eine Link-Weiterleitung erfassen das Engagement pro Kampagne. Betrachten Sie sie als Hinweise und beurteilen Sie Kampagnen nach Antworten und Terminen.',
      bullets: [
        'Öffnungspixel',
        'Klick-Weiterleitung',
        'Abmelde-Tracking',
      ],
      link: {
        label: 'Mehr über Analysen',
      },
    },
    {
      eyebrow: 'Datenschutz',
      title: 'Tracking abschalten',
      text: 'Manche Teams möchten Öffnungen gar nicht erfassen. Schalten Sie Öffnungs- und Klick-Tracking für jede Kampagne ein oder aus. Abmeldelinks bleiben in jedem Fall aktiv.',
      bullets: [
        'Schalter pro Kampagne',
        'Weniger Tracking-Elemente bei deaktiviertem Tracking',
        'Abmeldung immer aktiv',
      ],
      link: {
        label: 'Mehr über Compliance und Unterdrückung',
      },
    },
  ],
  steps: {
    title: 'Tracking einrichten',
    items: [
      {
        title: 'CNAME hinzufügen',
        text: 'Legen Sie track.ihrefirma.de in Ihrem DNS an.',
      },
      {
        title: 'Prüfen',
        text: 'Nova prüft den Eintrag.',
      },
      {
        title: 'Auswählen',
        text: 'Öffnungs- und Klick-Tracking pro Kampagne ein- oder ausschalten.',
      },
      {
        title: 'Messen',
        text: 'Ergebnisse finden Sie im Dashboard.',
      },
    ],
  },
  faqs: [
    {
      question: 'Sind Öffnungsraten zuverlässig?',
      answer: 'Nicht vollständig. Manche Postfächer laden Bilder automatisch, andere blockieren sie. Betrachten Sie Öffnungen als groben Hinweis und konzentrieren Sie sich auf Antworten und Termine.',
    },
    {
      question: 'Brauche ich eine eigene Tracking-Domain?',
      answer: 'Sie wird dringend empfohlen, wenn Sie Öffnungen oder Klicks erfassen, damit Ihre E-Mails nie eine Tracking-Domain mit anderen teilen.',
    },
    {
      question: 'Kann ich ohne jedes Tracking senden?',
      answer: 'Ja. Schalten Sie Öffnungs- und Klick-Tracking für eine Kampagne ab. Der Abmeldelink bleibt bestehen.',
    },
    {
      question: 'Beeinflusst Tracking die Zustellbarkeit?',
      answer: 'Umgeschriebene Links und Pixel können das, besonders auf geteilten Domains. Eine eigene Domain oder ausgeschaltetes Tracking verringert dieses Risiko.',
    },
  ],
  cta: {
    title: 'Tracking nach Ihren Regeln',
    description: 'Richten Sie Ihre Tracking-Domain in der Demo gemeinsam mit uns ein.',
  },
}
