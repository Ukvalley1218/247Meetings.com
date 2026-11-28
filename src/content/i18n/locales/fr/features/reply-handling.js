// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Traitement des réponses par IA pour la prospection par e-mail | 247Meetings',
    description: 'Nova lit chaque réponse, la classe parmi neuf types et prend la bonne mesure : réserver, mettre en veille, bloquer ou transmettre à une personne.',
  },
  hero: {
    description: 'Nova lit chaque réponse à votre prospection, comprend ce que la personne voulait dire et agit. Les prospects intéressés reçoivent des créneaux, les désinscriptions sont bloquées et tout ce qui est sensible va à une personne.',
  },
  problem: {
    title: 'C’est face aux réponses que les outils de prospection abandonnent',
    description: 'La plupart des outils s’arrêtent à l’envoi. La réponse atterrit dans une boîte partagée et attend que quelqu’un ait le temps.',
    before: {
      title: 'Les réponses à la main',
      points: [
        'Les prospects intéressés attendent des heures, parfois des jours',
        'Les messages d’absence déclenchent des relances maladroites',
        'Les demandes de désinscription passent inaperçues et sont relancées',
        'Les rebonds abîment discrètement votre domaine',
      ],
    },
    after: {
      title: 'Les réponses avec Nova',
      points: [
        'Chaque réponse est lue et classée dès son arrivée',
        'Les prospects intéressés reçoivent des créneaux dans le même fil',
        'Les désinscriptions sont bloquées immédiatement',
        'Les réponses sensibles sont transmises à une personne',
      ],
    },
  },
  benefitsTitle: 'La bonne action pour chaque réponse',
  benefits: [
    {
      eyebrow: 'Intéressé',
      title: 'Les réponses intéressées obtiennent un créneau',
      text: 'Quand un prospect dit oui, Nova répond dans le même fil avec de vrais créneaux libres de l’agenda de votre commercial, puis réserve celui qu’il choisit.',
      bullets: [
        'Réponse dans le même fil',
        'Créneaux selon les vraies disponibilités',
        'Réservé avec un lien Google Meet',
      ],
      link: {
        label: 'En savoir plus sur la prise de rendez-vous automatique',
      },
    },
    {
      eyebrow: 'Sensible',
      title: 'Certaines réponses demandent une personne',
      text: 'Les menaces juridiques, les demandes d’appel et les questions de prix hors de votre guide ne reçoivent pas de réponse automatique. Elles vont dans votre file de transferts.',
      bullets: [
        'Menaces juridiques suspendues et signalées',
        '« Appelez-moi » transmis à un commercial',
        'Prix hors guide remontés',
      ],
      link: {
        label: 'En savoir plus sur le transfert à une personne',
      },
    },
    {
      eyebrow: 'Désinscriptions',
      title: '« Retirez-moi » veut dire retiré',
      text: 'Une désinscription écrite dans une réponse est traitée comme un clic de désabonnement. L’adresse rejoint votre liste d’exclusion et ne reçoit plus jamais d’e-mail.',
      bullets: [
        'Texte de désinscription détecté',
        'Ajouté à la liste d’exclusion',
        'Rebonds traités le jour même',
      ],
      link: {
        label: 'En savoir plus sur la conformité et l’exclusion',
      },
    },
  ],
  table: {
    eyebrow: 'Types de réponse',
    title: 'Neuf types de réponse, une action pour chacun',
    description: 'Chaque réponse est classée dans l’un de ces types. Vous pouvez reclasser n’importe quelle réponse si Nova se trompe.',
    columns: [
      'Type de réponse',
      'Exemple',
      'Ce que fait Nova',
    ],
    rows: [
      [
        {
          text: 'Intéressé',
        },
        '« Ça a l’air utile, on peut en parler ? »',
        'Propose des créneaux et prend le rendez-vous',
      ],
      [
        {
          text: 'Objection',
        },
        '« Nous utilisons déjà un outil pour ça. »',
        'Répond à l’objection, dans le cadre de votre guide',
      ],
      [
        {
          text: 'Pas maintenant',
        },
        '« Peut-être au prochain trimestre. »',
        'Met le prospect en veille et le relance plus tard',
      ],
      [
        {
          text: 'Absent',
        },
        '« De retour le 14. »',
        'Suspend et reprend après la date de retour',
      ],
      [
        {
          text: 'Désinscription',
        },
        '« Merci de me retirer. »',
        'Bloque l’adresse immédiatement',
      ],
      [
        {
          text: 'Menace juridique',
        },
        '« Je vais signaler ceci. »',
        'Arrête le fil et le transmet à une personne',
      ],
      [
        {
          text: 'Appelez-moi',
        },
        '« Appelez-moi, tout simplement. »',
        'Transmet le prospect à un commercial',
      ],
      [
        {
          text: 'Transféré',
        },
        '« J’ajoute mon collègue Sam. »',
        'Poursuit la conversation avec le nouveau contact',
      ],
      [
        {
          text: 'Rebond',
        },
        'Avis d’échec de distribution',
        'Bloque l’adresse et la compte pour le frein automatique',
      ],
    ],
  },
  steps: {
    title: 'Ce qui se passe à l’arrivée d’une réponse',
    items: [
      {
        title: 'Lire',
        text: 'La réponse est rattachée à son prospect et à son fil.',
      },
      {
        title: 'Classer',
        text: 'Nova choisit l’un des neuf types de réponse.',
      },
      {
        title: 'Agir',
        text: 'Réserver, répondre, mettre en veille, bloquer ou transmettre.',
      },
      {
        title: 'Consigner',
        text: 'L’action apparaît dans le fil d’activité de l’agent.',
      },
    ],
  },
  faqs: [
    {
      question: 'Et si Nova classe mal une réponse ?',
      answer: 'Vous pouvez reclasser n’importe quelle réponse, et l’action du nouveau type s’applique à partir de là.',
    },
    {
      question: 'Nova répond-il seul aux objections ?',
      answer: 'Aux niveaux d’autonomie élevés, oui, dans le cadre de votre guide. Au niveau 1, chaque réponse attend votre approbation.',
    },
    {
      question: 'Les relances sont-elles annulées quand quelqu’un répond ?',
      answer: 'Oui. Toute réponse arrête les étapes restantes de la séquence de ce prospect.',
    },
    {
      question: 'Les rebonds affectent-ils mes envois ?',
      answer: 'Les adresses en rebond sont bloquées, et le taux de rebonds alimente le frein automatique qui suspend l’envoi s’il monte trop.',
    },
  ],
  cta: {
    title: 'Ne laissez plus les réponses intéressées refroidir',
    description: 'Envoyez une réponse test pendant la démo et regardez Nova la traiter.',
  },
}
