// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Rédacteur IA d’e-mails de prospection | 247Meetings',
    description: 'Nova rédige chaque e-mail de prospection à partir de votre entreprise, de votre produit, du persona, du prospect et du fil en cours, puis vérifie les déclencheurs de spam avant l’envoi.',
  },
  hero: {
    description: 'Chaque e-mail rédigé par Nova part de ce que vous lui avez indiqué : votre entreprise, votre produit, le persona, le prospect, l’étape de la séquence et le fil en cours. Il est ensuite vérifié contre les déclencheurs de spam avant tout envoi.',
  },
  problem: {
    title: 'Des e-mails d’IA génériques donnent des résultats génériques',
    description: 'Un modèle avec une variable de prénom n’a rien de personnel, pas plus qu’une IA qui ne connaît rien de votre activité.',
    before: {
      title: 'Les outils de rédaction IA classiques',
      points: [
        'Une seule consigne, le même e-mail pour tous',
        'Aucune idée de ce qui a déjà été dit dans le fil',
        'Des mots ronflants et des tirets qui sentent le robot',
        'Vos corrections sont oubliées la fois suivante',
      ],
    },
    after: {
      title: 'La rédaction avec Nova',
      points: [
        'Rédigé à partir de votre profil, de votre produit et du persona',
        'Tient compte de l’étape de la séquence et des e-mails précédents',
        'Vérifié contre le spam, formulation simple, sans tiret cadratin ni demi-cadratin',
        'Vos corrections et motifs de rejet améliorent les brouillons suivants',
      ],
    },
  },
  benefitsTitle: 'Des e-mails qui sonnent comme votre meilleur commercial',
  benefits: [
    {
      eyebrow: 'Contexte',
      title: 'Six éléments derrière chaque e-mail',
      text: 'Nova combine le profil de votre entreprise, le produit que vous vendez, le persona, les informations sur le prospect, l’étape de la séquence et le fil en cours. Une relance ne répète jamais le premier e-mail.',
      bullets: [
        'Profil d’entreprise et produit',
        'Problèmes et ton du persona',
        'Infos prospect, étape et historique du fil',
      ],
      link: {
        label: 'En savoir plus sur l’ICP et les personas',
      },
    },
    {
      eyebrow: 'Qualité',
      title: 'Vérifié avant de pouvoir partir',
      text: 'Chaque brouillon passe par un contrôle anti-spam qui signale les mots et les tournures à risque. Les réponses gardent l’objet d’origine exact, pour s’afficher en « Re: » dans le même fil chez le prospect.',
      bullets: [
        'Contrôle des déclencheurs de spam sur chaque brouillon',
        'Aucun tiret cadratin ni demi-cadratin',
        'Objet « Re: » exact pour rester dans le fil',
      ],
      link: {
        label: 'En savoir plus sur les garde-fous de délivrabilité',
      },
    },
    {
      eyebrow: 'Apprentissage',
      title: 'S’améliore au fil de vos relectures',
      text: 'Quand vous modifiez un brouillon ou le rejetez avec un motif, Nova en tient compte dans les suivants. Les équipes relisent généralement de près la première semaine, puis beaucoup moins.',
      bullets: [
        'Modifiez avant d’approuver',
        'Rejetez avec un motif',
        'Vos retours façonnent les prochains brouillons',
      ],
      link: {
        label: 'En savoir plus sur les approbations',
      },
    },
  ],
  steps: {
    title: 'Comment naît un brouillon',
    items: [
      {
        title: 'Rassembler le contexte',
        text: 'Profil, produit, persona, prospect, étape et fil.',
      },
      {
        title: 'Rédiger le brouillon',
        text: 'Un e-mail court et simple, dans le ton du persona.',
      },
      {
        title: 'Le vérifier',
        text: 'Contrôle anti-spam, règles de mise en forme et fil de discussion.',
      },
      {
        title: 'Approuver ou envoyer',
        text: 'Mis en file de relecture ou envoyé, selon votre niveau d’autonomie.',
      },
    ],
  },
  faqs: [
    {
      question: 'Puis-je contrôler le ton des e-mails ?',
      answer: 'Oui. Le ton se règle par persona, avec les problèmes à mettre en avant et les sujets à éviter. Modifiez le persona et les brouillons suivants s’adaptent.',
    },
    {
      question: 'Chaque prospect reçoit-il un e-mail différent ?',
      answer: 'Oui. Chaque brouillon utilise les informations du prospect et son étape dans la séquence : deux e-mails ne sont jamais identiques.',
    },
    {
      question: 'Puis-je voir un brouillon avant son envoi ?',
      answer: 'Aux niveaux 1 et 2, les brouillons attendent dans la file d’approbation. Vous pouvez modifier, approuver ou rejeter chacun d’eux.',
    },
    {
      question: 'Dois-je écrire des consignes (prompts) ?',
      answer: 'Non. Nova utilise un grand modèle de langage de premier plan, guidé par le profil de votre entreprise, vos produits, vos personas et les contrôles ci-dessus. Vous remplissez des champs simples ; Nova s’occupe des consignes.',
    },
  ],
  cta: {
    title: 'Voyez Nova écrire pour votre marché',
    description: 'Venez à la démo avec un persona et regardez Nova rédiger pour lui en direct.',
  },
}
