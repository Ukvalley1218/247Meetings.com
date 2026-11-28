// DRAFT translation by Claude — needs native-speaker review before launch.
export const integrationsHubPage = {
  meta: {
    title: 'Intégrations : Gmail, Google Agenda, CRM | 247Meetings',
    description:
      'Connectez 247Meetings à Google Workspace, Gmail, Google Agenda, HubSpot, Salesforce, Pipedrive et aux fournisseurs de données prospects. Filtrez et recherchez chaque intégration.',
  },
  hero: {
    title: 'Intégrations',
    description:
      'Google Workspace assure l’envoi et la prise de rendez-vous. Les CRM et les fournisseurs de données prospects se branchent autour. Filtrez par catégorie ou recherchez votre outil.',
  },
  legend: [
    { text: 'Fonctionne aujourd’hui.' },
    { text: 'Connectez votre compte dès aujourd’hui ; la synchronisation des données est en cours de développement.' },
    { text: 'Référencé dans le catalogue ; importez dès aujourd’hui des exports CSV.' },
  ],
  builders: [
    {
      title: 'API REST',
      text: 'La même API que celle sur laquelle fonctionne le produit, avec des jetons limités à l’organisation.',
      link: 'Lire la documentation de l’API',
    },
    {
      title: 'Serveur MCP',
      text: 'Connectez des assistants IA à votre prospection. En accès anticipé.',
      link: 'Rejoindre la liste d’attente',
      badge: 'Accès anticipé',
    },
  ],
  faqs: [
    {
      question: 'Ai-je besoin de Google Workspace ?',
      answer: 'Aujourd’hui, oui. L’envoi, la lecture des réponses et la prise de rendez-vous passent tous par Google Workspace. La prise en charge des comptes Gmail hors Workspace est en cours.',
    },
    {
      question: 'Que signifie « Connexion · synchro à venir » ?',
      answer: 'Vous pouvez dès maintenant relier votre compte CRM, mais les données n’y circulent pas encore. La synchronisation des envois est en cours de développement.',
    },
    {
      question: 'Puis-je utiliser un outil qui n’est pas listé ?',
      answer: 'Pour les prospects, oui : tout export CSV fonctionne avec l’assistant d’import. Pour les autres outils, dites-nous ce que vous utilisez et nous l’étudierons.',
    },
    {
      question: 'Existe-t-il une API ?',
      answer: 'Oui. Une API REST avec des jetons limités à l’organisation. Un serveur MCP pour les assistants IA est en accès anticipé.',
    },
  ],
  cta: {
    title: 'Vous ne savez pas ce qui convient à votre stack ?',
    description: 'Montrez-nous vos outils lors d’une démo et nous dessinerons la configuration.',
  },
  labels: {
    home: 'Accueil',
    integrations: 'Intégrations',
    connectionEyebrow: 'Carte des connexions',
    connectionTitle: 'Tout ce à quoi Nova se connecte',
    connectionDescription: 'Les lignes pleines sont actives aujourd’hui. Les lignes en tirets se connectent maintenant, la synchronisation arrive. Les lignes pointillées arrivent bientôt.',
    developersEyebrow: 'Pour les développeurs',
    buildTitle: 'Créez votre propre connexion',
    filterLabel: 'Filtrer par catégorie',
    searchLabel: 'Rechercher des intégrations',
    searchPlaceholder: 'Rechercher des intégrations',
    clearSearch: 'Effacer la recherche',
    integrationOne: 'intégration',
    integrationMany: 'intégrations',
    noMatch: 'Aucune intégration ne correspond à « {query} ».',
    csvLead: 'Toute source de prospects qui exporte en CSV fonctionne avec l’',
    importWizard: 'assistant d’import',
    csvOther: 'Pour le reste,',
    tellUs: 'dites-nous ce que vous utilisez',
    dataProviderText: 'Importez dès aujourd’hui les exports de {name}. La récupération directe arrive bientôt.',
    faqTitle: 'Questions sur les intégrations',
  },
}
