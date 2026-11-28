// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Outbound pour RevOps : délivrabilité et données | 247Meetings',
    description: 'Protection des domaines, imports de leads vérifiés, listes de suppression et journal d’audit de chaque action de l’IA. Connexions CRM aujourd’hui, synchronisation d’envoi bientôt.',
  },
  hero: {
    eyebrow: 'Pour RevOps',
    description: 'Vous êtes responsable de la réputation des domaines, des données et des systèmes. 247Meetings vous offre des garde-fous sur chaque boîte, des imports propres, une seule liste de suppression et un historique de tout ce que fait l’IA.',
    pains: [
      'Un pic de rebonds que personne n’a remarqué',
      'Des listes douteuses venant de cinq sources',
      'Des outils que personne ne peut auditer',
    ],
  },
  beforeAfter: {
    title: 'Un outbound que vous pouvez réellement piloter',
    description: 'Quand les outils commerciaux se multiplient, RevOps hérite du risque. Ici, les contrôles sont intégrés.',
    before: {
      title: 'Opérations outbound aujourd’hui',
      points: [
        'Des problèmes de délivrabilité découverts après les dégâts',
        'Des listes de leads importées sans vérification',
        'Des désinscriptions suivies à trois endroits',
        'Aucune trace de ce que les outils ont envoyé ni pourquoi',
      ],
    },
    after: {
      title: 'Opérations outbound avec 247Meetings',
      points: [
        'Frein automatique et pause automatique des boîtes selon vos seuils',
        'Imports vérifiés avant tout e-mail',
        'Une seule liste de suppression, y compris les domaines entiers',
        'Chaque action de l’agent dans un fil d’activité',
      ],
    },
  },
  workflows: {
    title: 'Quatre parcours que RevOps confie à Nova',
    description: 'Ce qui déclenche chacun, ce que fait Nova et ce qui vous revient.',
    items: [
      {
        title: 'Protégez le domaine d’envoi',
        text: 'Les seuils sont appliqués automatiquement, pas par un rapport hebdomadaire.',
        steps: [
          {
            who: 'trigger',
            text: 'Le taux de rebonds ou de plaintes dépasse votre seuil',
          },
          {
            who: 'nova',
            text: 'Met l’envoi en pause et ouvre un incident',
          },
          {
            who: 'you',
            text: 'Corrigez la cause et levez le frein',
          },
        ],
      },
      {
        title: 'Des données propres dès l’entrée',
        text: 'Chaque liste passe les mêmes contrôles, quelle que soit sa source.',
        steps: [
          {
            who: 'trigger',
            text: 'Un commercial téléverse un CSV',
          },
          {
            who: 'nova',
            text: 'Associe les colonnes, vérifie et retire les contacts supprimés',
          },
          {
            who: 'you',
            text: 'Contrôlez les chiffres de l’entonnoir',
          },
        ],
      },
      {
        title: 'Une source unique de vérité pour les désinscriptions',
        text: 'Les désinscriptions par réponse, par clic de désabonnement et par rebond atterrissent toutes dans une seule liste.',
        steps: [
          {
            who: 'trigger',
            text: 'Quelqu’un dit stop, sous quelque forme que ce soit',
          },
          {
            who: 'nova',
            text: 'Supprime l’adresse dans toutes les campagnes',
          },
          {
            who: 'you',
            text: 'Ajoutez des blocages de domaines pour vos clients ou concurrents',
          },
        ],
      },
      {
        title: 'Préparez la synchronisation CRM',
        text: 'Connectez votre CRM dès aujourd’hui pour qu’il soit prêt quand la synchronisation d’envoi sera disponible.',
        steps: [
          {
            who: 'trigger',
            text: 'Vous connectez HubSpot, Salesforce ou Pipedrive',
          },
          {
            who: 'nova',
            text: 'Maintient la connexion prête pour la synchronisation',
          },
          {
            who: 'you',
            text: 'Utilisez le fil d’activité jusqu’à l’activation de la synchronisation',
          },
        ],
      },
    ],
  },
  recommended: [
    'deliverability-guardrails',
    'compliance-suppression',
    'lead-import',
  ],
  quote: {
    text: 'Le frein automatique et le fil d’activité sont la raison pour laquelle l’IT a validé. Je vois chaque action, et l’envoi s’arrête avant qu’une mauvaise liste ne devienne un problème de réputation.',
    name: 'Priya Raman',
    role: 'Responsable RevOps, Brightway Logistics',
  },
  faqs: [
    {
      question: 'Quels enregistrements DNS vérifiez-vous ?',
      answer: 'SPF, DKIM et DMARC pour chaque domaine d’envoi, le CNAME de votre domaine de suivi personnalisé, ainsi que des contrôles de listes noires.',
    },
    {
      question: 'Qui peut modifier les seuils et lever le frein ?',
      answer: 'Seuls les rôles que vous autorisez, généralement les administrateurs. Les modifications sont liées à la personne qui les a faites.',
    },
    {
      question: 'La liste de suppression est-elle partagée entre les équipes ?',
      answer: 'Oui. Une liste par organisation, appliquée à chaque campagne et à chaque import.',
    },
    {
      question: 'Quand la synchronisation d’envoi vers le CRM sera-t-elle disponible ?',
      answer: 'Elle est en développement. Vous pouvez connecter HubSpot, Salesforce ou Pipedrive dès aujourd’hui, et nous vous préviendrons quand la synchronisation sera activée.',
    },
  ],
  cta: {
    title: 'Un outbound que votre équipe opérations peut valider',
    description: 'Passez en revue les garde-fous, les imports et le journal d’audit lors d’une démo.',
  },
}
