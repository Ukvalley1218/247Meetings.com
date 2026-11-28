// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'E-Mail-Aufwärmung und Hochlaufpläne | 247Meetings',
    description: 'Hochlaufkurven erhöhen das tägliche Limit jedes Postfachs mit der Zeit. Mit Zustandsanzeigen und automatischer Pause schützen sie den Absender-Ruf.',
  },
  hero: {
    description: 'Ein neues Postfach, das am ersten Tag Hunderte E-Mails verschickt, wirkt wie Spam. Nova erhöht das Limit jedes Postfachs nach einer Kurve, überwacht seinen Zustand und pausiert es, wenn etwas schiefläuft.',
  },
  problem: {
    title: 'Der Absender-Ruf wird nur langsam aufgebaut',
    description: 'Posteingangsanbieter vertrauen Postfächern, deren Volumen allmählich wächst und die dabei Interaktionen erhalten.',
    before: {
      title: 'Ohne Hochlauf',
      points: [
        'Volles Volumen ab dem ersten Tag',
        'Ein Limit für alle Postfächer, alte wie neue',
        'Probleme werden erst nach dem Schaden entdeckt',
        'Der Zustand der Postfächer wird in einer Tabelle erfasst',
      ],
    },
    after: {
      title: 'Mit Hochlaufplänen',
      points: [
        'Tägliche Limits, die einer Kurve folgen',
        'Ein Limit pro Postfach',
        'Postfächer werden bei Auffälligkeiten automatisch pausiert',
        'Zustände auf einen Blick sichtbar',
      ],
    },
  },
  benefitsTitle: 'Volumen steigern, ohne das Risiko zu steigern',
  benefits: [
    {
      eyebrow: 'Kurven',
      title: 'Hochlauf-Vorlagen',
      text: 'Wählen Sie für jedes Postfach eine Hochlaufkurve. Das tägliche Limit steigt Woche für Woche Schritt für Schritt, und Kampagnen überschreiten es nie.',
      bullets: [
        'Hochlauf-Vorlagen',
        'Tägliches Limit pro Postfach',
        'Kampagnen halten das Limit ein',
      ],
    },
    {
      eyebrow: 'Zustand',
      title: 'Den Zustand jedes Postfachs kennen',
      text: 'Jedes Postfach zeigt, ob es hochläuft, gesund ist oder pausiert wurde. DNS- und Blacklist-Prüfungen laufen für die dahinterliegende Sending-Domain.',
      bullets: [
        'Zustände: Hochlauf, gesund und pausiert',
        'DNS-Prüfungen',
        'Blacklist-Prüfungen',
      ],
      link: {
        label: 'Mehr über die Zustellbarkeits-Schutzmechanismen',
      },
    },
    {
      eyebrow: 'Automatische Pause',
      title: 'Pausiert, bevor es schlimmer wird',
      text: 'Steigt die Bounce- oder Beschwerderate eines Postfachs stark an, wird es automatisch pausiert und ein Vorfall eröffnet. Ihre anderen Postfächer versenden weiter.',
      bullets: [
        'Automatische Pause pro Postfach',
        'Vorfall mit Zeitleiste',
        'Andere Postfächer bleiben unberührt',
      ],
      link: {
        label: 'Mehr über Vorfälle und Auto-Brake',
      },
    },
  ],
  steps: {
    title: 'Ein neues Postfach, Woche für Woche',
    items: [
      {
        title: 'Verbinden',
        text: 'Kurve wählen',
      },
      {
        title: 'Hochlaufen',
        text: 'Volle Geschwindigkeit',
      },
      {
        title: 'Fügen Sie das Postfach aus Ihrem Google Workspace hinzu.',
        text: 'Wählen Sie eine Hochlauf-Vorlage.',
      },
      {
        title: 'Das tägliche Limit steigt Schritt für Schritt.',
        text: 'Das Postfach erreicht sein Zielvolumen.',
      },
    ],
  },
  faqs: [
    {
      question: 'Ist das ein Warm-up-Netzwerk, das E-Mails zwischen Nutzern tauscht?',
      answer: 'Nein. Nova erhöht schrittweise Ihr echtes Versandvolumen. Es werden keine gefälschten E-Mails mit anderen Postfächern ausgetauscht.',
    },
    {
      question: 'Wie lange dauert ein Hochlauf?',
      answer: 'Das hängt von der gewählten Kurve ab. Meist vergehen einige Wochen, bis ein neues Postfach mit vollem Volumen sendet.',
    },
    {
      question: 'Kann ein Postfach während des Hochlaufs senden?',
      answer: 'Ja, bis zu seinem täglichen Limit. Kampagnen können es ab dem ersten Tag mit dem niedrigeren Volumen nutzen.',
    },
    {
      question: 'Was sollte ich vor dem Verbinden einer neuen Domain tun?',
      answer: 'Richten Sie die SPF-, DKIM- und DMARC-Einträge ein. Unser kostenloser Zustellbarkeits-Checker zeigt, was fehlt.',
    },
  ],
  cta: {
    title: 'Richtig hochfahren von Anfang an',
    description: 'Sehen Sie im Demo einen Hochlaufplan für Ihre Postfächer.',
  },
}
