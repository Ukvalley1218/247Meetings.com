// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold e-mail pour les entreprises SaaS : décrochez plus de démos | 247Meetings',
    description:
      'Prospection pour le SaaS : e-mails adaptés à chaque persona, relances dans le même fil et démos réservées dans l’agenda du bon AE. Découvrez un exemple de fil SaaS.',
  },
  hero: {
    eyebrow: 'Pour le SaaS',
    title: 'Une prospection qui décroche des démos SaaS',
    description:
      'Les acheteurs SaaS reçoivent une douzaine d’e-mails de prospection par jour. Nova rédige des messages sur leur problème réel, relance dans le même fil et transforme « montrez-moi » en démo dans l’agenda de l’account executive adéquat.',
    pains: ['Le pipeline de démos dépend de l’inbound', 'Les séquences génériques sont ignorées', 'Les nouveaux SDR mettent des mois à monter en puissance'],
  },
  personas: {
    title: 'Deux acheteurs qu’une équipe SaaS peut viser',
    description: 'Personas d’exemple pour une entreprise qui vend une analyse des retours clients. Les vôtres reflèteront votre propre produit.',
    items: [
      {
        title: 'VP Produit',
        company: 'SaaS B2B, de 100 à 500 collaborateurs',
        pain: 'Les choix de feuille de route se font au feeling, car les retours clients sont dispersés entre plusieurs outils.',
        tone: 'Curieux et concis. Les responsables produit parcourent ; une idée claire par e-mail.',
        angle: 'Un constat précis que leurs propres données pourraient leur montrer, pas une liste de fonctionnalités.',
      },
      {
        title: 'Directeur du Customer Success',
        company: 'Scale-up SaaS B2B, série B ou au-delà',
        pain: 'Le churn se découvre dans l’e-mail de résiliation, quand il est trop tard pour sauver le compte.',
        tone: 'Pragmatique et empathique. Il est mesuré sur la rétention, pas sur la nouveauté.',
        angle: 'Une alerte plus précoce sur les comptes à risque et moins de temps à lire des tickets.',
      },
    ],
  },
  thread: {
    title: 'Un exemple de fil SaaS, du début à la fin',
    description: 'Rédigé par Nova pour le persona Directeur du Customer Success. Les noms et les entreprises sont fictifs.',
    subject: 'Signaux de churn dans vos tickets de support',
    email: {
      from: 'Sam chez Signalyst',
      to: 'Marco R., directeur CS',
      body: [
        'Bonjour Marco,',
        'La plupart des équipes CS apprennent qu’un compte est mécontent grâce à l’e-mail de résiliation. Signalyst lit les tickets de support et signale les comptes qui dérivent, généralement quelques semaines plus tôt.',
        'Un coup d’œil de 20 minutes sur ce qu’il signalerait dans vos données vaut-il le détour ?',
        'Sam',
      ],
    },
    reply: {
      from: 'Marco R.',
      body: 'Le timing est bon. Nous venons de perdre deux comptes que nous n’avions pas vu venir. Pouvez-vous me le montrer la semaine prochaine ?',
    },
    nova: {
      from: 'Sam chez Signalyst',
      body: ['Désolé pour ces deux comptes, Marco. Voici trois créneaux qui conviennent à Sam la semaine prochaine, dans votre fuseau horaire :'],
      slots: ['Mar. 10:00', 'Mer. 15:30', 'Jeu. 11:00'],
      close: 'Choisissez-en un et je vous envoie une invitation Google Meet.',
    },
    outcome: 'Classé comme Intéressé · rendez-vous réservé mercredi 15:30 avec Sam · lien Google Meet envoyé',
    notes: [
      { title: 'Part de leur problème', text: 'Un churn détecté trop tard est le problème central de la persona : l’e-mail commence donc par là.' },
      { title: 'Une demande modeste', text: 'Un coup d’œil de 20 minutes, pas un « appel rapide pour explorer les synergies ».' },
      { title: 'Répond comme un humain', text: 'Nova reprend ce que Marco a dit avant de proposer des créneaux.' },
      { title: 'Disponibilités réelles', text: 'Les créneaux proviennent du Google Agenda de Sam, affichés dans le fuseau horaire de Marco.' },
    ],
  },
  plays: {
    title: 'Trois approches qui fonctionnent dans le SaaS',
    items: [
      { title: 'Router les démos par segment', text: 'Envoyez les prospects grands comptes aux AE grands comptes et les petits comptes à l’équipe PME, avec des plafonds hebdomadaires par commercial.' },
      { title: 'Relancer après les webinaires', text: 'Importez les listes de participants et laissez Nova relancer personnellement pendant que l’intérêt est vif.' },
      { title: 'Reprendre les prospects « pas maintenant »', text: 'Les réponses du type « le trimestre prochain » sont mises en attente et reprises au moment venu.' },
    ],
  },
  compliance: {
    title: 'Points de conformité pour la prospection SaaS',
    points: [
      'Chaque e-mail comprend un lien de désinscription, un en-tête List-Unsubscribe et votre adresse postale, exigés par les règles américaines CAN-SPAM.',
      'Dans l’UE et au Royaume-Uni, les règles de prospection B2B à froid diffèrent selon les pays ; certaines exigent un consentement préalable. Vérifiez où sont établis vos prospects.',
      'Ne citez pas de clients et ne mentionnez pas leurs résultats sans autorisation écrite.',
      'Les désinscriptions sont respectées immédiatement, dans toutes les campagnes.',
    ],
    note: 'Informations générales, ne constituant pas un conseil juridique.',
  },
  faqs: [
    {
      question: 'Les démos peuvent-elles être confiées à différents account executives selon le segment ?',
      answer: 'Oui. Le routage du calendrier peut attribuer les rendez-vous par segment ou par responsable, ou utiliser les modes en rotation, pondéré ou au premier créneau disponible.',
    },
    {
      question: 'Nova peut-il éviter de citer des concurrents ?',
      answer: 'Oui. Chaque persona comporte des sujets à éviter, et Nova les respecte à la rédaction.',
    },
    {
      question: 'Cela fonctionne-t-il pour les entreprises en product-led growth ?',
      answer: 'Oui, pour la partie accompagnée par les ventes : atteindre les comptes qui correspondent à votre client idéal et réserver des démos avec votre équipe commerciale.',
    },
  ],
  cta: { title: 'Remplissez les agendas de vos AE de démos', description: 'Voyez Nova rédiger pour votre produit SaaS lors d’une démo de 30 minutes.' },
}
