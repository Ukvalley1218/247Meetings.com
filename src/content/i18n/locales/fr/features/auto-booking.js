// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Prise de rendez-vous automatique à partir des réponses | 247Meetings',
    description: 'Nova propose de vrais créneaux libres dans sa réponse et réserve le rendez-vous avec un lien Google Meet, une protection contre les doubles réservations et des rappels.',
  },
  hero: {
    description: 'Quand un prospect dit oui, Nova répond avec des horaires où votre commercial est vraiment libre, réserve celui qu’il choisit et envoie une invitation Google Meet. Pas de lien de réservation, pas d’allers-retours.',
  },
  problem: {
    title: 'Intéressé ne veut pas dire réservé',
    description: 'Chaque e-mail passé à fixer un horaire est une occasion pour un prospect intéressé de refroidir.',
    before: {
      title: 'La planification à la main',
      points: [
        'Cinq e-mails pour fixer un horaire',
        'Des créneaux proposés qui ne sont plus libres',
        'Des invitations envoyées sans lien vidéo',
        'Pas de rappel, alors le prospect oublie',
      ],
    },
    after: {
      title: 'La réservation avec Nova',
      points: [
        'Des créneaux dès la première réponse',
        'De vraies disponibilités, avec protection contre les doubles réservations',
        'Un lien Google Meet dans chaque invitation',
        'Des rappels 24 heures et 1 heure avant',
      ],
    },
  },
  benefitsTitle: 'De la réponse à l’invitation d’agenda',
  benefits: [
    {
      eyebrow: 'Réserver',
      title: 'Réservé dans le bon agenda',
      text: 'Les créneaux libres viennent des Google Calendar de vos commerciaux. Quand le prospect en choisit un, le rendez-vous est réservé avec un lien Google Meet et le créneau est protégé contre les doubles réservations.',
      bullets: [
        'Vraies disponibilités Google Calendar',
        'Protection contre les doubles réservations',
        'Lien Google Meet inclus',
      ],
    },
    {
      eyebrow: 'Répartir',
      title: 'Le bon commercial, à chaque fois',
      text: 'La répartition décide de quel agenda viennent les créneaux : tour à tour, pondérée, séquentielle, au premier disponible ou par responsable.',
      bullets: [
        'Plusieurs modes de répartition',
        'Plafonds hebdomadaires par commercial',
        'Réglé par campagne',
      ],
      link: {
        label: 'En savoir plus sur la répartition des agendas',
      },
    },
    {
      eyebrow: 'Présence',
      title: 'Rappels et relance après absence',
      text: 'Nova envoie des rappels 24 heures et 1 heure avant le rendez-vous. Si le prospect ne vient pas, Nova le relance pour reprogrammer.',
      bullets: [
        'Rappel 24 heures avant',
        'Rappel 1 heure avant',
        'Relance après absence',
      ],
    },
  ],
  steps: {
    title: 'Comment un rendez-vous est pris',
    items: [
      {
        title: 'Le prospect dit oui',
        text: 'La réponse est classée comme intéressée.',
      },
      {
        title: 'Créneaux trouvés',
        text: 'Les disponibilités sont lues dans l’agenda du commercial attribué.',
      },
      {
        title: 'Créneaux proposés',
        text: 'Nova répond dans le même fil.',
      },
      {
        title: 'Le prospect choisit',
        text: 'Le rendez-vous est réservé avec un lien Meet.',
      },
      {
        title: 'Rappels',
        text: 'Envoyés 24 heures et 1 heure avant.',
      },
    ],
  },
  faqs: [
    {
      question: 'Les prospects doivent-ils utiliser un lien de réservation ?',
      answer: 'Non. Nova propose des horaires dans une réponse e-mail normale, et le prospect répond simplement avec celui qui lui convient. Une page de réservation publique en libre-service est prévue.',
    },
    {
      question: 'Quels agendas sont pris en charge ?',
      answer: 'Google Calendar, via votre connexion Google Workspace.',
    },
    {
      question: 'Et si le créneau est pris avant la réponse du prospect ?',
      answer: 'La protection contre les doubles réservations revérifie l’agenda avant de réserver : un créneau pris n’est jamais réservé deux fois.',
    },
    {
      question: 'Que se passe-t-il si un rendez-vous est annulé dans Google Calendar ?',
      answer: 'La synchronisation des annulations faites directement dans l’agenda est prévue. Pour l’instant, mettez à jour le statut de la réservation dans 247Meetings.',
    },
  ],
  cta: {
    title: 'Laissez Nova gérer les agendas',
    description: 'Répondez « intéressé » à un e-mail test pendant la démo et recevez une vraie invitation.',
  },
}
