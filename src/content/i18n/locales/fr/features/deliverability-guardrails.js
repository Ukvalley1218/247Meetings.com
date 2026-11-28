// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Protection de la délivrabilité des e-mails, intégrée | 247Meetings',
    description: 'Un frein automatique à l’échelle de l’organisation sur les taux de rebonds et de plaintes, la mise en pause automatique des boîtes, des vérifications DNS et listes noires, et des listes d’exclusion protègent votre domaine.',
  },
  hero: {
    description: 'Nova envoie depuis votre vrai domaine : il est conçu pour le protéger. Des garde-fous surveillent chaque boîte et arrêtent l’envoi automatiquement avant qu’une mauvaise journée ne devienne une mauvaise réputation.',
  },
  problem: {
    title: 'Une mauvaise semaine peut défaire un an de réputation',
    description: 'La plupart des équipes découvrent un problème de délivrabilité quand les réponses cessent d’arriver. Le mal est alors déjà fait.',
    before: {
      title: 'La délivrabilité aujourd’hui',
      points: [
        'Des pics de rebonds repérés des jours plus tard',
        'Un enregistrement DNS cassé passe inaperçu',
        'Les nouvelles boîtes envoient à plein volume',
        'Personne ne prend le problème en charge quand il survient',
      ],
    },
    after: {
      title: 'Avec des garde-fous intégrés',
      points: [
        'L’envoi s’arrête quand les taux dépassent vos limites',
        'SPF, DKIM, DMARC et enregistrements de suivi vérifiés',
        'Les nouvelles boîtes montent en charge progressivement',
        'Chaque problème ouvre un incident',
      ],
    },
  },
  benefitsTitle: 'Une protection qui tourne toute seule',
  benefits: [
    {
      eyebrow: 'Montée en charge',
      title: 'Les nouvelles boîtes démarrent doucement',
      text: 'Chaque boîte suit une courbe de montée en charge avec un plafond quotidien qui augmente sur plusieurs semaines. Les boîtes qui posent problème sont mises en pause automatiquement.',
      bullets: [
        'Courbes de montée en charge par boîte',
        'Plafonds quotidiens',
        'Pause automatique des boîtes',
      ],
      link: {
        label: 'En savoir plus sur le préchauffage des boîtes',
      },
    },
    {
      eyebrow: 'Frein automatique',
      title: 'Un frein d’urgence pour toute votre organisation',
      text: 'Fixez des limites pour les taux de rebonds et de plaintes. S’ils les dépassent, l’envoi s’arrête dans toute l’organisation, un incident s’ouvre et votre équipe est prévenue.',
      bullets: [
        'Limite de taux de rebonds',
        'Limite de taux de plaintes',
        'Incident ouvert automatiquement',
      ],
      link: {
        label: 'En savoir plus sur les incidents et le frein automatique',
      },
    },
    {
      eyebrow: 'Hygiène',
      title: 'N’écrivez jamais deux fois à la mauvaise personne',
      text: 'Les désinscriptions, désabonnements et rebonds définitifs rejoignent une liste d’exclusion respectée par chaque campagne. Bloquez des domaines entiers avec *@domain.',
      bullets: [
        'Exclusion d’adresses et de domaines',
        'Désinscriptions détectées dans les réponses',
        'Appliqué à chaque campagne',
      ],
      link: {
        label: 'En savoir plus sur la conformité et l’exclusion',
      },
    },
  ],
  steps: {
    title: 'Comment votre domaine est protégé',
    items: [
      {
        title: 'Vérifier',
        text: 'Les enregistrements DNS et les listes noires sont vérifiés.',
      },
      {
        title: 'Monter en charge',
        text: 'Les nouvelles boîtes augmentent leur volume progressivement.',
      },
      {
        title: 'Surveiller',
        text: 'Les taux de rebonds et de plaintes sont suivis.',
      },
      {
        title: 'Freiner',
        text: 'L’envoi s’arrête si les limites sont dépassées.',
      },
      {
        title: 'Rétablir',
        text: 'Un incident guide la correction, puis l’envoi reprend.',
      },
    ],
  },
  faqs: [
    {
      question: 'Garantissez-vous l’arrivée en boîte de réception ?',
      answer: 'Personne ne peut honnêtement le garantir. Ce que nous faisons : garder des volumes raisonnables, vérifier votre configuration et arrêter l’envoi vite quand quelque chose cloche.',
    },
    {
      question: 'Quels enregistrements DNS sont vérifiés ?',
      answer: 'SPF, DKIM et DMARC pour votre domaine d’envoi, plus le CNAME de votre domaine de suivi personnalisé.',
    },
    {
      question: 'Que se passe-t-il quand le frein automatique s’enclenche ?',
      answer: 'L’envoi s’arrête dans toute votre organisation et un incident s’ouvre avec une chronologie. Une fois la cause corrigée, un administrateur relâche le frein.',
    },
    {
      question: 'Puis-je définir mes propres limites ?',
      answer: 'Oui. Les seuils de rebonds et de plaintes sont des réglages que vous contrôlez.',
    },
  ],
  cta: {
    title: 'Protégez votre domaine dès le premier jour',
    description: 'Nous vérifierons votre configuration DNS en direct pendant la démo.',
  },
}
