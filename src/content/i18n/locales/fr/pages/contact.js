// DRAFT translation by Claude — needs native-speaker review before launch.
export const contactPage = {
  meta: {
    title: 'Contact | 247Meetings',
    description: 'Des questions sur 247Meetings, la sécurité, les partenariats ou la presse ? Envoyez-nous un message.',
  },
  breadcrumb: 'Contact',
  title: 'Parlez-nous',
  description: 'Des questions sur le produit, la sécurité ou les partenariats ? Envoyez un message, une personne vous répondra.',
  shortcuts: [
    {
      title: 'Vous voulez voir le produit ?',
      text: 'Réservez plutôt une démo de 30 minutes.',
      link: 'Réserver une démo',
    },
    {
      title: 'Revue de sécurité ?',
      text: 'Commencez par notre présentation de la sécurité.',
      link: 'En savoir plus sur la sécurité',
    },
    {
      title: 'Déjà client ?',
      text: 'Les guides de configuration se trouvent dans la documentation.',
      link: 'Ouvrir la documentation',
    },
  ],
  form: {
    name: 'Nom',
    email: 'E-mail',
    topic: 'Sujet',
    topics: [
      'Question commerciale',
      'Support produit',
      'Partenariats',
      'Sécurité et conformité',
      'Presse',
      'Autre chose',
    ],
    message: 'Message',
    privacyNote: 'Nous utilisons vos coordonnées uniquement pour vous répondre. Consultez notre',
    privacy: 'politique de confidentialité',
    submit: 'Envoyer le message',
    sending: 'Envoi…',
    error: 'Nous n’avons pas pu envoyer votre message. Vérifiez votre connexion et réessayez.',
  },
}
