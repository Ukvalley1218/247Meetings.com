// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Pilote automatique : une prospection qui tourne toute seule | 247Meetings',
    description: 'Nova envoie vos premiers e-mails et vos relances, lit chaque réponse et y répond, et prend les rendez-vous dans le bon agenda. Chaque action est consignée.',
  },
  hero: {
    description: 'Lancez une campagne et Nova gère tout le cycle : premier e-mail, relances, lecture des réponses, réponses et prise de rendez-vous. Chaque étape est consignée, et vous décidez de ce qu’il fait seul.',
  },
  problem: {
    title: 'La prospection casse dans les interstices entre les outils',
    description: 'Envoyer, c’est la partie facile. Le pipeline fuit dans la relance que personne n’a envoyée, la réponse que personne n’a lue et les dix e-mails qu’il faut pour fixer un horaire.',
    before: {
      title: 'La prospection à la main',
      points: [
        'Les relances partent en retard, ou jamais',
        'Les réponses intéressées attendent dans la boîte jusqu’au lendemain',
        'Dix e-mails d’aller-retour pour fixer un horaire',
        'Personne ne sait ce qui a été envoyé à qui, ni pourquoi',
      ],
    },
    after: {
      title: 'La prospection en pilote automatique',
      points: [
        'Les relances partent à l’heure, dans le même fil',
        'Chaque réponse est lue, classée et traitée',
        'Les créneaux viennent des vraies disponibilités des agendas',
        'Chaque action de l’agent figure dans un seul fil d’activité',
      ],
    },
  },
  benefitsTitle: 'Un seul agent pour tout le cycle de prospection',
  benefits: [
    {
      eyebrow: 'Envoyer',
      title: 'Premiers e-mails et relances, à l’heure',
      text: 'Nova rédige chaque e-mail à partir du profil de votre entreprise, de votre produit et du persona, puis l’envoie pendant les heures de bureau du prospect. Les relances arrivent dans le même fil « Re: » et s’arrêtent dès qu’on répond.',
      bullets: [
        'Plage d’envoi en semaine, 9:00–17:00 dans le fuseau du prospect',
        'Des plafonds de montée en charge par boîte protègent votre domaine',
        'Arrêt dès la réponse, pour chaque séquence',
      ],
      link: {
        label: 'En savoir plus sur les séquences de relance',
      },
    },
    {
      eyebrow: 'Répondre',
      title: 'Chaque réponse lue, classée et traitée',
      text: 'Chaque réponse reçoit l’un des neuf types, d’intéressé et « pas maintenant » à absence, désinscription et menace juridique. Chaque type déclenche la bonne action : un prospect intéressé n’attend jamais et un désinscrit ne reçoit plus jamais d’e-mail.',
      bullets: [
        'Les réponses intéressées reçoivent des créneaux',
        '« Pas maintenant » est mis en veille puis relancé plus tard',
        'Les désinscriptions sont bloquées immédiatement',
      ],
      link: {
        label: 'En savoir plus sur le traitement des réponses',
      },
    },
    {
      eyebrow: 'Réserver',
      title: 'De « intéressé » au rendez-vous pris',
      text: 'Nova lit les disponibilités dans les Google Calendar de vos commerciaux, propose des créneaux dans sa réponse et réserve celui que choisit le prospect. L’invitation contient un lien Google Meet, et des rappels partent avant l’appel.',
      bullets: [
        'Protection contre les doubles réservations sur chaque agenda',
        'Répartition tournante, pondérée ou au premier disponible',
        'Rappels 24 heures et 1 heure avant, plus relance en cas d’absence',
      ],
      link: {
        label: 'En savoir plus sur la prise de rendez-vous automatique',
      },
    },
    {
      eyebrow: 'Contrôler',
      title: 'Chaque action consignée. Rien de caché.',
      text: 'Pilote automatique ne veut pas dire boîte noire. Chaque e-mail, classement, transfert et réservation apparaît dans le fil d’activité de l’agent, et vous choisissez ce que Nova peut faire sans demander.',
      bullets: [
        'Quatre niveaux d’autonomie, de tout relire au tout automatique',
        'Les menaces juridiques et les demandes d’appel vont à une personne',
        'Mettez n’importe quelle campagne en pause à tout moment',
      ],
      link: {
        label: 'En savoir plus sur les niveaux d’autonomie',
      },
    },
  ],
  steps: {
    title: 'Ce qui se passe après le lancement',
    items: [
      {
        title: 'Vous lancez une campagne',
        text: 'Choisissez des personas, une séquence et un niveau d’autonomie, puis lancez.',
      },
      {
        title: 'Nova envoie',
        text: 'Les premiers e-mails partent pendant les heures de bureau de chaque prospect, dans les limites de vos boîtes.',
      },
      {
        title: 'Nova relance',
        text: 'Selon votre calendrier, dans le même fil, jusqu’à ce qu’on réponde.',
      },
      {
        title: 'Nova lit les réponses',
        text: 'Chaque réponse est classée, puis traitée ou transmise à une personne.',
      },
      {
        title: 'Nova réserve',
        text: 'Des créneaux sont proposés, le rendez-vous est pris et des rappels sont envoyés.',
      },
    ],
  },
  faqs: [
    {
      question: 'Pilote automatique veut-il dire que l’IA envoie sans que je vérifie ?',
      answer: 'Seulement si vous le voulez. Au niveau 1, vous approuvez chaque e-mail avant son envoi. La plupart des équipes commencent là, relisent une semaine de brouillons, puis montent d’un niveau à la fois.',
    },
    {
      question: 'Que se passe-t-il quand une réponse nécessite une personne ?',
      answer: 'Nova la transmet. Les menaces juridiques, les demandes d’appel et les questions de prix hors de votre guide vont dans la file de transferts de votre équipe au lieu de recevoir une réponse automatique.',
    },
    {
      question: 'Puis-je mettre le pilote automatique en pause ?',
      answer: 'Oui. Mettez en pause ou relancez n’importe quelle campagne à tout moment. L’envoi s’arrête aussi de lui-même si votre taux de rebonds ou de plaintes dépasse la limite fixée.',
    },
    {
      question: 'Depuis quelles boîtes Nova envoie-t-il ?',
      answer: 'Depuis vos propres boîtes Google Workspace. Les e-mails partent de votre vrai domaine et les réponses arrivent dans les mêmes fils : les prospects voient une conversation normale avec votre équipe.',
    },
  ],
  cta: {
    title: 'Passez votre prospection en pilote automatique',
    description: 'Regardez Nova mener une campagne de bout en bout, du premier e-mail au rendez-vous pris, dans une démo de 30 minutes.',
  },
}
