// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Pipeline et contrôle pour les directeurs commerciaux | 247Meetings',
    description: 'Un flux plus régulier de rendez-vous pris, avec des niveaux d’autonomie qui décident de ce que l’IA fait seule et un tableau de bord de chaque action qu’elle effectue.',
  },
  hero: {
    eyebrow: 'Pour les directeurs commerciaux',
    description: 'Vous avez besoin de rendez-vous dans l’agenda chaque semaine, et vous devez savoir comment ils y sont arrivés. Nova pilote l’outbound de la même façon chaque jour, et les niveaux d’autonomie vous permettent de décider exactement ce qu’il fait sans contrôle humain.',
    pains: [
      'Le pipeline fluctue d’une semaine à l’autre',
      'Aucune visibilité sur ce que les commerciaux ont réellement envoyé',
      'Inquiétude face à l’IA sur le domaine de l’entreprise',
    ],
  },
  beforeAfter: {
    title: 'Une régularité que vous pouvez piloter',
    description: 'L’outbound devient inégal quand il dépend de qui a eu une semaine chargée. Un système fait le même travail chaque jour.',
    before: {
      title: 'L’outbound aujourd’hui',
      points: [
        'L’activité dépend de la semaine de chaque commercial',
        'La rigueur des relances varie selon la personne',
        'Les rapports s’arrêtent aux ouvertures et aux clics',
        'Les outils d’IA sont tout ou rien',
      ],
    },
    after: {
      title: 'L’outbound avec Nova',
      points: [
        'Le même rythme, chaque jour, pour chaque lead',
        'Relances toujours envoyées, toujours arrêtées à la réponse',
        'Des rendez-vous pris comme chiffre phare',
        'Quatre niveaux d’autonomie que vous contrôlez',
      ],
    },
  },
  workflows: {
    title: 'Quatre parcours sur lesquels comptent les directeurs commerciaux',
    description: 'Ce qui déclenche chacun, ce que fait Nova et ce qui vous revient.',
    items: [
      {
        title: 'Déployez l’IA à votre rythme',
        text: 'Commencez par relire chaque e-mail, puis confiez davantage à mesure que les résultats arrivent.',
        steps: [
          {
            who: 'trigger',
            text: 'Une nouvelle campagne se lance au niveau 1',
          },
          {
            who: 'nova',
            text: 'Rédige chaque e-mail pour relecture',
          },
          {
            who: 'you',
            text: 'Relevez le niveau quand les brouillons sont systématiquement justes',
          },
        ],
      },
      {
        title: 'Répartissez les rendez-vous équitablement',
        text: 'Les rendez-vous tombent chez le bon commercial, sans que personne ne soit débordé.',
        steps: [
          {
            who: 'trigger',
            text: 'Un lead accepte un créneau',
          },
          {
            who: 'nova',
            text: 'Route selon vos règles et vos plafonds hebdomadaires',
          },
          {
            who: 'you',
            text: 'Ajustez les pondérations quand l’équipe change',
          },
        ],
      },
      {
        title: 'Passez la semaine en revue en quelques minutes',
        text: 'Un tableau de bord pour les envois, les réponses et les rendez-vous, par campagne et par commercial.',
        steps: [
          {
            who: 'trigger',
            text: 'Votre revue hebdomadaire du pipeline',
          },
          {
            who: 'nova',
            text: 'Chaque action est consignée dans le fil d’activité',
          },
          {
            who: 'you',
            text: 'Comparez les campagnes au nombre de rendez-vous pris',
          },
        ],
      },
      {
        title: 'Protégez la marque',
        text: 'Les garde-fous arrêtent les problèmes avant qu’ils n’atteignent les clients ou le domaine.',
        steps: [
          {
            who: 'trigger',
            text: 'Une menace juridique ou un pic de rebonds',
          },
          {
            who: 'nova',
            text: 'Transmet le fil ou applique le frein automatique',
          },
          {
            who: 'you',
            text: 'Examinez l’incident et décidez des prochaines étapes',
          },
        ],
      },
    ],
  },
  recommended: [
    'autonomy-levels',
    'analytics',
    'calendar-routing',
  ],
  quote: {
    text: 'Ce qui m’a convaincue, c’est le contrôle. Nous avons commencé par relire chaque e-mail, et maintenant je vois exactement ce que Nova a fait chaque jour et ce qu’il a réservé.',
    name: 'Maya Chen',
    role: 'Responsable commerciale, Northfield Analytics',
  },
  faqs: [
    {
      question: 'Pouvez-vous garantir un nombre de rendez-vous ?',
      answer: 'Non, et personne ne peut honnêtement le faire. Les résultats dépendent de votre offre, de votre liste et de votre marché. Ce que Nova garantit, c’est la régularité : chaque relance envoyée et chaque réponse traitée.',
    },
    {
      question: 'Comment garder la main sur ce que dit l’IA ?',
      answer: 'Grâce aux niveaux d’autonomie, aux personas qui fixent le ton et les sujets à éviter, et à la file d’approbation. Les réponses sensibles vont toujours à une personne.',
    },
    {
      question: 'Qui peut modifier le niveau d’autonomie ?',
      answer: 'Seules les personnes dont le rôle le permet, généralement les propriétaires et les administrateurs.',
    },
    {
      question: 'Est-ce relié à notre CRM ?',
      answer: 'Vous pouvez connecter HubSpot, Salesforce ou Pipedrive dès aujourd’hui. L’envoi des rendez-vous et de l’activité vers le CRM arrivera bientôt.',
    },
  ],
  cta: {
    title: 'Plus de pipeline, avec les contrôles dont vous avez besoin',
    description: 'Découvrez le tableau de bord et les niveaux d’autonomie lors d’une démo de 30 minutes.',
  },
}
