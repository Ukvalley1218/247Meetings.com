// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold e-mail pour les cabinets de conseil | 247Meetings',
    description:
      'Prospection pour les cabinets de conseil : e-mails réfléchis au niveau des associés, relances qui ne paraissent jamais insistantes et rendez-vous de découverte placés directement dans les agendas des associés.',
  },
  hero: {
    eyebrow: 'Pour le conseil',
    title: 'Prospection pour les cabinets de conseil, avec la voix d’un associé',
    description:
      'Le conseil se vend sur la confiance, et les associés n’ont pas le temps de prospecter. Nova rédige des e-mails réfléchis, d’égal à égal, relance sans pression et place les premiers échanges directement dans les agendas des associés.',
    pains: ['Le pipeline dépend des réseaux de quelques associés', 'Pas le temps de prospecter entre deux missions', 'Une activité très irrégulière'],
  },
  personas: {
    title: 'Deux acheteurs qu’un cabinet de conseil peut viser',
    description: 'Personas d’exemple pour un cabinet de conseil en opérations.',
    items: [
      {
        title: 'Directeur des opérations (COO)',
        company: 'ETI, entre 500 et 5 000 salariés',
        pain: 'Un programme de transformation qui s’est essoufflé.',
        tone: 'D’égal à égal et réfléchi. D’abord une idée, ensuite les services.',
        angle: 'Une observation précise sur les raisons pour lesquelles des programmes comme le sien s’essoufflent.',
      },
      {
        title: 'Directeur de la stratégie',
        company: 'Entreprise en forte croissance qui prépare sa prochaine étape',
        pain: 'Trop de priorités et pas assez de capacité pour les évaluer.',
        tone: 'Concis et analytique.',
        angle: 'Une méthode structurée pour décider, pas davantage de diapositives.',
      },
    ],
  },
  thread: {
    title: 'Un exemple d’échange pour le conseil',
    description: 'Rédigé par Nova pour le persona COO. Les noms et les cabinets sont fictifs.',
    subject: 'Pourquoi les programmes opérationnels s’essoufflent la deuxième année',
    email: {
      from: 'Claire chez Halden Partners',
      to: 'Peter M., COO',
      body: [
        'Bonjour Peter,',
        'Les programmes opérationnels s’essoufflent souvent la deuxième année, quand les gains rapides sont acquis et que les responsabilités deviennent floues. Nous aidons les COO à redéfinir les responsabilités et le rythme sans repartir de zéro.',
        'Un échange de 30 minutes vous serait-il utile ?',
        'Claire',
      ],
    },
    reply: { from: 'Peter M.', body: 'C’est exactement notre situation. Je veux bien en parler, mais j’aimerais d’abord comprendre votre approche.' },
    nova: {
      from: 'Claire chez Halden Partners',
      body: ['C’est compréhensible, Peter. Claire peut vous présenter l’approche lors d’un court échange. Voici quelques créneaux (votre fuseau horaire) :'],
      slots: ['Lun. 11:00', 'Mar. 15:00', 'Ven. 10:00'],
      close: 'Choisissez-en un et je vous envoie une invitation Google Meet.',
    },
    outcome: 'Classé comme Intéressé · rendez-vous réservé mardi 15:00 avec Claire · lien Google Meet envoyé',
    notes: [
      { title: 'D’abord une idée', text: 'Il s’ouvre sur une observation, pas sur une liste de services.' },
      { title: 'Ton d’égal à égal', text: 'Rédigé comme par un associé, pas comme par une équipe commerciale.' },
      { title: 'Répond à l’objection', text: 'Peter voulait comprendre l’approche, donc l’échange est présenté dans ce sens.' },
      { title: 'Agenda de l’associé', text: 'Le routage réserve avec l’associé qui suit ce secteur.' },
    ],
  },
  plays: {
    title: 'Trois approches qui fonctionnent dans le conseil',
    items: [
      { title: 'Comptes suivis par un associé', text: 'Routez les rendez-vous selon le responsable, pour que chaque associé garde ses relations.' },
      { title: 'Relances fondées sur un contenu', text: 'Relancez avec une perspective ou un point de vue, pas avec un simple « je reviens vers vous ».' },
      { title: 'Transmettre les réponses délicates', text: 'Les questions de prix et de périmètre sont confiées à un associé, pas à une réponse automatique.' },
    ],
  },
  compliance: {
    title: 'Points de conformité pour la prospection dans le conseil',
    points: [
      'Ne citez jamais des missions, des noms ou des résultats clients sans autorisation.',
      'Certaines professions, comme le droit et l’expertise comptable, encadrent la sollicitation de clients. Consultez les recommandations de votre ordre professionnel.',
      'Évitez de promettre des résultats ou des économies précis.',
      'Chaque e-mail comprend un lien de désinscription et votre adresse postale.',
    ],
    note: 'Informations générales, ne constituant pas un conseil juridique ou professionnel.',
  },
  faqs: [
    { question: 'Cela ressemblera-t-il à un e-mail commercial ?', answer: 'Non, si votre persona indique le contraire. Définissez un ton d’égal à égal et les sujets à éviter, et approuvez les premiers brouillons jusqu’à ce que le résultat soit juste.' },
    { question: 'Chaque associé peut-il garder ses propres comptes ?', answer: 'Oui. Le routage par responsable réserve les rendez-vous avec l’associé qui suit le compte.' },
    { question: 'Qu’en est-il des questions de périmètre et de prix ?', answer: 'Elles sont transmises à une personne au lieu de recevoir une réponse automatique.' },
  ],
  cta: { title: 'Plus de rendez-vous, sans que les associés prospectent', description: 'Voyez Nova rédiger avec la voix d’un associé lors d’une démo.' },
}
