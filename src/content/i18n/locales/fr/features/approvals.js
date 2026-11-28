// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'File d’approbation des e-mails pour la prospection par IA | 247Meetings',
    description: 'Examinez les e-mails rédigés par l’IA avant leur envoi. Approuvez, modifiez ou rejetez en un clic, approuvez en masse et apprenez à Nova à chaque rejet.',
  },
  hero: {
    description: 'Pendant que vous accordez votre confiance à Nova, les brouillons attendent dans une seule file. Approuvez, modifiez ou rejetez chacun en un clic, ou approuvez une persona entière d’un coup. Chaque motif de rejet améliore le brouillon suivant.',
  },
  problem: {
    title: 'Confier votre domaine à une IA demande des preuves',
    description: 'Confier la prospection à une IA dès le premier jour est un grand pas. Examiner les brouillons un par un dans un document partagé n’est pas un processus.',
    before: {
      title: 'Examiner les brouillons aujourd’hui',
      points: [
        'Des brouillons dans des documents, des tableurs et des fils de discussion',
        'Des retours donnés une fois et perdus',
        'Aucune trace de qui a approuvé quoi',
        'Tout ou rien : entièrement manuel ou entièrement automatique',
      ],
    },
    after: {
      title: 'Avec la file d’approbation',
      points: [
        'Tous les brouillons en attente au même endroit',
        'Les motifs de rejet nourrissent les brouillons suivants',
        'Chaque approbation consignée',
        'Vous examinez moins à mesure que votre niveau d’autonomie monte',
      ],
    },
  },
  benefitsTitle: 'Examiner vite, puis examiner moins',
  benefits: [
    {
      eyebrow: 'Modifier',
      title: 'Corrigez un brouillon, puis approuvez-le',
      text: 'Changez un mot ou un paragraphe entier avant d’approuver. La version modifiée est celle qui part, dans le même fil.',
      bullets: [
        'Modification directe',
        'Approuver la version modifiée',
        'Fil et objet préservés',
      ],
      link: {
        label: 'En savoir plus sur la rédaction d’e-mails par IA',
      },
    },
    {
      eyebrow: 'Apprendre',
      title: 'Les rejets sont des retours',
      text: 'Rejetez un brouillon avec un motif, comme « trop insistant » ou « mauvais produit ». Nova utilise ces motifs pour rédiger les brouillons suivants.',
      bullets: [
        'Rejeter avec un motif',
        'Les motifs façonnent les brouillons suivants',
        'Moins de rejets au fil du temps',
      ],
    },
    {
      eyebrow: 'Passer à l’échelle',
      title: 'Approuvez en masse, ou pas du tout',
      text: 'Approuvez en masse une persona entière quand les brouillons vous conviennent. Quand vous êtes prêt, relevez le niveau d’autonomie pour que moins de brouillons aient besoin de vous.',
      bullets: [
        'Approbation en masse par persona',
        'Le niveau 1 examine tout',
        'Le niveau 2 examine seulement les premiers e-mails',
      ],
      link: {
        label: 'En savoir plus sur les niveaux d’autonomie',
      },
    },
  ],
  steps: {
    title: 'Fonctionnement des approbations',
    items: [
      {
        title: 'Nova rédige',
        text: 'Les brouillons à examiner rejoignent la file.',
      },
      {
        title: 'Vous examinez',
        text: 'Approuvez, modifiez ou rejetez avec un motif.',
      },
      {
        title: 'Nova envoie',
        text: 'Les e-mails approuvés partent pendant les heures ouvrées du lead.',
      },
      {
        title: 'Nova apprend',
        text: 'Les modifications et les motifs améliorent les brouillons futurs.',
      },
    ],
  },
  faqs: [
    {
      question: 'Quels e-mails passent par la file d’approbation ?',
      answer: 'Cela dépend de votre niveau d’autonomie. Le niveau 1 met en file tous les e-mails, le niveau 2 seulement les premiers, le niveau 3 seulement les brouillons hors modèles approuvés, et le niveau 4 aucun.',
    },
    {
      question: 'Que devient un brouillon rejeté ?',
      answer: 'Il n’est pas envoyé. Nova en rédige un nouveau à partir de votre motif de rejet.',
    },
    {
      question: 'Plusieurs personnes peuvent-elles approuver des brouillons ?',
      answer: 'Oui. Toute personne dont le rôle autorise l’approbation peut traiter la file.',
    },
    {
      question: 'Serai-je relancé pour les brouillons en attente ?',
      answer: 'Les rappels d’approbation et les alertes SLA sont prévus. Pour l’instant, les brouillons en attente s’affichent dans la file.',
    },
  ],
  cta: {
    title: 'Gardez le contrôle pendant que Nova apprend',
    description: 'Découvrez la file d’approbation en action lors d’une démo de 30 minutes.',
  },
}
