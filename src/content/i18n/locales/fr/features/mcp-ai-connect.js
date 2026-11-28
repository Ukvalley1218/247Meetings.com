// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'MCP pour l’automatisation commerciale (accès anticipé) | 247Meetings',
    description: 'Un serveur MCP prévu permettra aux assistants IA de piloter votre prospection : créer des campagnes, examiner les réponses, approuver les brouillons et prendre des rendez-vous. Rejoignez la liste d’attente.',
  },
  hero: {
    description: 'Nous développons un serveur MCP pour que l’assistant IA que vous utilisez déjà puisse piloter votre prospection : « crée une campagne pour des DAF de la fintech, montre-moi les réponses d’hier, approuve les brouillons ». Il est en accès anticipé, et vous pouvez rejoindre la liste d’attente dès aujourd’hui.',
    secondary: {
      label: 'Rejoindre la liste d’attente',
    },
  },
  problem: {
    title: 'Votre assistant IA ne peut pas encore accéder à votre prospection',
    description: 'Vous demandez à un assistant de préparer une campagne, puis vous recopiez sa réponse à la main dans un autre outil.',
    before: {
      title: 'Aujourd’hui',
      points: [
        'L’assistant écrit, vous copiez et collez',
        'Vérifier les réponses oblige à changer d’application',
        'Les approbations se font sur un écran séparé',
        'Aucun contexte partagé entre les outils',
      ],
    },
    after: {
      title: 'Avec MCP (prévu)',
      points: [
        'Demandez à votre assistant de créer et lancer des campagnes',
        'Demandez quelles réponses nécessitent une personne',
        'Approuvez les brouillons dans la même conversation',
        'Chaque action consignée et encadrée par votre niveau d’autonomie',
      ],
    },
  },
  benefitsTitle: 'Ce pour quoi le serveur MCP est conçu',
  benefits: [
    {
      eyebrow: 'Sécurité',
      title: 'Votre niveau d’autonomie reste applicable',
      text: 'Les outils de lecture, comme la liste des campagnes ou des réponses, sont sûrs par défaut. Les outils d’écriture, comme le lancement d’une campagne ou l’approbation de brouillons, sont encadrés par votre niveau d’autonomie et demandent une confirmation.',
      bullets: [
        'Outils de lecture activés par défaut',
        'Les outils d’écriture demandent une confirmation',
        'Outils réservés aux administrateurs pour le frein et l’autonomie',
      ],
      link: {
        label: 'En savoir plus sur les niveaux d’autonomie',
      },
    },
    {
      eyebrow: 'Audit',
      title: 'Chaque action de l’assistant est consignée',
      text: 'Les actions effectuées via MCP apparaîtront dans le même fil d’activité de l’agent que le reste, pour que vous sachiez toujours ce qu’a fait votre assistant.',
      bullets: [
        'Même fil d’activité',
        'Jetons d’accès limités à l’organisation',
        'Moindres privilèges par conception',
      ],
      link: {
        label: 'En savoir plus sur les analyses',
      },
    },
    {
      eyebrow: 'Accès',
      title: 'Limité à votre organisation',
      text: 'Le serveur doit encapsuler l’API REST existante de 247Meetings avec des jetons limités à l’organisation, pour qu’un assistant ne voie que votre espace de travail et ne fasse que ce que son jeton autorise.',
      bullets: [
        'Encapsule l’API REST existante',
        'Jetons limités à l’organisation',
        'Compatible avec tout client MCP',
      ],
      link: {
        label: 'En savoir plus sur les rôles d’équipe',
      },
    },
  ],
  table: {
    eyebrow: 'Outils prévus',
    title: 'La liste d’outils MCP proposée',
    description: 'Cette liste est une proposition et peut changer avant la sortie.',
    columns: [
      'Outils',
      'Ce qu’ils font',
      'Type',
    ],
    rows: [
      [
        'list_campaigns, get_campaign_stats',
        'Voir les campagnes et leurs résultats',
        {
          text: 'Lecture',
        },
      ],
      [
        'create_campaign, launch_campaign, pause_campaign, resume_campaign',
        'Créer et piloter les campagnes',
        {
          text: 'Écriture',
        },
      ],
      [
        'import_leads, list_leads',
        'Ajouter et parcourir les leads',
        {
          text: 'Lecture / écriture',
        },
      ],
      [
        'list_pending_approvals, approve_draft, edit_draft, reject_draft',
        'Traiter la file d’approbation',
        {
          text: 'Écriture',
        },
      ],
      [
        'list_replies, reclassify_reply, list_handoffs, take_handoff',
        'Examiner les réponses et les transferts',
        {
          text: 'Lecture / écriture',
        },
      ],
      [
        'find_free_slots, book_meeting, list_bookings, update_booking_status',
        'Gérer les rendez-vous',
        {
          text: 'Écriture',
        },
      ],
      [
        'get_dashboard, get_deliverability, list_incidents',
        'Contrôler les performances et la santé',
        {
          text: 'Lecture',
        },
      ],
      [
        'set_autonomy_level, engage_or_release_brake',
        'Modifier les paramètres de sécurité',
        {
          text: 'Administrateur',
        },
      ],
    ],
  },
  steps: {
    title: 'Fonctionnement prévu',
    items: [
      {
        title: 'Connecter',
        text: 'Ajoutez le serveur MCP 247Meetings à votre client IA.',
      },
      {
        title: 'Autoriser',
        text: 'Utilisez un jeton limité à l’organisation.',
      },
      {
        title: 'Demander',
        text: 'Parlez à votre assistant en langage courant.',
      },
      {
        title: 'Confirmer',
        text: 'Les actions d’écriture demandent une confirmation avant de s’exécuter.',
      },
    ],
  },
  waitlist: {
    title: 'Obtenez l’accès anticipé à MCP',
    description: 'Dites-nous quel assistant IA vous utilisez. Nous inviterons les membres de la liste d’attente à mesure que le serveur MCP s’ouvrira.',
  },
  faqs: [
    {
      question: 'Le serveur MCP est-il disponible maintenant ?',
      answer: 'Pas encore. Il est en phase de planification d’accès anticipé. Rejoignez la liste d’attente et nous vous écrirons à son ouverture.',
    },
    {
      question: 'Quels assistants IA fonctionneront avec lui ?',
      answer: 'Tout client compatible avec le Model Context Protocol, y compris Claude, les clients de type ChatGPT et les agents personnalisés.',
    },
    {
      question: 'Un assistant pourrait-il envoyer des e-mails sans mon approbation ?',
      answer: 'Uniquement dans le cadre du niveau d’autonomie que vous avez défini. Les actions d’écriture devraient demander une confirmation, et les paramètres de sécurité sont réservés aux administrateurs.',
    },
    {
      question: 'Quel type de demandes sera-t-il capable de traiter ?',
      answer: 'Par exemple : « Affiche les réponses des dernières 24 h qui nécessitent une personne », « Lance la campagne DAF de la fintech au niveau d’autonomie 2 » ou « Pourquoi mon frein est-il activé ? ».',
    },
  ],
  cta: {
    title: 'Vous voulez MCP plus tôt ? Dites-nous comment vous l’utiliseriez.',
    description: 'Réservez une démo pour voir ce qui fonctionne aujourd’hui et partagez votre cas d’usage MCP avec l’équipe.',
  },
}
