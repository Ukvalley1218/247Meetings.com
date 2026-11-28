// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold e-mail pour les entreprises qui vendent au e-commerce | 247Meetings',
    description:
      'Prospection B2B pour les agences, applications et prestataires qui vendent à des marques en ligne : e-mails personnels aux responsables e-commerce et rendez-vous pris automatiquement.',
  },
  hero: {
    eyebrow: 'Pour le e-commerce',
    title: 'Prospection auprès des marques en ligne et des distributeurs',
    description:
      'Si vous vendez à des marques e-commerce, vos acheteurs reçoivent sans cesse des propositions. Nova rédige des e-mails sur leur boutique et leur saison, relance au bon moment et programme des échanges avec votre équipe.',
    pains: ['Des fondateurs de marques noyés sous les propositions de fournisseurs', 'La haute saison interrompt toute conversation', 'Les agences se disputent les mêmes listes'],
  },
  personas: {
    title: 'Deux acheteurs qu’un fournisseur e-commerce peut viser',
    description: 'Personas d’exemple pour un éditeur de logiciels d’expédition et de retours. Contacts B2B uniquement.',
    items: [
      {
        title: 'Responsable e-commerce',
        company: 'Marque en vente directe, chiffre d’affaires de plusieurs millions',
        pain: 'Les retours rognent la marge et le temps du service client.',
        tone: 'Rapide et précis. Ils raisonnent en conversion et en marge.',
        angle: 'Moins de coûts de retour et moins de demandes « où est ma commande ? ».',
      },
      {
        title: 'Fondateur',
        company: 'Marque Shopify en croissance, de 5 à 30 collaborateurs',
        pain: 'Trop de temps sur l’opérationnel et pas assez sur la croissance.',
        tone: 'Décontracté et direct, de fondateur à fondateur.',
        angle: 'Des heures récupérées chaque semaine sur les expéditions et les retours.',
      },
    ],
  },
  thread: {
    title: 'Un exemple d’échange e-commerce',
    description: 'Rédigé par Nova pour le persona Responsable e-commerce. Les noms et les marques sont fictifs.',
    subject: 'Les retours après vos soldes d’été',
    email: {
      from: 'Mia chez Parcelith',
      to: 'Oscar L., responsable e-commerce',
      body: [
        'Bonjour Oscar,',
        'Les marques de votre taille constatent souvent une hausse des retours deux semaines après une grande vente, au moment où l’équipe est déjà sous tension. Parcelith automatise les étiquettes de retour et les mises à jour « où est ma commande ? ».',
        'Cela vaut-il un rapide coup d’œil avant la prochaine vente ?',
        'Mia',
      ],
    },
    reply: { from: 'Oscar L.', body: 'Tombe à pic. Nous préparons justement les soldes d’automne. Peut-on en parler cette semaine ?' },
    nova: {
      from: 'Mia chez Parcelith',
      body: ['Excellent timing, Oscar. Voici des créneaux cette semaine avec Mia (votre fuseau horaire) :'],
      slots: ['Mer. 11:00', 'Jeu. 14:00', 'Ven. 09:30'],
      close: 'Choisissez-en un et je vous envoie une invitation Google Meet.',
    },
    outcome: 'Classé comme Intéressé · rendez-vous réservé jeudi 14:00 avec Mia · lien Google Meet envoyé',
    notes: [
      { title: 'Lié à leur calendrier', text: 'Il évoque la saison des soldes, autour de laquelle toutes les marques s’organisent.' },
      { title: 'Un seul problème', text: 'Les retours après une vente, et non une liste de fonctionnalités.' },
      { title: 'Réponse rapide', text: 'Oscar voulait cette semaine, et Nova a proposé cette semaine.' },
      { title: 'Évite la haute saison', text: 'La campagne a été programmée pendant la phase de préparation, pas pendant le rush.' },
    ],
  },
  plays: {
    title: 'Trois approches qui fonctionnent dans le e-commerce',
    items: [
      { title: 'Planifier autour de la haute saison', text: 'Lancez les campagnes pendant les phases de préparation et mettez les réponses en attente pendant le rush.' },
      { title: 'Personas par plateforme', text: 'Écrivez différemment aux marques selon leur plateforme de boutique et leur taille.' },
      { title: 'Fondateur ou équipe', text: 'Des personas distincts pour les fondateurs et pour les responsables e-commerce des grandes marques.' },
    ],
  },
  compliance: {
    title: 'Points de conformité pour la prospection e-commerce',
    points: [
      'Utilisez 247Meetings pour contacter des entreprises, pas des consommateurs. L’e-mailing grand public est soumis à des règles de consentement plus strictes.',
      'N’utilisez pas de listes de clients d’autres marques ni de données de consommateurs collectées sur le web.',
      'Évitez de promettre des hausses précises de conversion ou de chiffre d’affaires.',
      'Chaque e-mail comprend un lien de désinscription et votre adresse postale.',
    ],
    note: 'Informations générales, ne constituant pas un conseil juridique.',
  },
  faqs: [
    { question: 'Peut-on envoyer cela à des consommateurs ?', answer: 'Non. 247Meetings sert à la prospection B2B auprès d’entreprises. Pour les consommateurs, utilisez votre plateforme d’e-mailing, avec leur consentement.' },
    { question: 'Peut-on mettre en pause pendant le Black Friday ?', answer: 'Oui. Vous pouvez mettre les campagnes en pause à tout moment, et les réponses « pas maintenant » sont mises en attente puis reprises plus tard.' },
    { question: 'Les agences peuvent-elles gérer cela pour plusieurs marques ?', answer: 'Oui. Les agences peuvent disposer d’un espace de travail distinct par client.' },
  ],
  cta: { title: 'Atteindre les marques au bon moment', description: 'Voyez Nova rédiger pour un fournisseur e-commerce lors d’une démo.' },
}
