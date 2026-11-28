// DRAFT translation by Claude — needs native-speaker review before launch.
export const trustPage = {
  meta: {
    title: 'Centre de confiance : sous-traitants et données | 247Meetings',
    description:
      'Le centre de confiance de 247Meetings : posture de sécurité, sous-traitants, localisation des données, documents juridiques et signalement d’un problème de sécurité.',
  },
  hero: {
    eyebrow: 'Centre de confiance',
    title: 'Centre de confiance',
    description:
      'Tout ce dont vos équipes sécurité, juridique et achats ont besoin, au même endroit : comment nous protégeons les données, qui les traite, où elles sont hébergées et les documents qui les encadrent.',
  },
  pillars: [
    { title: 'Sécurité', text: 'Périmètres, rôles, 2FA, journal d’audit et sécurité du domaine.', link: 'Lire l’aperçu sécurité' },
    { title: 'Documents juridiques', text: 'Politique de confidentialité, conditions, DPA, cookies et utilisation acceptable.', link: 'Voir les documents' },
    { title: 'IA responsable', text: 'Niveaux d’autonomie, passage de relais à une personne et journal complet des actions.', link: 'En savoir plus sur les niveaux d’autonomie' },
  ],
  subprocessors: {
    title: 'Sous-traitants',
    description: 'Tiers qui traitent les données de clients pour notre compte.',
    columns: ['Sous-traitant', 'Finalité', 'Données concernées', 'Localisation'],
    rows: [
      ['Google LLC', 'API Gmail et Google Calendar via votre Workspace', 'E-mails, réponses, événements de calendrier, utilisateurs de l’annuaire', 'Selon vos paramètres Google Workspace'],
      [{ text: 'Fournisseur de modèles d’IA (à confirmer)', tone: 'warn' }, 'Rédaction des e-mails et classement des réponses', 'Contenu des e-mails, persona et données des prospects', { text: 'À confirmer', tone: 'warn' }],
      [{ text: 'Hébergeur (à confirmer)', tone: 'warn' }, 'Hébergement de l’application et de la base de données', 'Toutes les données clients', { text: 'À confirmer', tone: 'warn' }],
      [{ text: 'Fournisseur d’e-mails (à confirmer)', tone: 'warn' }, 'E-mails produit et newsletter', 'Nom et adresse e-mail', { text: 'À confirmer', tone: 'warn' }],
      [{ text: 'Analytique (après consentement)', tone: 'warn' }, 'Analytique du site, uniquement après consentement aux cookies', 'Données d’usage', { text: 'À confirmer', tone: 'warn' }],
    ],
    note: 'Cette liste est provisoire jusqu’à sa finalisation avec notre conseil juridique. Nous informerons les clients des changements, comme décrit dans le DPA.',
  },
  data: [
    { term: 'Localisation des données', value: 'À confirmer avec l’ingénierie' },
    { term: 'Conservation des données', value: 'À confirmer ; décrite dans la politique de confidentialité et le DPA' },
    { term: 'Accès aux données clients', value: 'Limité à votre organisation ; l’accès Google est accordé et révocable par votre administrateur' },
    { term: 'Demandes de suppression', value: 'Contactez-nous ; traitées comme décrit dans le DPA' },
  ],
  documents: [
    { label: 'Politique de confidentialité' },
    { label: 'Conditions d’utilisation' },
    { label: 'Accord de traitement des données (DPA)' },
    { label: 'Politique relative aux cookies' },
    { label: 'Politique d’utilisation acceptable' },
  ],
  faqs: [
    { question: 'Pouvez-vous signer notre DPA ou notre questionnaire ?', answer: 'Envoyez-nous vos documents : nous les examinerons avec notre équipe juridique.' },
    { question: 'Utilisez-vous les données clients pour entraîner des modèles d’IA ?', answer: 'Cela reste à confirmer selon les conditions de notre fournisseur d’IA avant le lancement. Demandez-nous la position actuelle.' },
    { question: 'Comment serons-nous informés des changements de sous-traitants ?', answer: 'Comme décrit dans l’accord de traitement des données.' },
  ],
  cta: { title: 'Besoin de documents pour votre évaluation ?', description: 'Parlez à notre équipe de la documentation, des questionnaires et de vos exigences.' },
  labels: {
    home: 'Accueil',
    trustCenter: 'Centre de confiance',
    subprocessors: 'Sous-traitants',
    yourData: 'Vos données',
    dataTitle: 'Où elles sont hébergées et qui peut les voir',
    documents: 'Documents',
    legalTitle: 'Documents juridiques',
    faqTitle: 'Questions sur la confiance',
    toConfirm: 'À confirmer',
  },
}
