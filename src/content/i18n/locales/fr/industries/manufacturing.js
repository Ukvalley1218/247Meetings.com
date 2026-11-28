// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold e-mail pour les entreprises industrielles | 247Meetings',
    description:
      'Prospection pour les fabricants et fournisseurs : e-mails techniques et précis aux responsables de site et des achats, relances patientes et rendez-vous pris automatiquement.',
  },
  hero: {
    eyebrow: 'Pour l’industrie',
    title: 'Prospection pour les fabricants et fournisseurs',
    description:
      'Les directeurs de site et les services achats ne lisent pas les formules creuses. Nova rédige des e-mails précis et techniques, relance tout au long de cycles d’achat longs et prend rendez-vous avec le bon ingénieur ou responsable de compte.',
    pains: ['Les ventes dépendent des salons professionnels', 'Des cycles d’achat longs', 'Les acheteurs techniques ignorent les messages génériques'],
  },
  personas: {
    title: 'Deux acheteurs qu’un fournisseur industriel peut viser',
    description: 'Personas d’exemple pour un fournisseur de pièces usinées de précision.',
    items: [
      {
        title: 'Responsable achats',
        company: 'Fabricant d’équipements industriels, de 200 à 2 000 salariés',
        pain: 'Des fournisseurs uniques et des délais longs qui mettent la production en danger.',
        tone: 'Factuel et concis. Spécifications et délais, pas d’adjectifs.',
        angle: 'Une seconde source fiable avec des délais clairs.',
      },
      {
        title: 'Directeur de site',
        company: 'Site de production de taille moyenne',
        pain: 'Arrêts imprévus dans l’attente de pièces de rechange.',
        tone: 'Pragmatique et direct. Reconnaissez qu’ils dirigent un atelier.',
        angle: 'Des pièces de rechange plus rapides et moins d’arrêts de ligne.',
      },
    ],
  },
  thread: {
    title: 'Un exemple d’échange pour l’industrie',
    description: 'Rédigé par Nova pour le persona Responsable achats. Les noms sont fictifs.',
    subject: 'Seconde source pour des carters usinés',
    email: {
      from: 'Erik chez Partline',
      to: 'Anna B., responsable achats',
      body: [
        'Bonjour Anna,',
        'De nombreux constructeurs d’équipements dépendent d’un seul fournisseur de carters usinés, et le ressentent lorsque les délais glissent. Partline usine les carters selon plan, avec des délais annoncés dès le départ.',
        'Comparer avec nous une pièce récente vous aiderait-il ?',
        'Erik',
      ],
    },
    reply: { from: 'Anna B.', body: 'Nous revoyons nos fournisseurs ce trimestre. Pouvez-vous faire un appel avec notre ingénieur la semaine prochaine ?' },
    nova: {
      from: 'Erik chez Partline',
      body: ['Bien sûr, Anna. Voici des créneaux la semaine prochaine qui conviennent à Erik (votre fuseau horaire), et vous pouvez ajouter votre ingénieur :'],
      slots: ['Mar. 09:00', 'Mer. 13:00', 'Jeu. 15:00'],
      close: 'Choisissez-en un et je vous envoie une invitation Google Meet.',
    },
    outcome: 'Classé comme Intéressé · rendez-vous réservé mercredi 13:00 avec Erik · lien Google Meet envoyé',
    notes: [
      { title: 'Précis sur la pièce', text: 'Il nomme une catégorie de composant, et non des « solutions industrielles ».' },
      { title: 'Une étape suivante concrète', text: 'Comparer une vraie pièce est un oui facile pour les achats.' },
      { title: 'Invite l’ingénieur', text: 'Nova a laissé de la place à un second participant du groupe d’achat.' },
      { title: 'Aucune surpromesse', text: 'Les délais sont « annoncés dès le départ », pas promis.' },
    ],
  },
  plays: {
    title: 'Trois approches qui fonctionnent dans l’industrie',
    items: [
      { title: 'Après les salons', text: 'Importez la liste des badges scannés et relancez personnellement dans les jours qui suivent.' },
      { title: 'Revues fournisseurs', text: 'Mettez en attente les réponses du type « nous revoyons au T3 » et reprenez contact au début de la revue.' },
      { title: 'Rendez-vous prêts pour l’ingénierie', text: 'Routez les prospects techniques vers les ingénieurs d’application, et les prospects commerciaux vers les ventes.' },
    ],
  },
  compliance: {
    title: 'Points de conformité pour la prospection industrielle',
    points: [
      'Ne mentionnez que les certifications et normes que vous détenez réellement.',
      'Indiquez les délais et les spécifications avec exactitude ; évitez les garanties que vous ne pourriez pas tenir.',
      'Ne citez pas de clients ni leurs pièces sans autorisation.',
      'Chaque e-mail comprend un lien de désinscription et votre adresse postale.',
    ],
    note: 'Informations générales, ne constituant pas un conseil juridique.',
  },
  faqs: [
    { question: 'Nova peut-il rédiger des e-mails techniques ?', answer: 'Oui, à partir de ce que vous indiquez dans les détails du produit et du persona. Plus vos données sont précises, plus les e-mails le seront.' },
    { question: 'Peut-on relancer après les salons ?', answer: 'Oui. Importez le CSV des visiteurs ou des badges scannés et lancez une campagne de relance.' },
    { question: 'Les rendez-vous peuvent-ils inclure un ingénieur ?', answer: 'Oui. Les prospects peuvent ajouter des collègues à l’invitation, et le routage peut orienter les prospects techniques vers des ingénieurs.' },
  ],
  cta: { title: 'Alimenter le pipeline entre deux salons', description: 'Voyez Nova rédiger pour un industriel lors d’une démo.' },
}
