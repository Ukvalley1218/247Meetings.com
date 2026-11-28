// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Relance d’événements et de webinaires pour le marketing | 247Meetings',
    description: 'Transformez les listes d’événements et de webinaires en rendez-vous. Nova rédige des relances personnelles, répond aux réponses et réserve des appels pour les commerciaux pendant que l’intérêt est encore vif.',
  },
  hero: {
    eyebrow: 'Pour les équipes marketing',
    description: 'Les événements et les webinaires suscitent un intérêt qui s’éteint en quelques jours. Nova relance personnellement chaque participant, répond à ses réponses et prend des rendez-vous pour les commerciaux avant que le moment ne passe.',
    pains: [
      'Des listes d’événements qui dorment une semaine',
      'Des envois génériques « merci d’avoir participé »',
      'Des leads transmis aux commerciaux sans contexte',
    ],
  },
  beforeAfter: {
    title: 'De la liste des participants au rendez-vous commercial',
    description: 'La relance après un événement compte davantage que l’événement lui-même. C’est aussi l’étape qui glisse généralement.',
    before: {
      title: 'La relance d’événement aujourd’hui',
      points: [
        'Des listes importées plusieurs jours après l’événement',
        'Un même e-mail façon newsletter pour tout le monde',
        'Des réponses qui atterrissent dans une boîte marketing',
        'Des commerciaux qui doivent « relancer » sans aucun contexte',
      ],
    },
    after: {
      title: 'La relance d’événement avec Nova',
      points: [
        'Listes importées et vérifiées le jour même',
        'Des e-mails personnels qui mentionnent l’événement',
        'Réponses traitées et rendez-vous pris',
        'Les rendez-vous pris arrivent dans les agendas commerciaux',
      ],
    },
  },
  workflows: {
    title: 'Quatre parcours que les équipes marketing confient à Nova',
    description: 'Ce qui déclenche chacun, ce que fait Nova et ce qui vous revient.',
    items: [
      {
        title: 'Importer la liste des participants',
        text: 'Les scans de badges et les exports d’inscription deviennent des leads vérifiés.',
        steps: [
          {
            who: 'trigger',
            text: 'L’événement ou le webinaire se termine',
          },
          {
            who: 'nova',
            text: 'Associe et vérifie le CSV, retire les désinscrits',
          },
          {
            who: 'you',
            text: 'Choisissez la campagne et le persona',
          },
        ],
      },
      {
        title: 'Relancer pendant que l’intérêt est vif',
        text: 'Chaque e-mail fait référence à l’événement et au rôle du participant.',
        steps: [
          {
            who: 'trigger',
            text: 'La campagne se lance',
          },
          {
            who: 'nova',
            text: 'Envoie des relances personnelles et s’arrête à la réponse',
          },
          {
            who: 'you',
            text: 'Approuvez les premiers e-mails si vous le souhaitez',
          },
        ],
      },
      {
        title: 'Réserver des rendez-vous pour les commerciaux',
        text: 'Les participants intéressés vont directement dans un agenda commercial.',
        steps: [
          {
            who: 'trigger',
            text: 'Un participant répond avec intérêt',
          },
          {
            who: 'nova',
            text: 'Réserve un appel dans l’agenda du commercial désigné',
          },
          {
            who: 'you',
            text: 'Signalez les rendez-vous issus de l’événement',
          },
        ],
      },
      {
        title: 'Transmettre les questions à la bonne personne',
        text: 'Les demandes de prix et d’appel parviennent à une personne, avec le fil joint.',
        steps: [
          {
            who: 'trigger',
            text: 'Un participant pose une question sensible',
          },
          {
            who: 'nova',
            text: 'Transmet le fil au lieu de répondre',
          },
          {
            who: 'you',
            text: 'Confiez-le aux commerciaux ou répondez vous-même',
          },
        ],
      },
    ],
  },
  recommended: [
    'lead-import',
    'follow-up-sequences',
    'calendar-routing',
  ],
  quote: {
    text: 'Nos listes de webinaires refroidissaient avant même qu’on leur écrive. Désormais, les relances partent le lendemain matin, et les commerciaux voient les rendez-vous dans leurs agendas.',
    name: 'Jonas Weber',
    role: 'Responsable de la génération de la demande, Orbitly',
  },
  faqs: [
    {
      question: 'Les e-mails peuvent-ils mentionner l’événement précis ?',
      answer: 'Oui. Décrivez l’événement dans le persona ou les détails produit de la campagne, et Nova rédige des relances qui y font référence.',
    },
    {
      question: 'Cela remplace-t-il notre outil d’e-mailing ?',
      answer: 'Non. Les newsletters et le nurturing restent où ils sont. Nova gère la relance individuelle qui vise un rendez-vous.',
    },
    {
      question: 'À qui vont les rendez-vous pris ?',
      answer: 'À vos commerciaux, grâce au routage d’agenda : à tour de rôle, pondéré, premier créneau disponible ou par propriétaire.',
    },
    {
      question: 'Peut-on mesurer les rendez-vous par événement ?',
      answer: 'Oui. Lancez chaque événement comme une campagne distincte et comparez les rendez-vous pris sur le tableau de bord.',
    },
  ],
  cta: {
    title: 'Transformez votre prochain événement en rendez-vous',
    description: 'Apportez une liste de participants à la démo et voyez la relance que Nova enverrait.',
  },
}
