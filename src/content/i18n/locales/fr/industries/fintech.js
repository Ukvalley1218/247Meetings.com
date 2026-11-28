// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold e-mail pour les entreprises fintech | 247Meetings',
    description:
      'Prospection pour la fintech : e-mails prudents et sans promesses risquées pour les responsables financiers, relecture avant envoi et rendez-vous placés directement dans les agendas de votre équipe commerciale.',
  },
  hero: {
    eyebrow: 'Pour la fintech',
    title: 'Prospection pour la fintech, avec des affirmations que vous pouvez assumer',
    description:
      'Les acheteurs financiers sont sceptiques et les affirmations réglementées demandent de la rigueur. Nova rédige des e-mails clairs aux responsables financiers, et les niveaux d’approbation permettent à votre équipe de relire chaque mot avant l’envoi.',
    pains: ['Chaque affirmation doit être validée par la conformité', 'Les DAF ignorent le discours marketing', 'Des cycles d’achat longs, à plusieurs interlocuteurs'],
  },
  personas: {
    title: 'Deux acheteurs qu’une entreprise fintech peut viser',
    description: 'Personas d’exemple pour une entreprise qui vend un logiciel de gestion des opérations financières.',
    items: [
      {
        title: 'Directeur financier',
        company: 'Fintech ou scale-up, de 50 à 500 collaborateurs',
        pain: 'Une clôture mensuelle lente et des validations relancées par e-mail.',
        tone: 'Direct et axé sur les chiffres. Sans effet d’annonce ni exagération.',
        angle: 'Des jours gagnés à la clôture, expliqués concrètement.',
      },
      {
        title: 'Contrôleur financier',
        company: 'Entreprise de taille intermédiaire qui prépare un audit',
        pain: 'La préparation de l’audit repose sur des tableurs et la mémoire.',
        tone: 'Précis et prudent. L’exactitude compte plus que l’enthousiasme.',
        angle: 'Une piste d’audit claire pour chaque validation.',
      },
    ],
  },
  thread: {
    title: 'Un exemple d’échange pour la fintech',
    description: 'Rédigé par Nova pour le persona Directeur financier et validé au niveau d’autonomie 1. Les noms sont fictifs.',
    subject: 'Clôture mensuelle dans une fintech de 200 personnes',
    email: {
      from: 'Sam chez Closeflow',
      to: 'Dana R., directrice financière',
      body: [
        'Bonjour Dana,',
        'La plupart des équipes financières de votre taille courent encore après les validations par e-mail la dernière semaine du mois. Closeflow regroupe chaque validation dans une seule file, avec une piste d’audit complète.',
        'Un coup d’œil de 20 minutes la semaine prochaine vous semblerait-il utile ?',
        'Sam',
      ],
    },
    reply: { from: 'Dana R.', body: 'Cela semble pertinent. Pourrait-on en parler la semaine prochaine ? Notre contrôleur devrait aussi participer.' },
    nova: {
      from: 'Sam chez Closeflow',
      body: ['Avec plaisir, Dana. Ces créneaux conviennent à Sam la semaine prochaine (votre fuseau horaire), et vous pouvez ajouter votre contrôleur à l’invitation :'],
      slots: ['Mar. 10:00', 'Mer. 14:30', 'Jeu. 11:00'],
      close: 'Choisissez-en un et je vous envoie une invitation Google Meet.',
    },
    outcome: 'Classé comme Intéressé · rendez-vous réservé mardi 10:00 avec Sam · lien Google Meet envoyé',
    notes: [
      { title: 'Aucune promesse', text: 'Il décrit ce que fait le produit, sans économies ni rendements garantis.' },
      { title: 'Relu au préalable', text: 'Au niveau 1, l’équipe a validé l’e-mail avant l’envoi.' },
      { title: 'Prend en compte le groupe d’achat', text: 'Nova a facilité l’ajout du contrôleur à l’invitation.' },
      { title: 'Langage clair', text: 'Les responsables financiers font confiance aux faits précis, pas aux adjectifs.' },
    ],
  },
  plays: {
    title: 'Trois approches qui fonctionnent dans la fintech',
    items: [
      { title: 'Tout relire au début', text: 'Lancez les nouvelles campagnes au niveau 1 pour que la conformité valide chaque e-mail.' },
      { title: 'Sujets à éviter, par écrit', text: 'Inscrivez les affirmations et formulations interdites dans le persona pour que Nova ne les utilise jamais.' },
      { title: 'Plusieurs interlocuteurs', text: 'Atteignez le responsable financier et le contrôleur avec des personas et des campagnes distincts.' },
    ],
  },
  compliance: {
    title: 'Points de conformité pour la prospection fintech',
    points: [
      'Évitez les promesses de rendement, d’économies ou de résultats réglementaires ; décrivez ce que fait le produit.',
      'Certains pays appliquent des règles de promotion financière aux messages marketing. Vérifiez auprès de votre équipe conformité.',
      'Ne laissez pas entendre qu’un régulateur approuve ou recommande le produit.',
      'Utilisez le niveau d’autonomie 1 pour que chaque e-mail puisse être relu avant envoi.',
    ],
    note: 'Informations générales, ne constituant pas un conseil juridique ou réglementaire.',
  },
  faqs: [
    { question: 'Notre équipe conformité peut-elle valider chaque e-mail ?', answer: 'Oui. Au niveau d’autonomie 1, chaque e-mail attend dans la file de validation, et les motifs de refus améliorent les brouillons suivants.' },
    { question: 'Peut-on empêcher Nova d’utiliser certains mots ?', answer: 'Oui. Listez dans chaque persona les sujets et formulations à éviter, et Nova les respecte.' },
    { question: 'Nos données restent-elles séparées ?', answer: 'Oui. Votre espace de travail, vos boîtes et vos prospects n’appartiennent qu’à votre organisation. Consultez notre page sécurité pour le détail.' },
  ],
  cta: { title: 'Une prospection que votre équipe conformité peut valider', description: 'Découvrez lors d’une démo le circuit de validation pour une prospection réglementée.' },
}
