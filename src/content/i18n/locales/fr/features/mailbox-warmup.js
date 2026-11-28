// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Préchauffage des boîtes mail et plans de montée en charge | 247Meetings',
    description: 'Les courbes de montée en charge augmentent progressivement le plafond quotidien de chaque boîte mail, avec des états de santé et une pause automatique pour protéger votre réputation d’expéditeur.',
  },
  hero: {
    description: 'Une nouvelle boîte qui envoie des centaines d’e-mails le premier jour ressemble à du spam. Nova fait monter chaque boîte selon une courbe, surveille sa santé et la met en pause en cas de problème.',
  },
  problem: {
    title: 'La réputation d’expéditeur se gagne lentement',
    description: 'Les fournisseurs de messagerie font confiance aux boîtes dont le volume augmente progressivement et qui reçoivent des interactions au fil du temps.',
    before: {
      title: 'Sans montée en charge',
      points: [
        'Volume complet dès le premier jour',
        'Un même plafond pour toutes les boîtes, anciennes ou nouvelles',
        'Les problèmes sont découverts après les dégâts',
        'La santé des boîtes suivie dans un tableur',
      ],
    },
    after: {
      title: 'Avec des plans de montée en charge',
      points: [
        'Plafonds quotidiens qui suivent une courbe',
        'Un plafond par boîte',
        'Boîtes mises en pause automatiquement en cas d’anomalie',
        'États de santé visibles d’un coup d’œil',
      ],
    },
  },
  benefitsTitle: 'Augmenter le volume sans augmenter le risque',
  benefits: [
    {
      eyebrow: 'Courbes',
      title: 'Modèles de montée en charge',
      text: 'Choisissez une courbe de montée en charge pour chaque boîte. Son plafond quotidien augmente étape par étape au fil des semaines, et les campagnes ne le dépassent jamais.',
      bullets: [
        'Modèles de montée en charge',
        'Plafond quotidien par boîte',
        'Les campagnes respectent le plafond',
      ],
    },
    {
      eyebrow: 'Santé',
      title: 'Connaître l’état de chaque boîte',
      text: 'Chaque boîte indique si elle monte en charge, si elle est saine ou en pause. Les contrôles DNS et de listes noires portent sur le domaine d’envoi associé.',
      bullets: [
        'États : montée en charge, saine et en pause',
        'Contrôles DNS',
        'Contrôles de listes noires',
      ],
      link: {
        label: 'En savoir plus sur les garde-fous de délivrabilité',
      },
    },
    {
      eyebrow: 'Pause automatique',
      title: 'Mise en pause avant que la situation ne s’aggrave',
      text: 'Si le taux de rebonds ou de plaintes d’une boîte augmente brusquement, elle est mise en pause automatiquement et un incident est ouvert, pendant que vos autres boîtes continuent d’envoyer.',
      bullets: [
        'Pause automatique par boîte',
        'Incident avec chronologie',
        'Les autres boîtes ne sont pas affectées',
      ],
      link: {
        label: 'En savoir plus sur les incidents et le frein automatique',
      },
    },
  ],
  steps: {
    title: 'Une nouvelle boîte, semaine après semaine',
    items: [
      {
        title: 'Connecter',
        text: 'Choisir une courbe',
      },
      {
        title: 'Monter en charge',
        text: 'Pleine vitesse',
      },
      {
        title: 'Ajoutez la boîte depuis votre Google Workspace.',
        text: 'Choisissez un modèle de montée en charge.',
      },
      {
        title: 'Le plafond quotidien augmente étape par étape.',
        text: 'La boîte atteint son volume cible.',
      },
    ],
  },
  faqs: [
    {
      question: 'S’agit-il d’un réseau de préchauffage qui échange des e-mails entre utilisateurs ?',
      answer: 'Non. Nova augmente progressivement votre volume d’envoi réel. Il n’échange aucun faux e-mail avec d’autres boîtes.',
    },
    {
      question: 'Combien de temps dure une montée en charge ?',
      answer: 'Cela dépend de la courbe choisie. Il faut généralement plusieurs semaines avant qu’une nouvelle boîte envoie à plein volume.',
    },
    {
      question: 'Une boîte peut-elle envoyer pendant la montée en charge ?',
      answer: 'Oui, jusqu’à son plafond quotidien. Les campagnes peuvent l’utiliser dès le premier jour, à un volume plus faible.',
    },
    {
      question: 'Que faire avant de connecter un nouveau domaine ?',
      answer: 'Configurez les enregistrements SPF, DKIM et DMARC. Notre vérificateur de délivrabilité gratuit indique ce qui manque.',
    },
  ],
  cta: {
    title: 'Monter en charge du bon pied',
    description: 'Voyez un plan de montée en charge pour vos boîtes pendant la démo.',
  },
}
