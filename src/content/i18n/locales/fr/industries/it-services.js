// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold e-mail pour les ESN et prestataires informatiques (MSP) | 247Meetings',
    description:
      'Prospection pour les prestataires informatiques et MSP : des e-mails qui parlent des vrais problèmes des DSI, un suivi régulier et des rendez-vous de découverte pris automatiquement.',
  },
  hero: {
    eyebrow: 'Pour les services informatiques',
    title: 'Prospection pour les ESN et les MSP',
    description:
      'Les DSI se méfient des prestataires et manquent de temps. Nova rédige des e-mails simples et précis sur les problèmes qu’ils ont réellement, relance avec patience et prend des rendez-vous de découverte dès qu’ils sont prêts à échanger.',
    pains: ['Les recommandations ne suffisent pas pour grandir', 'Des ingénieurs qui font de la vente en parallèle', 'Des cycles longs et des relances oubliées'],
  },
  personas: {
    title: 'Deux acheteurs qu’une ESN peut viser',
    description: 'Personas d’exemple pour un prestataire d’infogérance et de sécurité.',
    items: [
      {
        title: 'DSI',
        company: 'Entreprise de taille intermédiaire, de 200 à 1 000 salariés',
        pain: 'Une petite équipe tiraillée entre les tickets d’assistance, la sécurité et les projets.',
        tone: 'Technique et sobre. Pas de jargon ; ils le repèrent immédiatement.',
        angle: 'Retirer à leur équipe une charge précise, comme les mises à jour ou la supervision hors heures.',
      },
      {
        title: 'COO ou directeur des opérations',
        company: 'Entreprise en croissance sans département informatique complet',
        pain: 'Des problèmes informatiques qui interrompent l’activité, et aucun responsable clair pour la sécurité.',
        tone: 'Centré sur le métier. Expliquez des résultats, pas la technologie.',
        angle: 'Moins d’interruptions et un seul partenaire responsable.',
      },
    ],
  },
  thread: {
    title: 'Un exemple d’échange pour les services informatiques',
    description: 'Rédigé par Nova pour le persona DSI. Les noms et les entreprises sont fictifs.',
    subject: 'Supervision hors heures pour une équipe de trois',
    email: {
      from: 'Ravi chez Northgate IT',
      to: 'Helen K., DSI',
      body: [
        'Bonjour Helen,',
        'Avec trois personnes qui assurent le support de 400 collaborateurs, les alertes hors heures tombent souvent sur la personne la moins endormie. Nous assurons la supervision de nuit et les mises à jour pour des équipes de votre taille, afin que vos équipes commencent la journée avec un rapport plutôt qu’avec un incident.',
        'Un court échange pour voir si cela vous correspond ?',
        'Ravi',
      ],
    },
    reply: { from: 'Helen K.', body: 'C’est un vrai problème pour nous. Peut-on en parler après notre audit, la semaine du 20 ?' },
    nova: {
      from: 'Ravi chez Northgate IT',
      body: ['Bien sûr, Helen. Voici quelques créneaux cette semaine-là (votre fuseau horaire) :'],
      slots: ['Lun. 20, 14:00', 'Mar. 21, 10:30', 'Mer. 22, 16:00'],
      close: 'Choisissez-en un et je vous envoie l’invitation avec un lien Meet.',
    },
    outcome: 'Classé comme Intéressé · rendez-vous réservé mardi 21, 10:30 avec Ravi · lien Google Meet envoyé',
    notes: [
      { title: 'Précis, pas générique', text: 'Il décrit une situation réelle pour une équipe de trois personnes, au lieu de « solutions informatiques ».' },
      { title: 'Respecte leur calendrier', text: 'Helen a demandé une semaine plus tardive, Nova a donc proposé des créneaux de cette semaine-là.' },
      { title: 'Court et sobre', text: 'Les acheteurs techniques font confiance aux e-mails qui sonnent comme s’ils avaient été écrits par un ingénieur.' },
      { title: 'Réservé dans le bon agenda', text: 'Le routage a attribué le rendez-vous à Ravi, qui couvre cette région.' },
    ],
  },
  plays: {
    title: 'Trois approches qui fonctionnent dans les services informatiques',
    items: [
      { title: 'Commencer par une seule charge', text: 'Proposez de reprendre une tâche claire, puis élargissez une fois la confiance installée.' },
      { title: 'Relance patiente', text: 'Les cycles d’achat sont longs. Mettez en attente les réponses « pas maintenant » et revenez quand les budgets sont renouvelés.' },
      { title: 'Router par région ou spécialité', text: 'Confiez les prospects sécurité aux spécialistes de la sécurité et les prospects locaux aux responsables de compte de leur zone.' },
    ],
  },
  compliance: {
    title: 'Points de conformité pour la prospection en services informatiques',
    points: [
      'Ne citez pas de clients existants, leurs systèmes ou leurs incidents sans autorisation écrite.',
      'Restez exact dans vos affirmations de sécurité ; évitez des termes comme « garanti » ou « inviolable ».',
      'Chaque e-mail comporte un lien de désinscription, un en-tête List-Unsubscribe et votre adresse postale.',
      'Les règles applicables aux e-mails B2B diffèrent selon les pays de l’UE et du Royaume-Uni ; vérifiez où sont établis vos prospects.',
    ],
    note: 'Informations générales, ne constituant pas un conseil juridique.',
  },
  faqs: [
    { question: 'Les ingénieurs peuvent-ils valider les e-mails avant leur envoi ?', answer: 'Oui. Au niveau d’autonomie 1, chaque e-mail attend une validation, et toute personne ayant le bon rôle peut les relire.' },
    { question: 'Notre cycle de vente dure des mois. Nova peut-il suivre ?', answer: 'Oui. Les réponses « pas maintenant » sont mises en attente puis reprises plus tard, et les séquences peuvent s’étaler sur plusieurs semaines.' },
    { question: 'Peut-on cibler uniquement les entreprises d’une certaine taille ?', answer: 'Oui. Importez des listes filtrées par taille et décrivez la taille de l’entreprise dans le persona, pour que les e-mails soient adaptés.' },
  ],
  cta: { title: 'Plus de rendez-vous de découverte, moins d’appels à froid', description: 'Voyez Nova rédiger pour une ESN lors d’une démo.' },
}
