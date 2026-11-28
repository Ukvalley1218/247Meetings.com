// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Outbound par IA pour entreprises, avec rôles et 2FA | 247Meetings',
    description: 'Rôles et permissions, authentification à deux facteurs, périmètres Google Workspace restreints, contrôles de sécurité réservés aux administrateurs et journal d’audit de chaque action de l’IA.',
  },
  hero: {
    eyebrow: 'Pour les entreprises',
    description: 'Les grandes équipes ont besoin de plus que de bons e-mails. 247Meetings vous offre une matrice de permissions, l’authentification à deux facteurs, un accès Google à périmètre restreint, des contrôles de sécurité réservés aux administrateurs et un historique de chaque action de l’IA.',
    pains: [
      'Des revues de sécurité pour chaque nouvel outil',
      'Trop de personnes avec des droits d’administrateur',
      'Aucun journal d’audit des actions de l’IA',
    ],
  },
  beforeAfter: {
    title: 'Une prospection par IA qui passe la revue',
    description: 'La sécurité, le juridique et l’IT poseront des questions difficiles. Voici les réponses intégrées au produit.',
    before: {
      title: 'Les outils de vente par IA habituels',
      points: [
        'Un large accès aux boîtes et aux données',
        'Tout le monde peut tout modifier',
        'Les mots de passe comme seule protection',
        'Aucune trace de ce que l’IA a envoyé ni pourquoi',
      ],
    },
    after: {
      title: '247Meetings pour les entreprises',
      points: [
        'Quatre périmètres Google Workspace restreints',
        'Des rôles et une matrice de permissions',
        'Authentification à deux facteurs avec codes de secours',
        'Chaque action de l’agent consignée',
      ],
    },
  },
  workflows: {
    title: 'Quatre parcours sur lesquels comptent les équipes des grandes entreprises',
    description: 'Ce qui déclenche chacun, ce que fait Nova et ce qui reste à vos administrateurs.',
    items: [
      {
        title: 'Approuver l’accès de manière centralisée',
        text: 'L’IT accorde l’accès à Google Workspace une seule fois, dans Google Admin, avec les quatre périmètres listés.',
        steps: [
          {
            who: 'trigger',
            text: 'L’administrateur Workspace accorde la délégation',
          },
          {
            who: 'nova',
            text: 'N’utilise que les quatre périmètres accordés',
          },
          {
            who: 'you',
            text: 'Examinez ou révoquez l’accès dans Google Admin',
          },
        ],
      },
      {
        title: 'Donnez à chaque personne le bon rôle',
        text: 'Les permissions décident qui lance, approuve et modifie les paramètres.',
        steps: [
          {
            who: 'trigger',
            text: 'Un nouveau collègue est invité',
          },
          {
            who: 'nova',
            text: 'Applique les permissions de son rôle',
          },
          {
            who: 'you',
            text: 'Ajustez les rôles à mesure que les responsabilités évoluent',
          },
        ],
      },
      {
        title: 'Gardez les contrôles de sécurité entre les mains des administrateurs',
        text: 'Les niveaux d’autonomie et le frein automatique sont réservés aux bonnes personnes.',
        steps: [
          {
            who: 'trigger',
            text: 'Quelqu’un veut plus d’automatisation',
          },
          {
            who: 'nova',
            text: 'N’autorise le changement que pour les rôles habilités',
          },
          {
            who: 'you',
            text: 'Décidez, chaque modification étant consignée',
          },
        ],
      },
      {
        title: 'Auditez ce que l’IA a fait',
        text: 'Chaque e-mail, classement, transfert et réservation figure dans le fil d’activité.',
        steps: [
          {
            who: 'trigger',
            text: 'Une question de conformité ou de sécurité',
          },
          {
            who: 'nova',
            text: 'Consigne l’action, l’heure et la raison',
          },
          {
            who: 'you',
            text: 'Répondez avec le journal, pas avec une supposition',
          },
        ],
      },
    ],
  },
  recommended: [
    'team-roles',
    'autonomy-levels',
    'incidents-auto-brake',
  ],
  quote: {
    text: 'Notre revue de sécurité a été courte, car les réponses existaient déjà : quatre périmètres, des rôles, la 2FA et un journal de chaque action.',
    name: 'Sofia Laurent',
    role: 'Vice-présidente des opérations commerciales, Northfield Analytics',
  },
  faqs: [
    {
      question: 'Proposez-vous des SLA ?',
      answer: 'Les niveaux de service pour les clients entreprises sont convenus avec notre équipe. Contactez notre service commercial pour discuter de vos besoins.',
    },
    {
      question: 'Prenez-vous en charge l’authentification unique (SSO) ?',
      answer: 'Le SSO ne fait pas partie du produit aujourd’hui. Les connexions sont protégées par une authentification à deux facteurs et des codes de secours. Dites-nous si le SSO est une exigence pour vous.',
    },
    {
      question: 'Pouvez-vous nous aider pour notre revue de sécurité ?',
      answer: 'Oui. Commencez par nos pages sécurité et confiance, puis contactez-nous pour les questionnaires et la documentation.',
    },
    {
      question: 'Où sont stockées nos données ?',
      answer: 'La localisation des données et les sous-traitants sont indiqués dans notre centre de confiance.',
    },
  ],
  cta: {
    title: 'Intégrez 247Meetings à votre revue de sécurité',
    description: 'Échangez avec notre équipe sur les rôles, les accès et les niveaux de service.',
  },
}
