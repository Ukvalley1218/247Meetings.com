// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Prospection par IA pour recruteurs | 247Meetings',
    description: 'Contactez candidats et responsables du recrutement avec des e-mails personnalisés, relancez automatiquement et réservez les entretiens de présélection et de présentation directement dans votre agenda.',
  },
  hero: {
    eyebrow: 'Pour les recruteurs',
    description: 'Le recrutement repose sur deux types de contacts : les candidats pour les postes que vous pourvoyez, et les clients qui pourraient recruter. Nova écrit aux deux sur le ton juste, relance et place les appels dans votre agenda.',
    pains: [
      'Trop de postes, pas assez d’heures',
      'Des candidats qui répondent puis disparaissent',
      'Le développement commercial passe toujours en dernier',
    ],
  },
  beforeAfter: {
    title: 'Pourvoir les postes et gagner des clients en même temps',
    description: 'Quand le bureau déborde, le développement commercial s’arrête. Avec Nova, les deux tournent chaque jour.',
    before: {
      title: 'La prospection en recrutement aujourd’hui',
      points: [
        'Des messages aux candidats copiés et retouchés à la main',
        'Des relances oubliées à l’arrivée de nouveaux postes',
        'Des entretiens de présélection planifiés sur plusieurs e-mails',
        'La prospection clients coincée les vendredis après-midi',
      ],
    },
    after: {
      title: 'La prospection en recrutement avec Nova',
      points: [
        'Des e-mails personnels pour chaque candidat et chaque persona client',
        'Des relances envoyées jusqu’à la réponse',
        'Des entretiens de présélection réservés directement dans votre agenda',
        'Des campagnes clients menées en parallèle des campagnes candidats',
      ],
    },
  },
  workflows: {
    title: 'Quatre parcours que les recruteurs confient à Nova',
    description: 'Ce qui déclenche chacun, ce que fait Nova et ce qui vous revient.',
    items: [
      {
        title: 'Prospection des candidats par poste',
        text: 'Créez une persona par poste, et Nova écrit à chaque candidat sur ce qu’il fait.',
        steps: [
          {
            who: 'trigger',
            text: 'Vous importez des candidats pour un nouveau poste',
          },
          {
            who: 'nova',
            text: 'Rédige un premier e-mail personnel sur le poste',
          },
          {
            who: 'you',
            text: 'Approuvez les premiers e-mails au départ',
          },
        ],
      },
      {
        title: 'Réservez les entretiens de présélection',
        text: 'Les candidats intéressés reçoivent des créneaux pour échanger dans le même fil.',
        steps: [
          {
            who: 'trigger',
            text: 'Un candidat répond avec intérêt',
          },
          {
            who: 'nova',
            text: 'Propose des créneaux et réserve un appel Google Meet',
          },
          {
            who: 'you',
            text: 'Menez l’entretien de présélection',
          },
        ],
      },
      {
        title: 'Faites vivre le développement commercial',
        text: 'Une campagne distincte touche les responsables du recrutement des entreprises cibles.',
        steps: [
          {
            who: 'trigger',
            text: 'Une campagne clients est en ligne',
          },
          {
            who: 'nova',
            text: 'Envoie, relance et répond aux réponses',
          },
          {
            who: 'you',
            text: 'Menez les appels de présentation qu’elle réserve',
          },
        ],
      },
      {
        title: 'Respectez chaque « pas intéressé »',
        text: 'Les candidats qui refusent ne reçoivent plus jamais d’e-mail.',
        steps: [
          {
            who: 'trigger',
            text: 'Un candidat se désinscrit',
          },
          {
            who: 'nova',
            text: 'Le supprime de toutes les campagnes',
          },
          {
            who: 'you',
            text: 'Rien à suivre à la main',
          },
        ],
      },
    ],
  },
  recommended: [
    'icp-personas',
    'auto-booking',
    'compliance-suppression',
  ],
  quote: {
    text: 'Nova réserve mes entretiens de présélection pendant que je suis en entretien, et notre campagne clients tourne enfin chaque semaine au lieu d’attendre que je trouve du temps.',
    name: 'Aisha Mensah',
    role: 'Associée, Fernhill & Co',
  },
  faqs: [
    {
      question: 'Puis-je mener la prospection candidats et clients en même temps ?',
      answer: 'Oui. Utilisez des personas et des campagnes distincts pour les candidats et les clients. Chacun est rédigé sur son propre ton.',
    },
    {
      question: 'Le démarchage par e-mail des candidats est-il autorisé ?',
      answer: 'Les règles dépendent du lieu où vous et vos candidats vous trouvez. 247Meetings gère les désinscriptions, les liens de désabonnement et la suppression, mais vérifiez les règles locales auprès de votre conseil juridique.',
    },
    {
      question: 'Puis-je importer des candidats depuis mon ATS ?',
      answer: 'Exportez un CSV depuis votre ATS et utilisez l’assistant d’import. Il vérifie les adresses et applique votre liste de suppression.',
    },
    {
      question: 'Que se passe-t-il si un candidat veut un appel téléphonique ?',
      answer: 'Les demandes d’appel vous sont transmises au lieu de recevoir une réponse automatique.',
    },
  ],
  cta: {
    title: 'Consacrez votre temps aux placements, pas aux relances',
    description: 'Voyez les campagnes candidats et clients côte à côte lors d’une démo.',
  },
}
