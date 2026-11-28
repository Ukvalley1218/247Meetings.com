// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Répartition tournante des rendez-vous pour les équipes commerciales | 247Meetings',
    description: 'Attribuez les rendez-vous pris au bon commercial : tour à tour, séquentiel, pondéré, au premier disponible ou par responsable, avec des plafonds hebdomadaires.',
  },
  hero: {
    description: 'Décidez qui reçoit chaque rendez-vous que prend Nova. Répartissez-les équitablement, favorisez vos meilleurs closers, confiez-les au premier disponible ou laissez-les au responsable du compte.',
  },
  problem: {
    title: 'Savoir qui prend le rendez-vous ne devrait pas faire débat',
    description: 'Une répartition inégale épuise certains commerciaux et en prive d’autres.',
    before: {
      title: 'La répartition à la main',
      points: [
        'Les rendez-vous vont à celui qui a vu la réponse en premier',
        'Les meilleurs commerciaux sont débordés',
        'Les responsables de compte ratent leurs propres prospects',
        'Personne ne sait qui a reçu quoi',
      ],
    },
    after: {
      title: 'La répartition avec 247Meetings',
      points: [
        'Des règles claires décident de chaque réservation',
        'Des plafonds hebdomadaires protègent l’agenda de chacun',
        'Les responsables gardent leurs comptes',
        'Chaque réservation indique à qui elle est allée',
      ],
    },
  },
  benefitsTitle: 'Chaque rendez-vous à la bonne personne',
  benefits: [
    {
      eyebrow: 'Closers',
      title: 'Ajoutez les personnes qui prennent les rendez-vous',
      text: 'Ajoutez chaque closer et connectez son Google Calendar. Nova ne propose des créneaux que lorsque cette personne est vraiment libre.',
      bullets: [
        'Un agenda par closer',
        'Vraies disponibilités',
        'Protection contre les doubles réservations',
      ],
      link: {
        label: 'En savoir plus sur la prise de rendez-vous automatique',
      },
    },
    {
      eyebrow: 'Plafonds',
      title: 'Des plafonds hebdomadaires pour rester équitable',
      text: 'Fixez le nombre maximal de rendez-vous par personne et par semaine. Quand quelqu’un atteint son plafond, la répartition passe à la personne suivante.',
      bullets: [
        'Plafond hebdomadaire de rendez-vous par personne',
        'Débordement automatique',
        'Charge visible par commercial',
      ],
    },
    {
      eyebrow: 'Résultats',
      title: 'Voyez qui a pris quoi',
      text: 'Chaque réservation enregistre le commercial attribué : le tableau de bord affiche les rendez-vous par personne et par campagne.',
      bullets: [
        'Rendez-vous par commercial',
        'Rendez-vous par campagne',
        'Chaque réservation dans le fil d’activité',
      ],
      link: {
        label: 'En savoir plus sur l’analytique',
      },
    },
  ],
  table: {
    eyebrow: 'Modes de répartition',
    title: 'Choisissez le mode adapté à votre équipe',
    columns: [
      'Mode',
      'Fonctionnement',
      'Idéal pour',
    ],
    rows: [
      [
        'Tour à tour',
        'Chaque nouveau rendez-vous va à la personne suivante.',
        'Les équipes de commerciaux de même niveau',
      ],
      [
        'Séquentiel',
        'Remplir une personne jusqu’à son plafond, puis la suivante.',
        'Un closer principal avec un suppléant',
      ],
      [
        'Pondéré',
        'Répartir les rendez-vous en pourcentage, par exemple 50 / 30 / 20.',
        'Les équipes aux niveaux d’expérience variés',
      ],
      [
        'Premier disponible',
        'Proposer la personne qui a le créneau libre le plus proche.',
        'Aller vite au rendez-vous',
      ],
      [
        'Par segment ou responsable',
        'Envoyer les prospects au commercial responsable du segment ou du compte.',
        'Les équipes organisées par territoire',
      ],
    ],
  },
  steps: {
    title: 'Configurer la répartition',
    items: [
      {
        title: 'Ajouter des closers',
        text: 'Connectez le Google Calendar de chaque personne.',
      },
      {
        title: 'Fixer des plafonds',
        text: 'Choisissez une limite hebdomadaire de rendez-vous par personne.',
      },
      {
        title: 'Choisir un mode',
        text: 'Tour à tour, pondéré, premier disponible et plus.',
      },
      {
        title: 'Réserver',
        text: 'Nova propose des créneaux de l’agenda choisi.',
      },
    ],
  },
  faqs: [
    {
      question: 'Différentes campagnes peuvent-elles répartir différemment ?',
      answer: 'Oui. Chaque campagne peut utiliser son propre mode de répartition et ses propres closers.',
    },
    {
      question: 'Comment Nova sait-il quand un commercial est libre ?',
      answer: 'Il lit les plages libres et occupées dans le Google Calendar du commercial, ne propose que les créneaux ouverts et revérifie avant de réserver.',
    },
    {
      question: 'Chaque rendez-vous attribué a-t-il un lien vidéo ?',
      answer: 'Oui. Chaque rendez-vous pris par Nova comprend un lien Google Meet, quel que soit le commercial attribué.',
    },
    {
      question: 'La répartition est-elle liée aux responsables de mon CRM ?',
      answer: 'La répartition par responsable utilise les responsables définis dans 247Meetings. L’envoi des données vers votre CRM arrive bientôt.',
    },
  ],
  cta: {
    title: 'Répartissez les rendez-vous équitablement, automatiquement',
    description: 'Configurez la répartition pour votre équipe pendant la démo.',
  },
}
