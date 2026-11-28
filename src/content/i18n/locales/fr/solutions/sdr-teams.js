// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'IA pour les équipes SDR : arrêtez les relances à la main | 247Meetings',
    description: 'Rendez à vos SDR leur journée. Nova envoie les relances, trie chaque réponse et prend des rendez-vous, pour que votre équipe consacre son temps à de vraies conversations.',
  },
  hero: {
    eyebrow: 'Pour les équipes SDR',
    description: 'Vos SDR ont été recrutés pour lancer des conversations, pas pour copier-coller des relances et courir après des créneaux. Nova prend en charge le travail répétitif, et votre équipe consacre son temps aux réponses qui demandent une personne.',
    pains: [
      'Des heures par jour à relancer à la main',
      'Des réponses chaleureuses perdues dans des boîtes partagées',
      'Les allers-retours pour fixer un horaire',
    ],
  },
  beforeAfter: {
    title: 'La même équipe, une semaine très différente',
    description: 'La plus grande part du temps d’un SDR va à des tâches qui ne demandent pas de jugement. C’est précisément celle que prend Nova.',
    before: {
      title: 'La semaine d’un SDR aujourd’hui',
      points: [
        'Des étapes de relance envoyées à la main, souvent en retard',
        'Les réponses d’absence et de désinscription triées à la main',
        'Cinq e-mails pour convenir d’un seul horaire de rendez-vous',
        'Chaque commercial avec ses propres modèles et son propre rythme',
      ],
    },
    after: {
      title: 'La semaine d’un SDR avec Nova',
      points: [
        'Relances envoyées à temps, arrêtées à la réponse',
        'Réponses triées automatiquement en neuf types',
        'Leads intéressés réservés directement dans les agendas',
        'Un standard unique pour le rythme, le ton et les fils',
      ],
    },
  },
  workflows: {
    title: 'Quatre parcours que les équipes SDR confient à Nova',
    description: 'Ce qui déclenche chacun, ce que fait Nova et ce qui revient à vos commerciaux.',
    items: [
      {
        title: 'Relancer sans copier-coller',
        text: 'Chaque étape part à l’heure, dans le même fil, pour chaque lead.',
        steps: [
          {
            who: 'trigger',
            text: 'Pas de réponse après le délai que vous avez fixé',
          },
          {
            who: 'nova',
            text: 'Rédige et envoie l’étape suivante avec « Re : »',
          },
          {
            who: 'you',
            text: 'Rien, sauf s’ils répondent',
          },
        ],
      },
      {
        title: 'Trier la boîte de réception',
        text: 'Les réponses routinières sont traitées. Les intéressantes arrivent à une personne.',
        steps: [
          {
            who: 'trigger',
            text: 'Une réponse arrive',
          },
          {
            who: 'nova',
            text: 'La classe, puis la met en attente, la supprime ou répond',
          },
          {
            who: 'you',
            text: 'Prenez en charge les transferts qui demandent du discernement',
          },
        ],
      },
      {
        title: 'Réserver sans allers-retours',
        text: 'Les leads intéressés reçoivent de vrais créneaux pour se rencontrer, dans le même fil.',
        steps: [
          {
            who: 'trigger',
            text: 'Un lead répond oui',
          },
          {
            who: 'nova',
            text: 'Propose des créneaux et réserve dans l’agenda du commercial désigné',
          },
          {
            who: 'you',
            text: 'Préparez l’appel',
          },
        ],
      },
      {
        title: 'Relire par lots, pas un par un',
        text: 'Pendant que la confiance se construit, approuvez des personas entiers d’un coup.',
        steps: [
          {
            who: 'trigger',
            text: 'Des brouillons attendent dans la file d’approbation',
          },
          {
            who: 'nova',
            text: 'Les regroupe et apprend des motifs de rejet',
          },
          {
            who: 'you',
            text: 'Approuvez en masse, modifiez ou rejetez',
          },
        ],
      },
    ],
  },
  recommended: [
    'follow-up-sequences',
    'reply-handling',
    'approvals',
  ],
  quote: {
    text: 'Mon équipe a cessé de vivre dans des tableurs de dates de relance. Ils passent la matinée sur les transferts et les appels, et Nova fait le reste.',
    name: 'Lena Fischer',
    role: 'Responsable SDR, Orbitly',
  },
  faqs: [
    {
      question: 'Nova remplace-t-il mes SDR ?',
      answer: 'Il remplace les parties répétitives du métier : relances, tri des réponses et planification. Vos commerciaux gardent les conversations qui demandent une personne.',
    },
    {
      question: 'Chaque commercial peut-il envoyer depuis sa propre boîte ?',
      answer: 'Oui. Chaque boîte est connectée via Google Workspace, avec son propre plan de montée en charge et son plafond quotidien.',
    },
    {
      question: 'Comment les rendez-vous sont-ils répartis dans l’équipe ?',
      answer: 'Le routage d’agenda décide : à tour de rôle, pondéré, séquentiel, premier créneau disponible ou par propriétaire, avec des plafonds hebdomadaires par personne.',
    },
    {
      question: 'Les responsables peuvent-ils voir ce que chaque commercial et Nova ont fait ?',
      answer: 'Oui. Chaque action figure dans le fil d’activité, et les approbations et les transferts sont liés à la personne qui les a effectués.',
    },
  ],
  cta: {
    title: 'Rendez à vos SDR leurs matinées',
    description: 'Voyez une journée complète de travail de Nova pour une équipe SDR lors de la démo.',
  },
}
