// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Conformité et listes de suppression pour l’e-mailing à froid | 247Meetings',
    description: 'Les désinscriptions, les désabonnements et les rebonds sont supprimés automatiquement, avec blocage de domaines via *@domaine, en-têtes List-Unsubscribe et adresse postale en pied de message.',
  },
  hero: {
    description: 'Quand quelqu’un dit stop, il ne vous entend plus jamais. Les désinscriptions, désabonnements et rebonds sont supprimés automatiquement, et chaque e-mail contient les informations de désabonnement qu’attendent les fournisseurs de messagerie.',
  },
  problem: {
    title: 'Ignorer une désinscription coûte plus qu’un lead',
    description: 'Écrire à quelqu’un qui vous a demandé d’arrêter nuit à la confiance, attire les plaintes et peut enfreindre la loi.',
    before: {
      title: 'Les désinscriptions à la main',
      points: [
        'Des réponses « retirez-moi » enfouies dans la boîte de réception',
        'Des listes de suppression qui diffèrent d’un outil à l’autre',
        'Des concurrents et des clients contactés par erreur',
        'Des liens de désabonnement absents de certains e-mails',
      ],
    },
    after: {
      title: 'Avec 247Meetings',
      points: [
        'Les réponses de désinscription sont détectées et supprimées',
        'Une seule liste de suppression pour toutes les campagnes',
        'Domaines entiers bloqués avec *@domaine',
        'Lien et en-tête de désabonnement dans chaque e-mail',
      ],
    },
  },
  benefitsTitle: 'La conformité gérée pour vous',
  benefits: [
    {
      eyebrow: 'Détecter',
      title: 'Les désinscriptions dites en toutes lettres',
      text: 'Les gens cliquent rarement sur désabonner. Ils répondent « retirez-moi de votre liste ». Nova lit ces réponses et supprime l’adresse immédiatement.',
      bullets: [
        'Réponses de désinscription détectées',
        'Clics de désabonnement enregistrés',
        'Rebonds définitifs supprimés',
      ],
      link: {
        label: 'En savoir plus sur la gestion des réponses',
      },
    },
    {
      eyebrow: 'Bloquer',
      title: 'Supprimer des personnes ou des entreprises entières',
      text: 'Ajoutez des adresses isolées, ou bloquez un domaine entier comme *@votreclient.fr. Les imports et les campagnes ignorent tout ce qui figure sur la liste.',
      bullets: [
        'Suppression au niveau de l’adresse',
        'Suppression au niveau du domaine avec *@domaine',
        'Appliquée aux imports et aux campagnes',
      ],
      link: {
        label: 'En savoir plus sur l’import de leads',
      },
    },
    {
      eyebrow: 'Chaque e-mail',
      title: 'Informations de désabonnement intégrées',
      text: 'Chaque e-mail comprend un lien de désabonnement, un en-tête List-Unsubscribe pour se désabonner d’un clic depuis la boîte de réception, et l’adresse postale de votre entreprise en pied de message.',
      bullets: [
        'Lien de désabonnement',
        'En-tête List-Unsubscribe',
        'Adresse postale en pied de message',
      ],
      link: {
        label: 'En savoir plus sur le suivi',
      },
    },
  ],
  steps: {
    title: 'Ce qui se passe quand quelqu’un se désinscrit',
    items: [
      {
        title: 'Il dit stop',
        text: 'Par réponse, lien de désabonnement ou bouton de la boîte de réception.',
      },
      {
        title: 'Détecté',
        text: 'Nova reconnaît la demande.',
      },
      {
        title: 'Supprimé',
        text: 'L’adresse rejoint votre liste de suppression.',
      },
      {
        title: 'Respecté',
        text: 'Aucune campagne ne lui écrit plus.',
      },
    ],
  },
  faqs: [
    {
      question: '247Meetings rend-il mon e-mailing à froid conforme à la loi ?',
      answer: 'L’outil gère la mécanique : désinscriptions, en-têtes de désabonnement et mentions en pied de message. Les lois applicables dépendent du lieu où vous et vos leads se trouvez ; vérifiez auprès de votre conseil juridique.',
    },
    {
      question: 'Puis-je importer une liste de suppression existante ?',
      answer: 'Oui. Ajoutez des adresses et des domaines à votre liste de suppression, et ils s’appliquent à toutes les campagnes.',
    },
    {
      question: 'Puis-je bloquer une entreprise entière ?',
      answer: 'Oui. Utilisez *@domaine pour supprimer toutes les adresses d’un domaine, par exemple vos clients existants ou vos concurrents.',
    },
    {
      question: 'La suppression est-elle partagée entre les campagnes ?',
      answer: 'Oui. Il existe une seule liste de suppression pour votre organisation, et chaque campagne la respecte.',
    },
  ],
  cta: {
    title: 'Respectez chaque « non », automatiquement',
    description: 'Découvrez la suppression et la gestion des désabonnements lors de la démo.',
  },
}
