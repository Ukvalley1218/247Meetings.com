// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold e-mail pour les prestataires de santé, sans données patients | 247Meetings',
    description:
      'Prospection B2B pour les entreprises qui vendent aux établissements de santé : aucune donnée patient dans la prospection, chaque e-mail relisible et rendez-vous pris automatiquement.',
  },
  hero: {
    eyebrow: 'Pour la santé',
    title: 'Prospection auprès des établissements de santé, avec soin',
    description:
      'Vendre à des cliniques, des hôpitaux et des structures de soins, c’est avoir affaire à des acheteurs très occupés et à des règles strictes. Nova rédige des e-mails B2B respectueux aux responsables opérationnels, n’utilise jamais d’informations sur les patients et vous laisse relire chaque message.',
    pains: ['Des acheteurs submergés par les priorités cliniques', 'Des règles strictes sur les données et les affirmations', 'Des secrétariats filtrants et des validations longues'],
  },
  personas: {
    title: 'Deux acheteurs qu’un prestataire de santé peut viser',
    description: 'Personas d’exemple pour une entreprise qui vend un logiciel de prise de rendez-vous aux cliniques. Fonctions professionnelles uniquement, jamais les patients.',
    items: [
      {
        title: 'Responsable de cabinet',
        company: 'Groupe de cliniques ambulatoires multisites',
        pain: 'Des rendez-vous manqués et du temps du personnel perdu à gérer les prises de rendez-vous par téléphone.',
        tone: 'Respectueux et bref. Ils sont interrompus toute la journée.',
        angle: 'Moins de rendez-vous non honorés et moins de temps au téléphone, en termes opérationnels.',
      },
      {
        title: 'Directeur des opérations',
        company: 'Prestataire de soins régional, de 5 à 20 sites',
        pain: 'Des processus hétérogènes d’un site à l’autre et peu de visibilité.',
        tone: 'Mesuré et factuel. Évitez les affirmations cliniques.',
        angle: 'Un processus unique et cohérent sur chaque site.',
      },
    ],
  },
  thread: {
    title: 'Un exemple d’échange pour la santé',
    description: 'Rédigé par Nova pour le persona Responsable de cabinet. Aucune information patient n’est utilisée. Les noms sont fictifs.',
    subject: 'Moins de rendez-vous manqués dans l’ensemble de vos cliniques',
    email: {
      from: 'Nina chez Tendrix',
      to: 'James O., responsable de cabinet',
      body: [
        'Bonjour James,',
        'Les groupes de cliniques multisites perdent souvent des heures chaque semaine à reprogrammer par téléphone. Tendrix permet aux patients de confirmer ou de déplacer leurs rendez-vous eux-mêmes, et offre à votre équipe une vue unique sur tous les sites.',
        'Une présentation de 20 minutes serait-elle utile ?',
        'Nina',
      ],
    },
    reply: { from: 'James O.', body: 'Oui, reprogrammer est un vrai casse-tête. Les premières heures du matin me conviennent le mieux.' },
    nova: {
      from: 'Nina chez Tendrix',
      body: ['Merci, James. Voici quelques créneaux tôt le matin (votre fuseau horaire) :'],
      slots: ['Mar. 08:00', 'Mer. 08:30', 'Ven. 08:00'],
      close: 'Choisissez-en un et je vous envoie une invitation Google Meet.',
    },
    outcome: 'Classé comme Intéressé · rendez-vous réservé mercredi 08:30 avec Nina · lien Google Meet envoyé',
    notes: [
      { title: 'Aucune donnée patient', text: 'L’e-mail parle d’opérations, jamais de personnes ni d’informations de santé.' },
      { title: 'Aucune affirmation clinique', text: 'Il décrit la prise de rendez-vous, non des résultats de santé.' },
      { title: 'Tient compte des préférences', text: 'James voulait les premières heures du matin, Nova a donc proposé des créneaux tôt.' },
      { title: 'Relisible', text: 'Les équipes de santé fonctionnent en général au niveau 1, pour que chaque e-mail soit validé.' },
    ],
  },
  plays: {
    title: 'Trois approches qui fonctionnent dans la santé',
    items: [
      { title: 'Cibler les fonctions opérationnelles', text: 'Écrivez aux responsables de cabinet et aux directions des opérations, pas aux soignants en pleine vacation.' },
      { title: 'Relire avant l’envoi', text: 'Utilisez les validations du niveau 1 pour que votre équipe contrôle chaque message.' },
      { title: 'Respecter le calendrier', text: 'Mettez en attente les réponses du type « après notre inspection » et revenez quand la situation est plus calme.' },
    ],
  },
  compliance: {
    title: 'Points de conformité pour la prospection en santé',
    points: [
      'N’incluez jamais de données de santé protégées ni de détails patients dans la prospection ou les listes de prospects.',
      'N’écrivez aux contacts professionnels que dans leur rôle professionnel ; n’envoyez pas d’e-mails aux patients.',
      'Évitez les affirmations cliniques ou de résultats, sauf si votre équipe réglementaire les a validées.',
      'Des textes comme le HIPAA aux États-Unis s’appliquent aux données patients ; tenez-les entièrement à l’écart de vos outils commerciaux.',
    ],
    note: 'Informations générales, ne constituant pas un conseil juridique ou réglementaire.',
  },
  faqs: [
    { question: 'Des informations patients peuvent-elles se retrouver dans les e-mails ?', answer: 'Seulement si elles figurent dans votre liste de prospects ou votre persona, donc gardez-les à l’écart. N’importez que des contacts professionnels et utilisez la relecture du niveau 1 pour vérifier chaque e-mail.' },
    { question: 'Pouvons-nous relire chaque e-mail avant son envoi ?', answer: 'Oui. Le niveau d’autonomie 1 retient chaque e-mail jusqu’à validation.' },
    { question: 'Nova peut-il éviter les affirmations médicales ?', answer: 'Oui. Ajoutez « aucune affirmation clinique ou de résultat » aux sujets à éviter du persona.' },
  ],
  cta: { title: 'Une prospection rigoureuse pour le marché de la santé', description: 'Découvrez le circuit de relecture et les garde-fous lors d’une démo de 30 minutes.' },
}
