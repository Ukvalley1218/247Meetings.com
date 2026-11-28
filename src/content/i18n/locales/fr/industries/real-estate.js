// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold e-mail pour les acteurs de l’immobilier | 247Meetings',
    description:
      'Prospection B2B pour les entreprises qui vendent aux agences immobilières, gestionnaires de biens et promoteurs : e-mails personnels, relances régulières et rendez-vous pris automatiquement.',
  },
  hero: {
    eyebrow: 'Pour l’immobilier',
    title: 'Prospection auprès des agences, gestionnaires de biens et promoteurs',
    description:
      'Les entreprises immobilières reposent sur les relations et sont toujours sollicitées. Nova rédige des e-mails B2B personnels aux personnes qui les dirigent, relance entre deux transactions et prend rendez-vous quand elles sont disponibles.',
    pains: ['Les décideurs sont en visite toute la journée', 'Les relations prennent des mois à se construire', 'Une attention qui varie selon les saisons'],
  },
  personas: {
    title: 'Deux acheteurs qu’un prestataire immobilier peut viser',
    description: 'Personas d’exemple pour une entreprise qui vend un logiciel de gestion locative.',
    items: [
      {
        title: 'Directeur de la gestion locative',
        company: 'Parc résidentiel, de 500 à 5 000 lots',
        pain: 'Les demandes de maintenance et les messages des locataires sont éparpillés dans les boîtes de réception.',
        tone: 'Amical et pragmatique. Ils privilégient le temps gagné aux fonctionnalités.',
        angle: 'Moins d’appels de locataires et des interventions plus rapides.',
      },
      {
        title: 'Dirigeant d’agence immobilière',
        company: 'Agence indépendante, de 10 à 50 conseillers',
        pain: 'Les conseillers perdent des prospects entre les outils.',
        tone: 'La relation d’abord, court et personnel.',
        angle: 'Davantage des prospects déjà existants transformés en mandats.',
      },
    ],
  },
  thread: {
    title: 'Un exemple d’échange pour l’immobilier',
    description: 'Rédigé par Nova pour le persona Directeur de la gestion locative. Les noms sont fictifs.',
    subject: 'Demandes de maintenance sur 1 200 lots',
    email: {
      from: 'Leo chez Keyline',
      to: 'Maria S., directrice de la gestion locative',
      body: [
        'Bonjour Maria,',
        'Gérer 1 200 lots signifie généralement que les demandes de maintenance arrivent à la fois par téléphone, e-mail et SMS. Keyline les regroupe dans une seule file et tient les locataires informés automatiquement.',
        'Un coup d’œil de 20 minutes vous tenterait-il ?',
        'Leo',
      ],
    },
    reply: { from: 'Maria S.', body: 'Ça pourrait être intéressant. Je suis en visite sur les biens presque tous les jours, un créneau en fin d’après-midi serait-il possible ?' },
    nova: {
      from: 'Leo chez Keyline',
      body: ['Bien sûr, Maria. Voici quelques créneaux en fin d’après-midi (votre fuseau horaire) :'],
      slots: ['Lun. 16:30', 'Mer. 17:00', 'Jeu. 16:00'],
      close: 'Choisissez celui qui vous convient et je vous envoie une invitation Google Meet.',
    },
    outcome: 'Classé comme Intéressé · rendez-vous réservé jeudi 16:00 avec Leo · lien Google Meet envoyé',
    notes: [
      { title: 'Prend en compte leur taille', text: 'Il fait référence à la taille du parc, un élément important pour ce persona.' },
      { title: 'S’adapte à leur journée', text: 'Nova a proposé les créneaux de fin d’après-midi demandés par Maria.' },
      { title: 'Un bénéfice clair', text: 'Moins de demandes dispersées, expliquées en une phrase.' },
      { title: 'Ton relationnel', text: 'Court et amical, comme entre pairs, pas comme une présentation commerciale.' },
    ],
  },
  plays: {
    title: 'Trois approches qui fonctionnent dans l’immobilier',
    items: [
      { title: 'Campagnes saisonnières', text: 'Calez les campagnes sur les mois plus calmes et mettez en attente les réponses de la haute saison.' },
      { title: 'Personas selon la taille du parc', text: 'Écrivez différemment aux petites agences et aux grandes sociétés de gestion.' },
      { title: 'Conseillers locaux', text: 'Routez les rendez-vous par région pour que les prospects échangent avec quelqu’un qui connaît leur marché.' },
    ],
  },
  compliance: {
    title: 'Points de conformité pour la prospection immobilière',
    points: [
      'Utilisez 247Meetings pour de la prospection interentreprises, pas pour du marketing auprès d’acquéreurs ou de locataires.',
      'Évitez les promesses sur la valeur des biens, les rendements ou les loyers.',
      'Les règles sur les e-mails non sollicités varient selon les pays ; vérifiez où se trouvent vos prospects.',
      'Chaque e-mail comprend un lien de désinscription et votre adresse postale.',
    ],
    note: 'Informations générales, ne constituant pas un conseil juridique.',
  },
  faqs: [
    { question: 'Peut-on écrire à des acquéreurs ou à des locataires ?', answer: '247Meetings est conçu pour la prospection B2B auprès d’entreprises. Le marketing grand public obéit à d’autres règles et relève d’autres outils.' },
    { question: 'Les rendez-vous peuvent-ils être confiés à des conseillers locaux ?', answer: 'Oui. Le routage du calendrier peut attribuer les rendez-vous par segment ou par responsable, pour que les prospects locaux soient pris en charge par des conseillers locaux.' },
    { question: 'Notre marché est saisonnier. Peut-on mettre les campagnes en pause ?', answer: 'Oui. Vous pouvez mettre en pause et relancer les campagnes à tout moment, et les prospects mis en attente sont recontactés plus tard.' },
  ],
  cta: { title: 'Plus d’échanges avec les acteurs de l’immobilier', description: 'Voyez Nova rédiger pour un prestataire immobilier lors d’une démo.' },
}
