// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold e-mail pour les acteurs de l’edtech et de l’éducation | 247Meetings',
    description:
      'Prospection auprès des collèges, lycées, écoles et universités : e-mails respectueux aux responsables éducatifs, relances calées sur le calendrier scolaire et rendez-vous pris automatiquement.',
  },
  hero: {
    eyebrow: 'Pour l’éducation',
    title: 'Prospection auprès des collèges, lycées et universités',
    description:
      'Les acheteurs de l’éducation travaillent selon le calendrier scolaire et les cycles budgétaires. Nova rédige des e-mails respectueux aux responsables d’établissements, relance au bon moment de l’année et prend rendez-vous quand ils sont réellement disponibles.',
    pains: ['Des fenêtres d’achat liées à l’année scolaire', 'De nombreux décideurs pour chaque choix', 'Des équipes occupées, peu de temps pour les prestataires'],
  },
  personas: {
    title: 'Deux acheteurs qu’un prestataire éducatif peut viser',
    description: 'Personas d’exemple pour une entreprise qui vend un logiciel de préparation de cours. Personnels uniquement, jamais les élèves.',
    items: [
      {
        title: 'Responsable pédagogie et apprentissage',
        company: 'Collège, lycée ou groupe d’établissements',
        pain: 'Les enseignants passent leurs soirées à préparer et à faire de l’administratif.',
        tone: 'Chaleureux et respectueux du temps des enseignants.',
        angle: 'Des heures récupérées chaque semaine pour les enseignants.',
      },
      {
        title: 'Directeur du numérique éducatif',
        company: 'Établissement d’enseignement supérieur ou université',
        pain: 'Trop d’outils et une faible adoption.',
        tone: 'Mesuré et attaché aux preuves.',
        angle: 'Moins d’outils et une meilleure adoption, avec un plan pilote clair.',
      },
    ],
  },
  thread: {
    title: 'Un exemple d’échange pour l’éducation',
    description: 'Rédigé par Nova pour le persona Responsable pédagogie et apprentissage. Les noms sont fictifs.',
    subject: 'Du temps de préparation pour vos enseignants au prochain trimestre',
    email: {
      from: 'Owen chez Lessonvine',
      to: 'Grace T., responsable pédagogie et apprentissage',
      body: [
        'Bonjour Grace,',
        'De nombreux établissements cherchent à rendre du temps de préparation à leurs enseignants avant le prochain trimestre. Lessonvine aide les départements à partager et adapter les séquences en un seul endroit.',
        'Un court échange avant la fin du trimestre vous serait-il utile ?',
        'Owen',
      ],
    },
    reply: { from: 'Grace T.', body: 'Oui, mais pas avant la fin des examens. La première semaine des vacances me conviendrait.' },
    nova: {
      from: 'Owen chez Lessonvine',
      body: ['Entendu, Grace. Voici quelques créneaux de la première semaine des vacances (votre fuseau horaire) :'],
      slots: ['Lun. 10:00', 'Mar. 13:30', 'Mer. 11:00'],
      close: 'Choisissez-en un et je vous envoie une invitation Google Meet.',
    },
    outcome: 'Classé comme Intéressé · rendez-vous réservé mardi 13:30 avec Owen · lien Google Meet envoyé',
    notes: [
      { title: 'En phase avec l’année scolaire', text: 'Il est programmé autour du prochain trimestre, quand les décisions se prennent.' },
      { title: 'Respecte les examens', text: 'Grace a demandé après les examens, Nova a donc proposé cette semaine-là.' },
      { title: 'Bénéfice pour les enseignants d’abord', text: 'Du temps rendu aux enseignants, et non des fonctionnalités logicielles.' },
      { title: 'Aucune donnée d’élève', text: 'Aucune information sur des élèves individuels n’apparaît nulle part.' },
    ],
  },
  plays: {
    title: 'Trois approches qui fonctionnent dans l’éducation',
    items: [
      { title: 'Planifier selon le calendrier scolaire', text: 'Lancez les campagnes avant les fenêtres budgétaires et de planification ; mettez les réponses en attente pendant les examens.' },
      { title: 'Atteindre tout le groupe', text: 'Des personas distincts pour la pédagogie, l’informatique et la finance au sein d’un même établissement.' },
      { title: 'Proposer un pilote', text: 'Faites de la première demande un petit pilote, plus facile à faire valider.' },
    ],
  },
  compliance: {
    title: 'Points de conformité pour la prospection dans l’éducation',
    points: [
      'Écrivez au personnel uniquement à ses adresses professionnelles ; ne contactez jamais les élèves.',
      'Gardez les données des élèves hors de vos listes de prospection. Des textes comme le FERPA aux États-Unis protègent les dossiers scolaires.',
      'Les établissements publics peuvent avoir des règles de marchés publics ; ne laissez pas entendre qu’un achat peut les contourner.',
      'Chaque e-mail comprend un lien de désinscription et votre adresse postale.',
    ],
    note: 'Informations générales, ne constituant pas un conseil juridique.',
  },
  faqs: [
    { question: 'Les campagnes peuvent-elles suivre le calendrier scolaire ?', answer: 'Oui. Lancez et mettez en pause les campagnes selon les dates de trimestre ; les réponses mises en attente sont reprises plus tard.' },
    { question: 'Peut-on contacter plusieurs personnes dans un même établissement ?', answer: 'Oui, avec des personas distincts pour chaque fonction, afin que chaque e-mail corresponde à son lecteur.' },
    { question: 'Des données d’élèves sont-elles utilisées ?', answer: 'Non. Importez uniquement des contacts du personnel et gardez les informations sur les élèves hors de 247Meetings.' },
  ],
  cta: { title: 'Atteindre les acheteurs de l’éducation au bon moment', description: 'Voyez Nova rédiger pour un prestataire éducatif lors d’une démo.' },
}
