// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold e-mail pour les entreprises de logistique et de transport | 247Meetings',
    description:
      'Prospection pour les prestataires logistiques : e-mails précis aux responsables supply chain et opérations, relances persistantes et rendez-vous pris automatiquement.',
  },
  hero: {
    eyebrow: 'Pour la logistique',
    title: 'Prospection pour la logistique, le transport et la supply chain',
    description:
      'Les chargeurs restent fidèles à leurs transporteurs et partenaires jusqu’à ce que quelque chose casse. Nova vous maintient face aux responsables supply chain avec des e-mails précis et opportuns, pour que vous soyez le premier appel lorsqu’ils revoient leurs partenaires.',
    pains: ['Les chargeurs changent rarement de partenaire', 'Des ventes liées aux cycles d’appels d’offres', 'Les responsables opérationnels ne sont jamais à leur bureau'],
  },
  personas: {
    title: 'Deux acheteurs qu’une entreprise de logistique peut viser',
    description: 'Personas d’exemple pour un prestataire régional de transport et d’entreposage.',
    items: [
      {
        title: 'Directeur supply chain',
        company: 'Industriel ou distributeur qui expédie à l’échelle nationale',
        pain: 'Des créneaux de livraison manqués et peu de visibilité sur les envois.',
        tone: 'Opérationnel et précis. Lignes, volumes et niveaux de service.',
        angle: 'Une capacité fiable sur leurs lignes les plus chargées.',
      },
      {
        title: 'Directeur des opérations',
        company: 'Marque e-commerce ou distributeur qui travaille avec un 3PL',
        pain: 'Capacité en haute saison et coûts en hausse.',
        tone: 'Direct et pragmatique.',
        angle: 'Un partenaire de secours avant la haute saison, pas pendant.',
      },
    ],
  },
  thread: {
    title: 'Un exemple d’échange pour la logistique',
    description: 'Rédigé par Nova pour le persona Directeur supply chain. Les noms sont fictifs.',
    subject: 'Capacité sur vos lignes du Midwest avant la haute saison',
    email: {
      from: 'Hannah chez Routelane',
      to: 'Victor N., directeur supply chain',
      body: [
        'Bonjour Victor,',
        'Les chargeurs au volume important dans le Midwest peinent souvent à trouver de la capacité dans les semaines qui précèdent la haute saison. Routelane assure du transport régional programmé sur ces lignes, avec un suivi que votre équipe peut consulter.',
        'Cela vaut-il la peine de comparer nos notes avant votre prochaine revue de transporteurs ?',
        'Hannah',
      ],
    },
    reply: { from: 'Victor N.', body: 'Nous revoyons nos transporteurs le mois prochain. Envoyez-moi quelques créneaux et incluez notre responsable logistique.' },
    nova: {
      from: 'Hannah chez Routelane',
      body: ['Merci, Victor. Voici des créneaux pour Hannah (votre fuseau horaire) ; n’hésitez pas à ajouter votre responsable logistique à l’invitation :'],
      slots: ['Lun. 09:30', 'Mer. 14:00', 'Jeu. 10:00'],
      close: 'Choisissez-en un et je vous envoie une invitation Google Meet.',
    },
    outcome: 'Classé comme Intéressé · rendez-vous réservé mercredi 14:00 avec Hannah · lien Google Meet envoyé',
    notes: [
      { title: 'Spécifique à la ligne', text: 'Il mentionne les lignes et les délais qui comptent pour ce chargeur.' },
      { title: 'Calé sur la revue', text: 'Les revues de transporteurs sont la fenêtre pour gagner des affaires.' },
      { title: 'Fait venir l’équipe', text: 'Nova a facilité l’ajout du responsable logistique.' },
      { title: 'Aucune garantie', text: 'Il propose de la visibilité et une capacité programmée, pas des délais de livraison promis.' },
    ],
  },
  plays: {
    title: 'Trois approches qui fonctionnent dans la logistique',
    items: [
      { title: 'Avant la haute saison', text: 'Contactez les chargeurs pendant qu’ils planifient leur capacité, pas pendant qu’ils gèrent l’urgence.' },
      { title: 'Personas par ligne', text: 'Rédigez par région et type de fret pour que chaque e-mail soit précis.' },
      { title: 'Calendrier des appels d’offres', text: 'Mettez en attente les réponses du type « nous revoyons au printemps » et revenez à l’ouverture de la revue.' },
    ],
  },
  compliance: {
    title: 'Points de conformité pour la prospection logistique',
    points: [
      'Évitez de garantir des délais de livraison ou des tarifs que vous ne pouvez pas engager par écrit.',
      'Ne citez pas de chargeurs ni leurs volumes sans autorisation.',
      'Les règles applicables aux e-mails B2B diffèrent selon les pays ; vérifiez où sont établis vos prospects.',
      'Chaque e-mail comprend un lien de désinscription et votre adresse postale.',
    ],
    note: 'Informations générales, ne constituant pas un conseil juridique.',
  },
  faqs: [
    { question: 'Les e-mails peuvent-ils être spécifiques à une région ou à une ligne ?', answer: 'Oui. Créez des personas par région ou type de fret, et Nova rédige pour chacun.' },
    { question: 'Les rendez-vous peuvent-ils être confiés à des commerciaux régionaux ?', answer: 'Oui. Le routage de l’agenda peut attribuer les rendez-vous par segment ou par responsable.' },
    { question: 'Nos acheteurs revoient leurs partenaires une fois par an. La prospection en vaut-elle la peine ?', answer: 'Oui, si vous êtes en contact avant la revue. Les réponses mises en attente vous assurent de revenir au bon moment.' },
  ],
  cta: { title: 'Soyez le premier appel lors de la prochaine revue de transporteurs', description: 'Voyez Nova rédiger pour un prestataire logistique lors d’une démo.' },
}
