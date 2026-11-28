// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Suivi des e-mails sur votre propre domaine personnalisé | 247Meetings',
    description: 'Suivez les ouvertures, les clics et les désabonnements via un domaine de suivi que vous possédez, avec un suivi des ouvertures et des clics désactivable par campagne.',
  },
  hero: {
    description: 'Voyez les ouvertures, les clics et les désabonnements sans partager de domaine de suivi avec des inconnus. Le suivi passe par un sous-domaine qui vous appartient, et vous choisissez ce qui est suivi pour chaque campagne.',
  },
  problem: {
    title: 'Les domaines de suivi partagés partagent leur réputation',
    description: 'Beaucoup d’outils font passer les liens de suivi de tous leurs clients par le même domaine. Si quelqu’un en abuse, vos e-mails en paient le prix.',
    before: {
      title: 'Suivi habituel',
      points: [
        'Liens réécrits vers un domaine partagé',
        'Suivi toujours actif, que vous le vouliez ou non',
        'Taux d’ouverture traités comme l’objectif',
        'Désabonnements comptés dans un outil séparé',
      ],
    },
    after: {
      title: 'Suivi avec 247Meetings',
      points: [
        'Liens et pixels sur votre propre sous-domaine',
        'Suivi des ouvertures et des clics activable par campagne',
        'Réponses et rendez-vous traités comme l’objectif',
        'Désabonnements comptés avec les ouvertures et les clics',
      ],
    },
  },
  benefitsTitle: 'Mesurez ce qui compte, à votre façon',
  benefits: [
    {
      eyebrow: 'Votre domaine',
      title: 'Un sous-domaine de suivi qui vous appartient',
      text: 'Pointez un CNAME tel que track.votreentreprise.fr vers 247Meetings. Nova vérifie l’enregistrement pour vous, avec votre SPF, DKIM et DMARC.',
      bullets: [
        'CNAME de suivi personnalisé',
        'Vérifié avec vos enregistrements DNS',
        'Aucun domaine de suivi partagé',
      ],
      link: {
        label: 'En savoir plus sur les garde-fous de délivrabilité',
      },
    },
    {
      eyebrow: 'Signaux',
      title: 'Ouvertures, clics et désabonnements',
      text: 'Un pixel d’ouverture et une redirection de lien enregistrent l’engagement par campagne. Utilisez-les comme indices, et jugez les campagnes sur les réponses et les rendez-vous.',
      bullets: [
        'Pixel d’ouverture',
        'Redirection des clics',
        'Suivi des désabonnements',
      ],
      link: {
        label: 'En savoir plus sur l’analyse',
      },
    },
    {
      eyebrow: 'Confidentialité',
      title: 'Désactivez le suivi',
      text: 'Certaines équipes préfèrent ne pas suivre les ouvertures du tout. Activez ou désactivez le suivi des ouvertures et des clics pour chaque campagne. Les liens de désabonnement restent actifs dans tous les cas.',
      bullets: [
        'Interrupteurs par campagne',
        'Moins d’éléments de suivi lorsqu’il est désactivé',
        'Désabonnement toujours actif',
      ],
      link: {
        label: 'En savoir plus sur la conformité et la suppression',
      },
    },
  ],
  steps: {
    title: 'Configurer le suivi',
    items: [
      {
        title: 'Ajouter un CNAME',
        text: 'Créez track.votreentreprise.fr dans votre DNS.',
      },
      {
        title: 'Vérifier',
        text: 'Nova contrôle l’enregistrement.',
      },
      {
        title: 'Choisir',
        text: 'Activez ou désactivez le suivi des ouvertures et des clics par campagne.',
      },
      {
        title: 'Mesurer',
        text: 'Consultez les résultats sur le tableau de bord.',
      },
    ],
  },
  faqs: [
    {
      question: 'Les taux d’ouverture sont-ils fiables ?',
      answer: 'Pas totalement. Certaines boîtes chargent les images automatiquement, d’autres les bloquent. Considérez les ouvertures comme un signal approximatif et concentrez-vous sur les réponses et les rendez-vous.',
    },
    {
      question: 'Ai-je besoin d’un domaine de suivi personnalisé ?',
      answer: 'Il est fortement recommandé si vous suivez les ouvertures ou les clics, pour que vos e-mails ne partagent jamais de domaine de suivi avec d’autres.',
    },
    {
      question: 'Puis-je envoyer sans aucun suivi ?',
      answer: 'Oui. Désactivez le suivi des ouvertures et des clics pour une campagne. Le lien de désabonnement reste.',
    },
    {
      question: 'Le suivi affecte-t-il la délivrabilité ?',
      answer: 'Les liens et pixels réécrits le peuvent, surtout sur des domaines partagés. Utiliser votre propre domaine, ou désactiver le suivi, réduit ce risque.',
    },
  ],
  cta: {
    title: 'Suivez à votre façon',
    description: 'Configurez votre domaine de suivi avec nous lors de la démo.',
  },
}
