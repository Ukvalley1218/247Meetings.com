// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Des relances automatiques qui s’arrêtent dès la réponse | 247Meetings',
    description: 'Séquences intégrées ou personnalisées, avec un délai par étape. Les relances restent dans le fil du premier e-mail et s’arrêtent dès qu’on répond.',
  },
  hero: {
    description: 'La plupart des rendez-vous viennent d’une relance, pas du premier e-mail. Nova envoie chaque étape à l’heure, dans le même fil, et s’arrête à la seconde où le prospect répond.',
  },
  problem: {
    title: 'C’est à la relance que la prospection se gagne ou se perd',
    description: 'La relance manuelle est la première chose qui saute quand la semaine se remplit. Une relance automatique qui ignore les réponses, c’est pire.',
    before: {
      title: 'La relance aujourd’hui',
      points: [
        'Des étapes envoyées avec des jours de retard, ou oubliées',
        'De nouveaux objets qui cassent le fil',
        'Des prospects qui ont répondu reçoivent quand même l’étape suivante',
        'Chaque commercial a son propre rythme',
      ],
    },
    after: {
      title: 'La relance avec Nova',
      points: [
        'Chaque étape part à l’heure',
        'Un objet « Re: » exact garde un seul fil',
        'La séquence s’arrête dès qu’on répond',
        'Un même rythme pour toute l’équipe',
      ],
    },
  },
  benefitsTitle: 'Des relances qui savent s’arrêter',
  benefits: [
    {
      eyebrow: 'Séquences',
      title: 'Intégrées ou sur mesure',
      text: 'Partez d’une méthode de séquence intégrée ou créez la vôtre, avec le nombre d’étapes et les jours entre elles. Chaque étape est rédigée à neuf selon sa place dans la conversation.',
      bullets: [
        'Méthodes de séquence intégrées',
        'Étapes et délais personnalisés',
        'Chaque étape tient compte des précédentes',
      ],
    },
    {
      eyebrow: 'Arrêt à la réponse',
      title: 'Une réponse met fin à la séquence',
      text: 'Quand un prospect répond, les étapes restantes sont annulées et la réponse passe au traitement des réponses de Nova. Les messages d’absence sont aussi gérés, pour ne pas relancer une boîte vide.',
      bullets: [
        'Étapes restantes annulées à la réponse',
        'Absences détectées',
        'La réponse est traitée, pas ignorée',
      ],
      link: {
        label: 'En savoir plus sur le traitement des réponses',
      },
    },
    {
      eyebrow: 'Rythme',
      title: 'Envoyé quand les gens lisent leurs e-mails',
      text: 'Chaque étape part en semaine entre 9:00 et 17:00 dans le fuseau horaire du prospect, avec un léger espacement aléatoire pour éviter les rafales d’envois robotiques.',
      bullets: [
        'Heures de bureau locales du prospect',
        'Espacement naturel entre les envois',
        'Dans le plafond quotidien de chaque boîte',
      ],
      link: {
        label: 'En savoir plus sur le créateur de campagnes',
      },
    },
  ],
  steps: {
    title: 'Comment se déroule une séquence',
    items: [
      {
        title: 'Premier e-mail',
        text: 'Envoyé pendant les heures de bureau du prospect.',
      },
      {
        title: 'Attente',
        text: 'Le délai que vous fixez, en jours.',
      },
      {
        title: 'Relance',
        text: 'Même fil, nouvel angle, seulement sans réponse.',
      },
      {
        title: 'Arrêt ou fin',
        text: 'S’arrête à la réponse, ou après la dernière étape.',
      },
    ],
  },
  faqs: [
    {
      question: 'Combien de relances une séquence doit-elle compter ?',
      answer: 'La plupart des équipes font deux à quatre relances sur deux à trois semaines. Les séquences intégrées partent de là, et vous pouvez les ajuster.',
    },
    {
      question: 'Les relances restent-elles dans le même fil ?',
      answer: 'Oui. Les relances gardent l’objet d’origine exact avec « Re: » : le prospect voit une seule conversation.',
    },
    {
      question: 'Et si le prospect est absent ?',
      answer: 'Les messages d’absence sont reconnus et traités à part, pour relancer le prospect après son retour.',
    },
    {
      question: 'Différentes campagnes peuvent-elles utiliser différentes séquences ?',
      answer: 'Oui. Chaque campagne choisit sa propre séquence et son propre rythme.',
    },
  ],
  cta: {
    title: 'Ne ratez plus jamais une relance',
    description: 'Voyez une séquence complète tourner, puis s’arrêter, pendant la démo.',
  },
}
