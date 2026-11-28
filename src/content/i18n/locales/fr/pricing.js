// DRAFT translation by Claude — needs native-speaker review before launch.
export const pricingIntro = {
  title: 'Des tarifs simples qui évoluent avec les rendez-vous, pas avec les utilisateurs',
  description: 'Chaque forfait inclut le cycle complet : rédaction, relances, traitement des réponses et prise de rendez-vous.',
  annualNote: 'Économisez environ 20 % avec la facturation annuelle',
}

export const plans = [
  {
    pitch: 'Pour les fondateurs qui testent la prospection.',
    cta: { label: 'Commencer gratuitement' },
    features: ['1 boîte d’envoi', 'Rédaction et relances par IA', 'Classement des réponses', 'Prise de rendez-vous automatique dans Google Calendar', 'Garde-fous de délivrabilité'],
  },
  {
    pitch: 'Pour les petites équipes commerciales.',
    cta: { label: 'Commencer gratuitement' },
    features: ['Jusqu’à 5 boîtes d’envoi', 'Tout ce qu’offre Starter', 'Répartition des agendas entre commerciaux', 'Les quatre niveaux d’autonomie', 'Rôles d’équipe et invitations'],
  },
  {
    pitch: 'Pour les équipes de SDR et les agences.',
    cta: { label: 'Commencer gratuitement' },
    features: ['Jusqu’à 15 boîtes d’envoi', 'Tout ce qu’offre Growth', 'Plusieurs espaces de travail', 'Rapports annuels', 'Support prioritaire'],
  },
  {
    pitch: 'Pour les grandes équipes soumises à des revues de sécurité.',
    cta: { label: 'Contacter les ventes' },
    features: ['Volume de boîtes sur mesure', 'Tout ce qu’offre Scale', '2FA obligatoire et rôles personnalisés', 'Accompagnement des revues de sécurité', 'Onboarding dédié'],
  },
]

export const featureMatrix = [
  {
    group: 'Envoi',
    rows: [
      { label: 'Boîtes d’envoi', values: ['1', 'Jusqu’à 5', 'Jusqu’à 15', 'Sur mesure'] },
      { label: 'Rédaction d’e-mails par IA' },
      { label: 'Séquences de relance' },
      { label: 'Plages d’envoi à l’heure locale' },
    ],
  },
  {
    group: 'Réponses et prise de rendez-vous',
    rows: [
      { label: 'Classement des réponses (9 types)' },
      { label: 'Prise de rendez-vous automatique avec lien Meet' },
      { label: 'Répartition des agendas' },
      { label: 'Relance après absence au rendez-vous' },
    ],
  },
  {
    group: 'Contrôle et sécurité',
    rows: [
      { label: 'Niveaux d’autonomie', values: ['Niveaux 1–2', 'Niveaux 1–4', 'Niveaux 1–4', 'Niveaux 1–4'] },
      { label: 'Frein automatique et vérifications DNS' },
      { label: 'Rôles d’équipe et invitations' },
      { label: '2FA obligatoire' },
    ],
  },
]

export const pricingPage = {
  meta: {
    title: 'Tarifs | 247Meetings',
    description: 'Des forfaits qui évoluent avec les boîtes d’envoi, pas avec les utilisateurs. Chacun inclut rédaction, relances, traitement des réponses et prise de rendez-vous.',
  },
  breadcrumb: 'Tarifs',
  plansHeading: 'Forfaits',
  slider: {
    question: 'De combien de boîtes d’envoi avez-vous besoin ?',
    bestFit: 'Le plus adapté :',
    customSuffix: ', avec un volume de boîtes sur mesure',
    ariaOne: '{count} boîte : forfait {plan}',
    ariaMany: '{count} boîtes : forfait {plan}',
  },
  billing: { label: 'Période de facturation', monthly: 'Mensuel', annual: 'Annuel' },
  includedTitle: 'Inclus dans chaque forfait',
  included: ['Rédaction et relances', 'Chaque réponse traitée', 'Rendez-vous pris', 'Garde-fous de délivrabilité'],
  card: {
    recommended: 'Recommandé',
    perMonth: '/ mois',
    custom: 'Sur mesure',
    billedYearly: ', facturé annuellement',
    fitsOne: 'Adapté à votre {count} boîte',
    fitsMany: 'Adapté à vos {count} boîtes',
    perMailbox: '≈ {price} $ par boîte / mois',
  },
  matrix: {
    eyebrow: 'Comparer les forfaits',
    title: 'Tout ce que comprend chaque forfait',
    swipe: 'Faites glisser le tableau sur le côté pour voir tous les forfaits →',
    caption: 'Comparaison des fonctionnalités par forfait',
    feature: 'Fonctionnalité',
    included: 'Inclus',
    notIncluded: 'Non inclus',
  },
  enterprise: {
    title: 'Grandes entreprises et agences',
    text: 'Volume de boîtes sur mesure, 2FA obligatoire, rôles personnalisés et aide pour votre revue de sécurité.',
    cta: 'Contacter les ventes',
  },
  roi: {
    title: 'Calculez votre retour sur investissement',
    text: 'Comparez le coût par rendez-vous à celui d’un recrutement de SDR, avec vos propres chiffres.',
    cta: 'Ouvrir le calculateur de ROI',
  },
  faqTitle: 'Questions sur les tarifs',
}
