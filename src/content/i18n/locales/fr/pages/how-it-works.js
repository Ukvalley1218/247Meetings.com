// DRAFT translation by Claude — needs native-speaker review before launch.
export const howItWorksPage = {
  breadcrumb: {
    product: 'Produit',
    self: 'Comment ça marche',
  },
  actions: {
    setup: 'Commencer par la configuration',
  },
  faqTitle: 'Questions pour bien démarrer',
  meta: {
    title: 'Comment fonctionne la prospection par e-mail avec l’IA, étape par étape | 247Meetings',
    description: 'De la connexion à Google Workspace au rendez-vous pris : comment 247Meetings configure, lance et gère votre prospection, et où vous gardez le contrôle.',
  },
  hero: {
    title: 'Comment fonctionne 247Meetings, étape par étape',
    description: 'Vous configurez tout une seule fois. Ensuite, Nova assure le travail quotidien de la prospection et vous intervenez où vous le souhaitez. Voici exactement ce qui se passe, dans l’ordre.',
  },
  setup: {
    eyebrow: 'Partie 1 · Configuration',
    title: 'Avant le premier e-mail',
    description: 'Quatre choses à faire une seule fois. Notre équipe peut les faire avec vous pendant l’onboarding.',
    dialOf: 'sur {n} · à configurer une fois',
    visuals: {
      example: 'Exemple',
      connect: {
        title: 'Connexion à Google Workspace',
        scopes: [
          'Envoyer des e-mails au nom de votre équipe',
          'Lire les réponses dans les mêmes fils',
          'Voir les disponibilités des agendas',
          'Créer des événements d’agenda',
        ],
      },
      domain: {
        title: 'Santé du domaine · yourcompany.com',
        blacklists: 'Listes noires',
        pass: 'OK',
        clear: 'RAS',
        ramp: 'Montée en charge de la boîte',
        week: 'Semaine 1 sur 4',
      },
      persona: {
        title: 'Les personas pour qui Nova écrit',
        pain: 'Problème :',
        tone: 'Ton :',
        items: [
          {
            name: 'DAF',
            pain: 'La clôture mensuelle prend trop de temps',
            tone: 'Direct',
          },
          {
            name: 'Directeur des opérations',
            pain: 'Le travail manuel ralentit l’équipe',
            tone: 'Pratique',
          },
          {
            name: 'Fondateur',
            pain: 'Pas le temps pour la prospection',
            tone: 'Bref',
          },
        ],
      },
      import: {
        title: 'leads.csv · vérification',
        mapped: 'Colonnes associées : e-mail, prénom, entreprise, poste',
        funnel: [
          'Lignes importées',
          'Adresses e-mail valides',
          'Hors liste d’exclusion',
          'Prêts à être contactés',
        ],
      },
    },
    items: [
      {
        label: 'Étape 1',
        title: 'Connectez Google Workspace',
        text: 'Autorisez 247Meetings par délégation à l’échelle du domaine. Nova envoie alors depuis vos propres boîtes, lit les réponses dans les mêmes fils et réserve dans Google Calendar.',
        bullets: [
          'Envoyer et lire des e-mails au nom de votre équipe',
          'Réserver dans les agendas de vos commerciaux',
          'Quatre autorisations limitées',
        ],
        link: {
          label: 'À propos de la connexion Google Workspace',
        },
      },
      {
        label: 'Étape 2',
        title: 'Vérifiez votre domaine',
        text: 'Nova vérifie vos enregistrements SPF, DKIM et DMARC ainsi que votre domaine de suivi, et chaque boîte démarre avec un plan de montée en charge.',
        bullets: [
          'Vérifications DNS et listes noires',
          'Courbe de montée en charge par boîte',
          'Limites de rebonds et de plaintes définies',
        ],
        link: {
          label: 'À propos des garde-fous de délivrabilité',
        },
      },
      {
        label: 'Étape 3',
        title: 'Décrivez ce que vous vendez',
        text: 'Renseignez le profil de votre entreprise, vos produits et les personas à qui vous vendez. Chaque e-mail rédigé par Nova part de là.',
        bullets: [
          'Profil d’entreprise et produits',
          'Personas avec problèmes et ton',
          'Personas suggérés par l’IA',
        ],
        link: {
          label: 'À propos de l’ICP et des personas',
        },
      },
      {
        label: 'Étape 4',
        title: 'Importez vos prospects',
        text: 'Téléversez un CSV, confirmez la correspondance des colonnes et laissez la vérification retirer les adresses invalides et exclues.',
        bullets: [
          'Correspondance avec indice de confiance',
          'Entonnoir de vérification',
          'Liste d’exclusion appliquée',
        ],
        link: {
          label: 'À propos de l’import de prospects',
        },
      },
    ],
  },
  launch: {
    eyebrow: 'Partie 2 · Lancement',
    title: 'Créez une campagne et choisissez votre niveau de contrôle',
    rows: [
      {
        eyebrow: 'Créateur de campagnes',
        title: 'Quatre étapes vers une campagne active',
        text: 'Choisissez des personas et des listes de prospects, une séquence, réglez le suivi, puis relisez le récapitulatif et lancez.',
        bullets: [
          'Séquences intégrées ou personnalisées',
          'Suivi sur votre propre domaine',
          'Relecture avant le lancement',
        ],
        link: {
          label: 'À propos du créateur de campagnes',
        },
      },
      {
        eyebrow: 'Niveau d’autonomie',
        title: 'Décidez de ce que Nova fait seul',
        text: 'Commencez au niveau 1 et approuvez chaque e-mail. Montez à mesure que les brouillons gagnent votre confiance, jusqu’au pilote automatique complet.',
        bullets: [
          'Quatre niveaux',
          'Modifiable à tout moment',
          'Transfert à une personne à chaque niveau',
        ],
        link: {
          label: 'À propos des niveaux d’autonomie',
        },
      },
    ],
  },
  lifecycle: {
    eyebrow: 'Partie 3 · Au quotidien',
    title: 'Un prospect, du premier e-mail au rendez-vous',
    description: 'Un exemple de ce que fait Nova pour un seul prospect. Dana est fictive ; les étapes sont réelles.',
    items: [
      {
        label: 'Jour 0 · 09:42, son heure',
        title: 'Premier e-mail envoyé',
        text: 'Rédigé pour le persona de Dana et envoyé pendant ses heures de bureau, dans la limite quotidienne de la boîte.',
      },
      {
        label: 'Jour 3',
        title: 'Relance dans le même fil',
        text: 'Toujours pas de réponse : l’étape suivante part en « Re: » avec un nouvel angle.',
      },
      {
        label: 'Jour 5 · 10:36',
        title: 'Dana répond : « Ça semble pertinent. On peut en parler la semaine prochaine ? »',
        text: 'Nova classe la réponse comme intéressée et annule les relances restantes.',
      },
      {
        label: 'Jour 5 · 10:39',
        title: 'Trois créneaux proposés',
        text: 'Les créneaux libres viennent du Google Calendar du commercial attribué et partent dans le même fil.',
      },
      {
        label: 'Jour 5 · 11:02',
        title: 'Rendez-vous pris',
        text: 'Dana choisit mardi. L’invitation part avec un lien Google Meet, protégée contre les doubles réservations.',
      },
      {
        label: 'Jour 9 et jour 10',
        title: 'Rappels envoyés',
        text: 'Rappels 24 heures et 1 heure avant l’appel. Si Dana ne se présente pas, Nova relance pour reprogrammer.',
      },
    ],
  },
  yourRole: {
    eyebrow: 'Partie 4 · Votre rôle',
    title: 'Là où vous intervenez',
    description: 'Nova fait le travail répétitif. Ceci reste entre vos mains.',
    items: [
      {
        title: 'Relisez les brouillons au début',
        text: 'Aux niveaux 1 et 2, approuvez, modifiez ou rejetez les brouillons. Vos retours façonnent les suivants.',
        link: 'À propos des approbations',
      },
      {
        title: 'Gérez les transferts',
        text: 'Menaces juridiques, demandes d’appel et tarifs hors de votre guide arrivent dans votre file.',
        link: 'À propos du transfert à une personne',
      },
      {
        title: 'Menez les rendez-vous',
        text: 'Nova les obtient. Votre équipe les remporte. Suivez les résultats dans le tableau de bord.',
        link: 'À propos de l’analytique',
      },
    ],
  },
  faqs: [
    {
      question: 'De quoi ai-je besoin avant de commencer ?',
      answer: 'Google Workspace pour votre domaine d’envoi, un accès à vos paramètres DNS, une description de ce que vous vendez et une liste de prospects.',
    },
    {
      question: 'Quand Nova envoie-t-il les e-mails ?',
      answer: 'En semaine, entre 9:00 et 17:00 dans le fuseau horaire de chaque prospect, avec un espacement naturel entre les envois.',
    },
    {
      question: 'Et si je veux tout arrêter ?',
      answer: 'Mettez n’importe quelle campagne en pause à tout moment. Le frein automatique arrête aussi tous les envois de lui-même si le taux de rebonds ou de plaintes dépasse vos limites.',
    },
    {
      question: 'Votre équipe peut-elle aider à la configuration ?',
      answer: 'Oui. Réservez une démo et nous vous guiderons pour connecter Workspace, vérifier votre domaine et créer votre première campagne.',
    },
  ],
  cta: {
    title: 'Prêt à le voir avec vos propres prospects ?',
    description: 'Réservez une démo et nous ferons les premières étapes avec vous.',
  },
}
