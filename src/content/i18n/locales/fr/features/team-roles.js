// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Rôles d’équipe commerciale, permissions et 2FA | 247Meetings',
    description: 'Invitez votre équipe, attribuez des rôles avec une matrice de permissions et protégez chaque connexion par authentification à deux facteurs et codes de secours.',
  },
  hero: {
    description: 'Intégrez toute votre équipe sans donner les clés à tout le monde. Les rôles déterminent qui peut lancer des campagnes, approuver des brouillons ou modifier l’autonomie, et l’authentification à deux facteurs protège chaque connexion.',
  },
  problem: {
    title: 'La prospection touche à votre domaine. L’accès doit être réfléchi.',
    description: 'Quand tout le monde partage une même connexion, n’importe qui peut relever le niveau d’autonomie ou connecter une nouvelle boîte.',
    before: {
      title: 'Accès partagé',
      points: [
        'Une seule connexion transmise au sein de l’équipe',
        'N’importe qui peut modifier les paramètres d’envoi',
        'Impossible de savoir qui a approuvé quel e-mail',
        'Les mots de passe, seule protection',
      ],
    },
    after: {
      title: 'Avec des rôles et la 2FA',
      points: [
        'Chaque personne invitée avec sa propre connexion',
        'Une matrice de permissions par rôle',
        'Approbations et modifications liées à une personne',
        'Authentification à deux facteurs avec codes de secours',
      ],
    },
  },
  benefitsTitle: 'Le bon accès pour chaque personne',
  benefits: [
    {
      eyebrow: 'Rôles',
      title: 'Une matrice de permissions lisible',
      text: 'Les rôles correspondent à des permissions claires : lancer des campagnes, approuver des brouillons, modifier le niveau d’autonomie, connecter des boîtes et inviter des coéquipiers.',
      bullets: [
        'Permissions par rôle',
        'Valeurs par défaut raisonnables',
        'Invitations par e-mail',
      ],
      link: {
        label: 'En savoir plus sur les approbations',
      },
    },
    {
      eyebrow: 'Contrôle',
      title: 'Les paramètres sensibles restent aux administrateurs',
      text: 'La modification du niveau d’autonomie ou la levée du frein automatique peut être limitée aux personnes qui doivent prendre ces décisions.',
      bullets: [
        'Modifications d’autonomie restreintes',
        'Levée du frein restreinte',
        'Connexions de boîtes restreintes',
      ],
      link: {
        label: 'En savoir plus sur les niveaux d’autonomie',
      },
    },
    {
      eyebrow: 'Sécurité',
      title: 'Authentification à deux facteurs',
      text: 'Protégez les connexions avec une application d’authentification (TOTP) et conservez des codes de secours au cas où un téléphone serait perdu. Chaque action est liée à la personne qui l’a effectuée.',
      bullets: [
        'Application d’authentification (TOTP)',
        'Codes de secours',
        'Actions liées aux personnes',
      ],
    },
  ],
  steps: {
    title: 'Configurer votre équipe',
    items: [
      {
        title: 'Inviter',
        text: 'Envoyez des invitations par e-mail à vos coéquipiers.',
      },
      {
        title: 'Attribuer des rôles',
        text: 'Choisissez ce que chaque personne peut faire.',
      },
      {
        title: 'Activer la 2FA',
        text: 'Protégez chaque connexion avec une application d’authentification.',
      },
      {
        title: 'Travailler ensemble',
        text: 'Les approbations et les transferts parviennent aux bonnes personnes.',
      },
    ],
  },
  faqs: [
    {
      question: 'Facturez-vous par siège ?',
      answer: 'Les forfaits sont basés sur les boîtes d’envoi et non sur les sièges, vous pouvez donc inviter toute l’équipe. Consultez la page tarifs pour les détails actuels.',
    },
    {
      question: 'Quelles méthodes de 2FA sont prises en charge ?',
      answer: 'Les applications d’authentification en TOTP, avec des codes de secours. Les codes par SMS ne sont pas proposés.',
    },
    {
      question: 'Les agences peuvent-elles donner un accès limité à leurs clients ?',
      answer: 'Les agences peuvent gérer des espaces de travail distincts par client avec le sélecteur d’entreprise, et choisir un rôle pour chaque personne invitée.',
    },
    {
      question: 'Chaque action est-elle liée à une personne ?',
      answer: 'Oui. Les approbations, les modifications de paramètres et les actions de transfert sont enregistrées au nom de la personne qui les a faites.',
    },
  ],
  cta: {
    title: 'Intégrez votre équipe, gardez le contrôle',
    description: 'Découvrez les rôles et les permissions lors d’une démo de 30 minutes.',
  },
}
