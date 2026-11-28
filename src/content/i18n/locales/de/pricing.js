// DRAFT translation by Claude — needs native-speaker review before launch.
export const pricingIntro = {
  title: 'Einfache Preise, die mit Terminen wachsen, nicht mit Nutzern',
  description: 'Jeder Plan enthält den kompletten Ablauf: Entwürfe, Follow-ups, Antwortbearbeitung und Terminbuchung.',
  annualNote: 'Sparen Sie rund 20 % bei jährlicher Abrechnung',
}

export const plans = [
  {
    pitch: 'Für Gründer, die Kaltakquise testen.',
    cta: { label: 'Kostenlos starten' },
    features: ['1 Versandpostfach', 'KI-Entwürfe und Follow-ups', 'Antwortklassifizierung', 'Automatische Terminbuchung in Google Calendar', 'Zustellbarkeits-Schutz'],
  },
  {
    pitch: 'Für kleine Vertriebsteams.',
    cta: { label: 'Kostenlos starten' },
    features: ['Bis zu 5 Versandpostfächer', 'Alles aus Starter', 'Kalender-Routing zwischen Vertriebsmitarbeitern', 'Alle vier Autonomiestufen', 'Teamrollen und Einladungen'],
  },
  {
    pitch: 'Für SDR-Teams und Agenturen.',
    cta: { label: 'Kostenlos starten' },
    features: ['Bis zu 15 Versandpostfächer', 'Alles aus Growth', 'Mehrere Workspaces', 'Jahresberichte', 'Priorisierter Support'],
  },
  {
    pitch: 'Für große Teams mit Sicherheitsprüfungen.',
    cta: { label: 'Vertrieb kontaktieren' },
    features: ['Individuelles Postfachvolumen', 'Alles aus Scale', 'Verpflichtende 2FA und eigene Rollen', 'Unterstützung bei Sicherheitsprüfungen', 'Persönliches Onboarding'],
  },
]

export const featureMatrix = [
  {
    group: 'Versand',
    rows: [
      { label: 'Versandpostfächer', values: ['1', 'Bis zu 5', 'Bis zu 15', 'Individuell'] },
      { label: 'KI-E-Mail-Entwürfe' },
      { label: 'Follow-up-Sequenzen' },
      { label: 'Versandfenster nach Ortszeit' },
    ],
  },
  {
    group: 'Antworten und Terminbuchung',
    rows: [
      { label: 'Antwortklassifizierung (9 Typen)' },
      { label: 'Automatische Buchung mit Meet-Link' },
      { label: 'Kalender-Routing' },
      { label: 'Follow-up bei Nichterscheinen' },
    ],
  },
  {
    group: 'Kontrolle und Sicherheit',
    rows: [
      { label: 'Autonomiestufen', values: ['Stufen 1–2', 'Stufen 1–4', 'Stufen 1–4', 'Stufen 1–4'] },
      { label: 'Auto-Bremse und DNS-Prüfungen' },
      { label: 'Teamrollen und Einladungen' },
      { label: 'Verpflichtende 2FA' },
    ],
  },
]

export const pricingPage = {
  meta: {
    title: 'Preise | 247Meetings',
    description: 'Pläne, die mit Versandpostfächern wachsen, nicht mit Nutzern. Jeder Plan enthält Entwürfe, Follow-ups, Antwortbearbeitung und Terminbuchung.',
  },
  breadcrumb: 'Preise',
  plansHeading: 'Pläne',
  slider: {
    question: 'Wie viele Versandpostfächer brauchen Sie?',
    bestFit: 'Passt am besten:',
    customSuffix: ', mit individuellem Postfachvolumen',
    ariaOne: '{count} Postfach: Plan {plan}',
    ariaMany: '{count} Postfächer: Plan {plan}',
  },
  billing: { label: 'Abrechnungszeitraum', monthly: 'Monatlich', annual: 'Jährlich' },
  includedTitle: 'In jedem Plan enthalten',
  included: ['Entwürfe und Follow-ups', 'Jede Antwort bearbeitet', 'Gebuchte Termine', 'Zustellbarkeits-Schutz'],
  card: {
    recommended: 'Empfohlen',
    perMonth: '/ Monat',
    custom: 'Individuell',
    billedYearly: ', jährlich abgerechnet',
    fitsOne: 'Passt zu Ihrem {count} Postfach',
    fitsMany: 'Passt zu Ihren {count} Postfächern',
    perMailbox: '≈ ${price} pro Postfach / Monat',
  },
  matrix: {
    eyebrow: 'Pläne vergleichen',
    title: 'Alles, was jeder Plan enthält',
    swipe: 'Wischen Sie die Tabelle seitlich, um alle Pläne zu sehen →',
    caption: 'Funktionsvergleich der Pläne',
    feature: 'Funktion',
    included: 'Enthalten',
    notIncluded: 'Nicht enthalten',
  },
  enterprise: {
    title: 'Unternehmen und Agenturen',
    text: 'Individuelles Postfachvolumen, verpflichtende 2FA, eigene Rollen und Hilfe bei Ihrer Sicherheitsprüfung.',
    cta: 'Vertrieb kontaktieren',
  },
  roi: {
    title: 'Berechnen Sie Ihren Return',
    text: 'Vergleichen Sie die Kosten pro Termin mit einer SDR-Einstellung, mit Ihren eigenen Zahlen.',
    cta: 'ROI-Rechner öffnen',
  },
  faqTitle: 'Fragen zu den Preisen',
}
