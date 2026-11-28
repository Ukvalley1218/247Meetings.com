// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Importer, associer et vérifier des leads d’e-mailing à froid | 247Meetings',
    description: 'Un import CSV en trois étapes : téléverser, associer les colonnes avec des scores de confiance, puis vérifier. Seuls les leads propres et non supprimés atteignent vos campagnes.',
  },
  hero: {
    description: 'Téléversez un CSV, vérifiez l’association des colonnes que suggère Nova et regardez l’entonnoir de vérification retirer les adresses erronées et supprimées avant le moindre envoi.',
  },
  problem: {
    title: 'Les listes médiocres brûlent de bons domaines',
    description: 'Chaque adresse invalide qui rebondit pèse sur votre réputation d’expéditeur. Un nettoyage de liste doit avoir lieu avant le premier envoi, pas après.',
    before: {
      title: 'Importer les leads à la main',
      points: [
        'Colonnes mal associées, donc les noms atterrissent dans le mauvais champ',
        'Fautes de frappe et adresses inactives envoyées directement',
        'Des personnes désabonnées reçoivent à nouveau un e-mail',
        'Personne ne sait combien de lignes étaient exploitables',
      ],
    },
    after: {
      title: 'Importer avec 247Meetings',
      points: [
        'Association suggérée avec un score de confiance par colonne',
        'Adresses invalides ou non délivrables filtrées',
        'E-mails et domaines supprimés retirés automatiquement',
        'Un entonnoir montre exactement ce qui a passé',
      ],
    },
  },
  benefitsTitle: 'Des leads propres en trois étapes',
  benefits: [
    {
      eyebrow: 'Associer',
      title: 'Une association de colonnes en laquelle vous pouvez avoir confiance',
      text: 'Nova suggère comment chaque colonne de votre fichier correspond aux champs des leads, avec un score de confiance. Les correspondances peu fiables sont signalées pour que vous les vérifiiez.',
      bullets: [
        'Association suggérée par colonne',
        'Scores de confiance',
        'Correspondances peu fiables signalées',
      ],
    },
    {
      eyebrow: 'Vérifier',
      title: 'Un entonnoir, pas une boîte noire',
      text: 'Après l’association, les leads passent par la vérification : format valide, délivrabilité et votre liste de suppression. Vous voyez combien de lignes survivent à chaque étape.',
      bullets: [
        'Contrôles de format et de délivrabilité',
        'Liste de suppression appliquée',
        'Décomptes à chaque étape',
      ],
      link: {
        label: 'En savoir plus sur la conformité et la suppression',
      },
    },
    {
      eyebrow: 'Utiliser',
      title: 'Des listes prêtes pour les campagnes',
      text: 'Les leads importés sont enregistrés sous forme de listes que vous pouvez cibler depuis le constructeur de campagnes. Des fournisseurs de données comme Apollo et ZoomInfo figurent au catalogue, et la récupération directe arrive bientôt.',
      bullets: [
        'Listes de leads réutilisables',
        'Cibler les listes par persona',
        'Récupération auprès des fournisseurs bientôt disponible',
      ],
      link: {
        label: 'En savoir plus sur le constructeur de campagnes',
      },
    },
  ],
  steps: {
    title: 'L’assistant d’import',
    items: [
      {
        title: 'Téléverser',
        text: 'Associer',
      },
      {
        title: 'Vérifier',
        text: 'Enregistrer',
      },
      {
        title: 'Déposez un export CSV de n’importe quel outil.',
        text: 'Confirmez l’association de colonnes suggérée.',
      },
      {
        title: 'Les adresses erronées et supprimées sont retirées.',
        text: 'Utilisez la liste dans n’importe quelle campagne.',
      },
    ],
  },
  faqs: [
    {
      question: 'Quels formats de fichier puis-je importer ?',
      answer: 'Des fichiers CSV. La plupart des CRM et des outils de données de leads peuvent exporter en CSV.',
    },
    {
      question: 'Que deviennent les leads qui échouent à la vérification ?',
      answer: 'Ils restent exclus de vos campagnes. L’entonnoir indique combien ont été retirés à chaque étape.',
    },
    {
      question: 'Puis-je récupérer des leads directement depuis Apollo ou ZoomInfo ?',
      answer: 'Des fournisseurs comme Apollo, ZoomInfo, Lusha, Hunter, Clearbit, Cognism et Seamless figurent au catalogue. La récupération directe arrive bientôt ; en attendant, exportez un CSV et importez-le.',
    },
    {
      question: 'Une personne désabonnée sera-t-elle réimportée ?',
      answer: 'Non. Les imports vérifient votre liste de suppression, y compris les domaines entiers bloqués, et ignorent ces contacts.',
    },
  ],
  cta: {
    title: 'Apportez votre liste à la démo',
    description: 'Nous l’importerons avec vous et vous montrerons ce qui passe la vérification.',
  },
}
