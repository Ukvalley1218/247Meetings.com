// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Alertes d’envoi et frein automatique | 247Meetings',
    description: 'Quand les taux de rebonds ou de plaintes dépassent vos seuils, l’envoi s’arrête et un incident s’ouvre avec une chronologie. Accusez réception, corrigez et résolvez.',
  },
  hero: {
    description: 'Les problèmes d’envoi ne devraient pas attendre que quelqu’un les remarque. Quand un seuil est dépassé, Nova arrête l’envoi, ouvre un incident avec une chronologie et prévient votre équipe.',
  },
  problem: {
    title: 'Les pannes silencieuses sont les plus coûteuses',
    description: 'Un pic de rebonds le lundi que personne ne voit avant le vendredi peut coûter des semaines de réputation.',
    before: {
      title: 'Les problèmes aujourd’hui',
      points: [
        'Des pics découverts des jours plus tard dans un rapport',
        'L’envoi continue alors que la situation se dégrade',
        'Aucune trace de ce qui s’est passé ni de qui a réglé le problème',
        'Le même problème revient le mois suivant',
      ],
    },
    after: {
      title: 'Avec les incidents et le frein automatique',
      points: [
        'Des seuils vérifiés en continu',
        'L’envoi s’arrête dès qu’ils sont dépassés',
        'Une chronologie de ce qui s’est passé et de qui a agi',
        'Accuser réception et résoudre, avec un historique conservé',
      ],
    },
  },
  benefitsTitle: 'D’abord arrêter, ensuite corriger',
  benefits: [
    {
      eyebrow: 'Surveiller',
      title: 'Des seuils que vous définissez, vérifiés en permanence',
      text: 'Les taux de rebonds et de plaintes sont suivis par rapport aux seuils que vous choisissez. Les contrôles DNS et de listes noires s’exécutent en parallèle.',
      bullets: [
        'Seuil du taux de rebonds',
        'Seuil du taux de plaintes',
        'Contrôles DNS et de listes noires',
      ],
      link: {
        label: 'En savoir plus sur les garde-fous de délivrabilité',
      },
    },
    {
      eyebrow: 'Frein',
      title: 'Une boîte ou toute l’organisation',
      text: 'Une boîte qui se comporte mal est mise en pause seule. Si les taux dépassent la limite de toute l’organisation, le frein automatique arrête tout l’envoi jusqu’à ce qu’un administrateur le lève.',
      bullets: [
        'Pause automatique de la boîte',
        'Frein automatique de toute l’organisation',
        'Levée par un administrateur',
      ],
      link: {
        label: 'En savoir plus sur le préchauffage des boîtes',
      },
    },
    {
      eyebrow: 'Résoudre',
      title: 'Un historique clair de chaque incident',
      text: 'Chaque incident a une chronologie : ce qui l’a déclenché, ce qui a été mis en pause, qui l’a pris en charge et comment il a été résolu.',
      bullets: [
        'Chronologie de l’incident',
        'Accuser réception et résoudre',
        'Visible dans le fil d’activité',
      ],
    },
  ],
  steps: {
    title: 'La vie d’un incident',
    items: [
      {
        title: 'Déclenchement',
        text: 'Un taux dépasse votre seuil.',
      },
      {
        title: 'Pause',
        text: 'La boîte ou l’organisation cesse d’envoyer.',
      },
      {
        title: 'Ouverture',
        text: 'Un incident est créé et l’équipe est prévenue.',
      },
      {
        title: 'Accusé de réception',
        text: 'Quelqu’un en prend la responsabilité.',
      },
      {
        title: 'Résolution',
        text: 'La cause est corrigée et l’envoi reprend.',
      },
    ],
  },
  faqs: [
    {
      question: 'Qu’est-ce qui déclenche un incident ?',
      answer: 'Le dépassement de vos seuils de rebonds ou de plaintes, la mise en pause d’une boîte, et les problèmes détectés par les contrôles DNS ou de listes noires.',
    },
    {
      question: 'Qui peut lever le frein automatique ?',
      answer: 'Les administrateurs. Le frein reste actif jusqu’à ce qu’une personne disposant de cette autorisation le lève.',
    },
    {
      question: 'Un incident sur une boîte arrête-t-il tout ?',
      answer: 'Non. Une boîte isolée est mise en pause seule. Seuls les seuils de l’organisation arrêtent tout l’envoi.',
    },
    {
      question: 'Puis-je consulter les incidents passés ?',
      answer: 'Oui. Les incidents résolus conservent leur chronologie, ce qui permet de repérer des tendances.',
    },
  ],
  cta: {
    title: 'Repérez les problèmes avant qu’ils ne vous coûtent',
    description: 'Découvrez le fonctionnement des incidents et du frein automatique lors d’une démo.',
  },
}
