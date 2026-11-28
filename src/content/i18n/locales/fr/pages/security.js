// DRAFT translation by Claude — needs native-speaker review before launch.
export const securityPage = {
  meta: {
    title: 'Sécurité de l’envoi depuis votre domaine | 247Meetings',
    description:
      'Comment 247Meetings protège vos données et votre domaine : périmètres Google Workspace restreints, rôles, authentification à deux facteurs, journal d’audit et freins de sécurité.',
  },
  hero: {
    eyebrow: 'Sécurité',
    title: 'Une sécurité pensée pour l’envoi depuis votre domaine',
    description:
      'Une IA qui envoie depuis votre domaine doit mériter votre confiance. 247Meetings ne demande que quatre autorisations Google, enregistre chaque action dans un journal d’audit, protège les connexions par authentification à deux facteurs et s’arrête automatiquement dès que quelque chose semble anormal.',
  },
  controls: {
    eyebrow: 'En un coup d’œil',
    title: 'Les contrôles en place aujourd’hui',
    items: [
      { title: 'Quatre autorisations Google ciblées', text: 'Envoyer des e-mails, lire les réponses, gérer les événements de calendrier et lire l’annuaire des utilisateurs. Rien de plus.' },
      { title: 'Rôles et permissions', text: 'Une matrice de permissions détermine qui lance les campagnes, valide les brouillons ou modifie les réglages de sécurité.' },
      { title: 'Authentification à deux facteurs', text: 'Codes d’application d’authentification (TOTP) et codes de secours pour chaque connexion.' },
      { title: 'Jetons limités à l’organisation', text: 'L’accès à l’API utilise des jetons limités à votre organisation : les données ne traversent jamais les espaces de travail.' },
      { title: 'Journal d’audit', text: 'Chaque e-mail, classement, transfert et réservation est enregistré dans le fil d’activité de l’agent.' },
      { title: 'Désabonnements respectés', text: 'Les désinscriptions, les désabonnements et les rebonds sont exclus de toutes les campagnes.' },
    ],
  },
  scopes: {
    eyebrow: 'Accès à Google',
    title: 'Exactement à quoi nous accédons, et pourquoi',
    description: 'Accordé par l’administrateur de votre Workspace via une délégation à l’échelle du domaine, et révocable à tout moment.',
    items: [
      { name: 'Envoyer des e-mails', why: 'Pour envoyer les premiers e-mails, les relances et les réponses depuis les boîtes que vous choisissez.' },
      { name: 'Lire et organiser les e-mails', why: 'Pour lire les réponses dans les fils ouverts par Nova et tenir leur statut à jour. Cela n’autorise pas la suppression définitive.' },
      { name: 'Voir et modifier les calendriers', why: 'Pour trouver les créneaux libres de vos commerciaux et créer les événements de rendez-vous avec les liens Google Meet.' },
      { name: 'Voir les utilisateurs de votre domaine (lecture seule)', why: 'Pour lister votre équipe et choisir les boîtes d’envoi et les calendriers qui accueillent les rendez-vous. Cela ne permet pas de modifier les utilisateurs.' },
    ],
  },
  domain: {
    eyebrow: 'Sécurité du domaine',
    title: 'Protéger votre réputation d’envoi',
    text: 'La sécurité concerne aussi votre domaine. Les boîtes montent en charge progressivement, les enregistrements DNS sont vérifiés, et un frein automatique arrête tous les envois si les taux de rebond ou de plaintes dépassent vos limites.',
    bullets: ['Calendriers de montée en charge par boîte', 'Contrôles SPF, DKIM, DMARC et listes noires', 'Frein automatique et incidents à l’échelle de l’organisation'],
    link: { label: 'Les garde-fous de délivrabilité', href: '/features/deliverability-guardrails' },
  },
  ai: {
    eyebrow: 'IA responsable',
    title: 'Des garde-fous sur l’IA elle-même',
    points: [
      'Les niveaux d’autonomie déterminent ce que Nova fait sans l’approbation d’une personne.',
      'Les menaces juridiques, les demandes d’appel et les tarifs hors de votre argumentaire sont confiés à une personne.',
      'Contrôles réservés aux administrateurs pour augmenter l’autonomie ou lever le frein automatique.',
      'Chaque action de Nova est enregistrée avec sa raison.',
    ],
  },
  faqs: [
    { question: '247Meetings peut-il lire toute ma boîte de messagerie ?', answer: 'L’accès est accordé via le périmètre gmail.modify. Nova travaille sur les fils que démarrent ses campagnes et sur les réponses à ces fils. Ce périmètre ne permet pas la suppression définitive.' },
    { question: 'Comment retirer l’accès ?', answer: 'Un administrateur Google Workspace peut retirer 247Meetings de la délégation à l’échelle du domaine dans Google Admin, ce qui coupe immédiatement tout accès.' },
    { question: 'Disposez-vous de certifications de sécurité, comme SOC 2 ?', answer: 'Contactez-nous pour obtenir notre documentation de sécurité actuelle et les réponses à votre questionnaire.' },
    { question: 'Où trouver les sous-traitants et la localisation des données ?', answer: 'Dans notre centre de confiance, avec les liens vers notre politique de confidentialité et notre accord de traitement des données.' },
    { question: 'Comment signaler une vulnérabilité ?', answer: 'Passez par la page de contact et choisissez « Sécurité et conformité ». Nous vous répondrons et vous tiendrons informé.' },
  ],
  related: [
    { label: 'Centre de confiance', title: 'Sous-traitants, localisation des données et documents juridiques', href: '/trust' },
    { label: 'Google Workspace', title: 'Les quatre périmètres, expliqués en détail', href: '/integrations/google-workspace' },
    { label: 'Équipe et rôles', title: 'Rôles, permissions et authentification à deux facteurs', href: '/features/team-roles' },
  ],
  cta: { title: 'Envoyez-nous vos questions de sécurité', description: 'Nous présenterons à votre équipe informatique l’accès, les rôles et la sécurité lors d’une démo.' },
  labels: {
    home: 'Accueil',
    security: 'Sécurité',
    talkToUs: 'Nous contacter',
    trustCenter: 'Centre de confiance',
    faqTitle: 'Questions de sécurité',
    learnMore: 'En savoir plus',
    relatedTitle: 'Pages associées',
  },
}
