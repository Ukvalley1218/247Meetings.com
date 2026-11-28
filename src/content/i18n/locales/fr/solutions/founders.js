// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Outbound pour fondateurs, sans recruter de SDR | 247Meetings',
    description: 'Pour les fondateurs : laissez Nova rédiger, envoyer et relancer vos e-mails à froid, répondre aux réponses et prendre des rendez-vous dans votre agenda, pour que vous n’ayez qu’à venir aux appels.',
  },
  hero: {
    eyebrow: 'Pour les fondateurs',
    description: 'Vous connaissez votre produit mieux que personne, mais vous ne pouvez pas passer chaque matin à rédiger des relances. Nova pilote le outbound de la première e-mail jusqu’au rendez-vous pris. Vous décidez de ce que vous relisez, et vous ne venez qu’aux appels.',
    pains: [
      'Vendre entre le produit et la levée de fonds',
      'Les relances s’oublient quand la semaine se charge',
      'Recruter un SDR ressemble à un gros pari',
    ],
  },
  beforeAfter: {
    title: 'La vente menée par le fondateur, sans les tâches répétitives',
    description: 'Les premiers clients viennent des conversations avec les fondateurs. Obtenir ces conversations ne devrait pas dévorer votre semaine.',
    before: {
      title: 'Le outbound mené par le fondateur aujourd’hui',
      points: [
        'La prospection coincée entre tout le reste',
        'Des relances oubliées quand une version prend du retard',
        'Des réponses traitées tard le soir',
        'Recruter un SDR avant d’avoir prouvé le outbound',
      ],
    },
    after: {
      title: 'Outbound mené par le fondateur avec Nova',
      points: [
        'Des e-mails rédigés à partir de votre description du produit',
        'Des relances envoyées à temps, arrêtées à la réponse',
        'Des réponses traitées et des rendez-vous pris pendant que vous travaillez',
        'Prouvez d’abord le outbound, puis décidez des effectifs',
      ],
    },
  },
  workflows: {
    title: 'Quatre parcours que les fondateurs confient à Nova',
    description: 'Ce qui déclenche chacun, ce que fait Nova et ce qui vous revient.',
    items: [
      {
        title: 'Transformez votre pitch en campagne',
        text: 'Décrivez une fois votre entreprise, votre produit et votre acheteur. Nova rédige les e-mails.',
        steps: [
          {
            who: 'trigger',
            text: 'Vous remplissez votre profil, votre produit et un persona',
          },
          {
            who: 'nova',
            text: 'Rédige les premiers e-mails de chaque lead dans votre ton',
          },
          {
            who: 'you',
            text: 'Approuvez les premiers e-mails pendant que vous gagnez la confiance',
          },
        ],
      },
      {
        title: 'N’oubliez jamais une relance',
        text: 'La relance est là où arrive la plupart des rendez-vous, et ce qui glisse en premier.',
        steps: [
          {
            who: 'trigger',
            text: 'Pas de réponse après le délai que vous avez fixé',
          },
          {
            who: 'nova',
            text: 'Envoie l’étape suivante dans le même fil',
          },
          {
            who: 'you',
            text: 'Rien. Elle s’arrête d’elle-même à la réponse',
          },
        ],
      },
      {
        title: 'Prenez des appels pendant que vous êtes concentré',
        text: 'Les leads intéressés reçoivent des créneaux en quelques minutes, et non quand vous consultez enfin vos e-mails.',
        steps: [
          {
            who: 'trigger',
            text: 'Un lead répond « ça semble intéressant »',
          },
          {
            who: 'nova',
            text: 'Propose des créneaux de votre agenda et en réserve un',
          },
          {
            who: 'you',
            text: 'Rejoignez l’appel Google Meet',
          },
        ],
      },
      {
        title: 'Gardez les conversations qui ont besoin de vous',
        text: 'Certaines réponses méritent le fondateur. Nova sait lesquelles.',
        steps: [
          {
            who: 'trigger',
            text: 'Un lead demande un appel ou un tarif spécial',
          },
          {
            who: 'nova',
            text: 'Met le fil en pause et vous le transmet',
          },
          {
            who: 'you',
            text: 'Répondez personnellement, avec tout le contexte',
          },
        ],
      },
    ],
  },
  recommended: [
    'autopilot',
    'autonomy-levels',
    'auto-booking',
  ],
  quote: {
    text: 'Je bloquais deux heures par jour pour le outbound. Maintenant, je relis les premiers e-mails de Nova autour d’un café, et les rendez-vous apparaissent simplement dans mon agenda.',
    name: 'Daniel Okafor',
    role: 'Fondateur, Ledgerline',
  },
  faqs: [
    {
      question: 'Ai-je besoin d’un profil commercial pour l’utiliser ?',
      answer: 'Non. Vous décrivez votre entreprise, votre produit et vos acheteurs en termes simples. Nova en fait des e-mails, que vous pouvez approuver avant l’envoi.',
    },
    {
      question: 'Est-ce moins cher que de recruter un SDR ?',
      answer: 'Cela dépend de votre forfait et de votre marché. Cela prend en charge le travail répétitif d’un SDR : relances, réponses et planification. Consultez notre comparatif avec le recrutement d’un SDR pour les compromis.',
    },
    {
      question: 'Puis-je commencer avec ma seule boîte ?',
      answer: 'Oui. Connectez votre boîte Google Workspace ; elle démarre avec un plan de montée en charge pour protéger votre domaine.',
    },
    {
      question: 'Que se passe-t-il si un prospect veut me parler directement ?',
      answer: 'Les demandes d’appel vous sont transmises au lieu de recevoir une réponse automatique, avec tout le fil joint.',
    },
  ],
  cta: {
    title: 'Retrouvez vos matinées',
    description: 'Voyez Nova piloter le outbound pour une entreprise comme la vôtre lors d’une démo de 30 minutes.',
  },
}
