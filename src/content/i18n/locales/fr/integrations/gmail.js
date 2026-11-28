// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Intégration Gmail pour la prospection par e-mail avec IA | 247Meetings',
    description:
      'Nova envoie depuis vos propres boîtes Gmail sous Google Workspace, lit les réponses dans les mêmes fils et conserve chaque échange dans votre dossier Envoyés.',
  },
  hero: {
    description:
      'Nova envoie depuis les vraies boîtes Gmail de votre équipe sous Google Workspace, et non depuis un serveur partagé. Les e-mails restent dans votre dossier Envoyés, les réponses arrivent dans les mêmes fils, et vos prospects voient une conversation normale avec votre équipe.',
    flows: ['E-mails envoyés', 'Réponses reçues', 'Rebonds reçus'],
  },
  rowsTitle: 'Ce que fait Nova avec Gmail',
  rows: [
    {
      eyebrow: 'Envoyer',
      title: 'Envoyé depuis votre boîte, en votre nom',
      text: 'Chaque premier e-mail, relance et réponse part via Gmail, au nom du propriétaire de la boîte. Chaque boîte a son propre plafond de montée en charge et n’envoie qu’aux heures ouvrées du prospect.',
      bullets: ['De vraies boîtes sur votre domaine', 'Plafonds quotidiens par boîte', 'Fils « Re: » exacts'],
      link: { label: 'À propos des séquences de relance', href: '/features/follow-up-sequences' },
    },
    {
      eyebrow: 'Lire',
      title: 'Réponses récupérées dans le fil',
      text: 'Quand un prospect répond, la réponse arrive dans le même fil Gmail. Nova la lit, la classe et agit en conséquence, de la prise de rendez-vous à la suppression d’une désinscription.',
      bullets: ['Neuf types de réponses', 'Rebonds détectés', 'Les relances s’arrêtent à la réponse'],
      link: { label: 'À propos du traitement des réponses', href: '/features/reply-handling' },
    },
  ],
  syncs: {
    title: 'Ce qui circule entre Gmail et 247Meetings',
    columns: ['Données', 'Sens', 'Utilisation'],
    rows: [
      ['E-mails sortants', { text: '247Meetings → Gmail', tone: 'accent' }, 'Premiers e-mails, relances et réponses, envoyés depuis votre boîte et conservés dans Envoyés'],
      ['Réponses', { text: 'Gmail → 247Meetings', tone: 'ok' }, 'Classées par Nova puis traitées : rendez-vous réservé, reporté ou transmis'],
      ['Fil et objet', { text: 'Dans les deux sens', tone: 'neutral' }, 'Garde chaque relance et chaque réponse dans un seul fil « Re: »'],
      ['Rebonds', { text: 'Gmail → 247Meetings', tone: 'ok' }, 'Les adresses en rebond sont supprimées et comptent pour le frein automatique'],
    ],
  },
  setup: {
    title: 'Connecter Gmail en trois étapes',
    steps: [
      { title: 'Autoriser dans Google Admin', text: 'Un administrateur Workspace accorde à 247Meetings la délégation à l’échelle du domaine, avec les permissions listées.' },
      { title: 'Choisir les boîtes', text: 'Sélectionnez les boîtes de l’équipe depuis lesquelles Nova peut envoyer.' },
      { title: 'Lancer la montée en charge', text: 'Chaque boîte démarre sur un calendrier de montée en charge après une vérification DNS.' },
    ],
  },
  permissions: {
    title: 'Les permissions Gmail demandées, et pourquoi',
    description: 'L’accès à Gmail est accordé par la délégation à l’échelle du domaine de Google Workspace. Voici les permissions Gmail concernées.',
    items: [
      {
        name: 'Envoyer des e-mails en votre nom',
        why: 'Pour envoyer les premiers e-mails, les relances et les réponses depuis les boîtes que vous choisissez.',
      },
      {
        name: 'Lire et organiser les e-mails',
        why: 'Pour lire les réponses dans les fils ouverts par Nova et tenir leur statut à jour. Cela n’autorise pas la suppression définitive d’e-mails.',
      },
    ],
    note: 'Les permissions d’agenda et d’annuaire sont expliquées sur la page Google Workspace.',
    noteLink: { label: 'Intégration Google Workspace', href: '/integrations/google-workspace' },
  },
  faqs: [
    {
      question: 'Cela fonctionne-t-il avec une adresse personnelle @gmail.com ?',
      answer: 'Pas encore. Aujourd’hui, 247Meetings nécessite Google Workspace. La prise en charge des comptes Gmail hors Workspace est en cours.',
    },
    {
      question: 'Les e-mails apparaîtront-ils dans mon dossier Envoyés ?',
      answer: 'Oui. Les e-mails partent de votre propre boîte, ils apparaissent donc dans Envoyés comme tout e-mail que vous rédigez.',
    },
    {
      question: 'Puis-je connecter plusieurs boîtes ?',
      answer: 'Oui. Chaque boîte est connectée séparément, avec son propre calendrier de montée en charge et son propre plafond quotidien.',
    },
    {
      question: 'Avec quels e-mails Nova travaille-t-il ?',
      answer: 'Nova travaille avec les fils ouverts par ses campagnes et les réponses qu’ils reçoivent.',
    },
  ],
  cta: { title: 'Vos boîtes, en pilotage automatique', description: 'Connectez une boîte de test avec nous lors d’une démo de 30 minutes.' },
}
