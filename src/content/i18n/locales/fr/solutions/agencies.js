// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Outbound pour agences : un seul identifiant, tous vos clients | 247Meetings',
    description: 'Pilotez la prospection de chaque client depuis un seul identifiant. Espaces de travail séparés par client, chacun avec ses propres boîtes, personas, campagnes et résultats.',
  },
  hero: {
    eyebrow: 'Pour les agences',
    description: 'Pilotez la prospection de chaque client depuis un seul identifiant. Passez d’un espace de travail client à l’autre en un clic, chacun avec ses propres boîtes, personas, campagnes et résultats, pendant que Nova gère le travail quotidien sur l’ensemble.',
    pains: [
      'Une configuration d’outils différente pour chaque client',
      'Les relances se perdent à mesure que les clients se multiplient',
      'Des rapports assemblés à la main',
    ],
  },
  beforeAfter: {
    title: 'Plus de clients, la même équipe',
    description: 'La marge d’une agence dépend de ce qu’une personne peut gérer. Nova prend en charge le travail répétitif dans chaque compte.',
    before: {
      title: 'La prospection d’agence aujourd’hui',
      points: [
        'Des identifiants et des outils séparés pour chaque client',
        'Des chargés de compte qui courent après les réponses dans plusieurs boîtes',
        'Les domaines des clients menacés par une mauvaise liste',
        'Des rapports mensuels faits à la main',
      ],
    },
    after: {
      title: 'La prospection d’agence avec 247Meetings',
      points: [
        'Un seul identifiant, un espace de travail par client',
        'Réponses traitées et rendez-vous pris dans chaque compte',
        'Garde-fous sur le domaine de chaque client',
        'Des tableaux de bord par client, prêts quand vous en avez besoin',
      ],
    },
  },
  workflows: {
    title: 'Quatre parcours que les agences confient à Nova',
    description: 'Ce qui déclenche chacun, ce que fait Nova et ce qui reste à votre équipe.',
    items: [
      {
        title: 'Intégrer un nouveau client',
        text: 'Chaque client a son propre espace de travail, ses boîtes et ses paramètres.',
        steps: [
          {
            who: 'trigger',
            text: 'Vous signez un nouveau client',
          },
          {
            who: 'nova',
            text: 'Vérifie son domaine et fait monter en charge ses boîtes',
          },
          {
            who: 'you',
            text: 'Ajoutez son profil, ses produits et ses personas',
          },
        ],
      },
      {
        title: 'Rédige dans la voix de chaque client',
        text: 'Les personas et les produits sont définis par espace de travail, donc les e-mails ne se mélangent jamais.',
        steps: [
          {
            who: 'trigger',
            text: 'Une campagne se lance pour un client',
          },
          {
            who: 'nova',
            text: 'Rédige des brouillons à partir du profil et des personas de ce client',
          },
          {
            who: 'you',
            text: 'Approuvez les premiers e-mails pendant que le client gagne confiance',
          },
        ],
      },
      {
        title: 'Réserver dans les agendas du client',
        text: 'Les rendez-vous tombent chez les commerciaux du client, pas chez vous.',
        steps: [
          {
            who: 'trigger',
            text: 'Un lead accepte',
          },
          {
            who: 'nova',
            text: 'Réserve dans l’agenda routé du client avec un lien Meet',
          },
          {
            who: 'you',
            text: 'Rien, sauf si le client souhaite un transfert',
          },
        ],
      },
      {
        title: 'Des rapports sans tableurs',
        text: 'Chaque espace de travail a son propre tableau de bord et son fil d’activité.',
        steps: [
          {
            who: 'trigger',
            text: 'Bilan mensuel avec le client',
          },
          {
            who: 'nova',
            text: 'Envois, réponses et rendez-vous consignés par campagne',
          },
          {
            who: 'you',
            text: 'Présentez le tableau de bord au client',
          },
        ],
      },
    ],
  },
  recommended: [
    'campaign-builder',
    'deliverability-guardrails',
    'team-roles',
  ],
  quote: {
    text: 'Il nous fallait un coordinateur pour trois clients juste pour faire avancer les relances. Aujourd’hui, un chargé de compte en gère huit, et chaque client voit son propre tableau de bord.',
    name: 'Tom Becker',
    role: 'Direction générale, Kestrel Growth',
  },
  faqs: [
    {
      question: 'Les espaces de travail clients sont-ils séparés ?',
      answer: 'Oui. Chaque client a son propre espace de travail, avec ses propres boîtes, personas, campagnes et résultats. Vous passez de l’un à l’autre depuis un seul identifiant.',
    },
    {
      question: 'Les clients peuvent-ils se connecter pour voir leurs résultats ?',
      answer: 'Vous pouvez inviter des personnes dans l’espace de travail d’un client et choisir leur rôle, pour qu’elles voient ce que vous voulez leur montrer.',
    },
    {
      question: 'Le problème d’un client affecte-t-il les autres ?',
      answer: 'Chaque client envoie depuis son propre domaine et ses propres boîtes, avec des garde-fous pour chacun, donc un problème dans un espace de travail reste confiné.',
    },
    {
      question: 'Avez-vous un programme partenaires ?',
      answer: 'Oui, nous en préparons un pour les agences. Consultez la page partenaires pour les détails.',
    },
  ],
  cta: {
    title: 'Gérez plus de clients avec la même équipe',
    description: 'Découvrez le sélecteur d’espaces de travail et les tableaux de bord clients lors d’une démo.',
  },
}
