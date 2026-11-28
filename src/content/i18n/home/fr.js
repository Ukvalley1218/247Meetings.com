// DRAFT translation by Claude — needs native-speaker review before launch.
/** Home page text in fr. Same shape as en.js; anything missing falls back to English. */
export default {
  days: ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'],

  intro: {
    ariaLabel: 'Animation d’introduction',
  },

  globe: {
    srDescription: 'Nova envoie chaque e-mail à 09:42 dans le fuseau horaire du prospect, puis lit les réponses et planifie le rendez-vous.',
    timeCaption: 'dans le fuseau horaire de chaque prospect',
    legend: ['E-mail envoyé à 09:42, heure locale', 'Réponse lue', 'Rendez-vous pris'],
    labels: {
      sent: '{city} · {time} · envoyé',
      replied: '{city} · a répondu',
      booked: '{city} · Rendez-vous pris',
      bookedAt: 'Rendez-vous pris · {city} · {slot}',
    },
  },

  logoStrip: {
    ariaLabel: 'Clients',
    title: 'Ces équipes décrochent des rendez-vous avec Nova',
  },

  story: {
    eyebrow: 'Exemple · un prospect',
    title: 'Un prospect, une journée',
    description:
      'Suivez un prospect fictif, Dana R., du premier e-mail de Nova jusqu’au rendez-vous dans l’agenda de votre commercial. Toutes les heures sont celles de son fuseau horaire.',
    leadRole: 'VP Finances',
    email: {
      subject: 'Une clôture mensuelle plus rapide ?',
      lines: [
        'Bonjour Dana, je dirige une petite équipe qui aide les responsables financiers à accélérer la clôture.',
        'Un appel de 20 minutes la semaine prochaine vous serait-il utile ?',
      ],
    },
    reply: 'Cela semble pertinent. Pourrions-nous en parler la semaine prochaine ?',
    replyTypes: ['Objection', 'Pas maintenant', 'Absent du bureau', 'Désinscription', 'Appelez-moi', 'Transféré', 'Intéressé'],
    booked: 'Lien Google Meet envoyé · rappels 24 h et 1 h avant',
    beats: [
      {
        label: 'Rédaction',
        title: 'Nova rédige le premier e-mail',
        text: 'Rédigé à partir du profil de votre entreprise, de votre produit et de votre persona, ainsi que de ce que Nova sait de Dana, puis vérifié contre les déclencheurs de spam.',
        detail:
          'Exemple d’e-mail à Dana R., VP Finances. Objet : Une clôture mensuelle plus rapide ? Bonjour Dana, je dirige une petite équipe qui aide les responsables financiers à accélérer la clôture. Un appel de 20 minutes la semaine prochaine vous serait-il utile ?',
      },
      {
        label: 'Envoyé',
        title: 'Envoyé depuis votre propre boîte mail',
        text: 'Il part de votre boîte mail Google Workspace à 09:42 dans le fuseau horaire de Dana, pendant la plage d’envoi de 9:00 à 17:00 en semaine.',
      },
      {
        label: 'Réponse',
        title: 'Dana répond',
        text: 'La réponse est rattachée à sa fiche prospect et à son fil, et les relances restantes de sa séquence s’arrêtent.',
        detail: 'Sa réponse : « Cela semble pertinent. Pourrions-nous en parler la semaine prochaine ? »',
      },
      {
        label: 'Classée',
        title: 'Lue et classée : Intéressé',
        text: 'Nova classe chaque réponse dans l’un des neuf types, chacun associé à sa propre action. Vous pouvez reclasser n’importe quelle réponse.',
        detail: 'Type de réponse : Intéressé.',
      },
      {
        label: 'Créneaux',
        title: 'Trois créneaux proposés',
        text: 'Nova répond dans le même fil avec de vrais créneaux libres tirés du Google Calendar de votre commercial.',
        detail: 'Créneaux proposés : {slots}.',
      },
      {
        label: 'Planifié',
        title: 'Rendez-vous pris',
        text: 'Dana choisit mardi à 10:00. Le rendez-vous arrive dans l’agenda de votre commercial avec un lien Google Meet, et des rappels sont envoyés 24 heures et 1 heure avant.',
        detail: 'Lien Google Meet envoyé · rappels 24 h et 1 h avant.',
      },
    ],
    list: {
      step: '{n}/{total} · {label}',
      typesIntro: 'Neuf types de réponses. Celle-ci est :',
    },
    pinned: {
      example: 'Exemple',
      localTime: 'Heure locale de Dana',
      sendingWindow: 'Plage d’envoi, en semaine de 09:00 à 17:00',
      step: '{n} sur {total} · {label}',
      threadWith: 'Fil avec Dana R., VP Finances',
      status: ['Rédaction', 'Envoyé', 'Réponse reçue', 'Intéressé', 'Créneaux proposés', 'Planifié'],
    },
    screen: {
      to: 'À',
      draftedBy: 'Rédigé par Nova',
      subject: 'Objet :',
      spamChecked: 'Vérifié contre les déclencheurs de spam',
      send: 'Envoyer',
      you: 'Vous',
      sentTo: 'À {name} · {day} {time}, son heure',
      sent: 'Envoyé',
      sentFrom: 'Envoyé depuis votre boîte mail Google Workspace',
      followUpScheduled: 'Relance 1 programmée',
      followUpsStopped: 'Relances arrêtées : Dana a répondu',
      replyType: 'Type de réponse',
      novaInThread: 'Nova, dans le même fil',
      slotsMessage: 'Ravie que cela vous intéresse, Dana. L’un de ces créneaux vous convient-il ?',
      repsCalendar: 'Agenda du commercial',
      nextWeek: 'semaine prochaine',
    },
  },

  howItWorks: {
    eyebrow: 'Comment ça marche',
    title: 'Configurez une fois. Nova s’occupe du reste.',
    description: 'Quatre étapes, de la boîte de réception connectée aux rendez-vous dans votre agenda.',
    stepLabel: 'Étape {n} : ',
    steps: [
      { title: 'Connectez Google Workspace', text: 'Autorisez l’accès une seule fois. Nova envoie depuis vos propres boîtes mail et lit les réponses dans les mêmes fils.' },
      { title: 'Décrivez vos clients cibles', text: 'Ajoutez le profil de votre entreprise, vos produits et vos personas, puis importez vos prospects avec l’assistant CSV.' },
      { title: 'Choisissez un niveau d’autonomie', text: 'Commencez par vérifier chaque e-mail. Passez en mode entièrement automatique quand les brouillons vous inspirent confiance.' },
      { title: 'Nova planifie les rendez-vous', text: 'Chaque réponse reçoit une réponse, des créneaux sont proposés et les rendez-vous arrivent dans l’agenda de vos commerciaux.' },
    ],
  },

  featureGrid: {
    eyebrow: 'Fonctionnalités',
    title: 'Nova ne s’arrête pas à l’envoi',
    description: 'La plupart des outils envoient des e-mails. Nova gère aussi la réponse et planifie le rendez-vous.',
    learnMore: 'En savoir plus',
    learnMoreAbout: 'sur {title}',
    items: [
      {
        title: 'Rédaction d’e-mails par IA',
        text: 'Chaque e-mail est rédigé à partir du profil de votre entreprise, de votre produit, de votre persona, du prospect et du fil en cours, puis vérifié contre les déclencheurs de spam.',
      },
      {
        title: 'Des relances qui s’arrêtent à la réponse',
        text: 'Des séquences au calendrier défini envoient dans le même fil « Re: » et s’arrêtent dès que quelqu’un répond.',
      },
      {
        title: 'Chaque réponse traitée',
        text: 'Nova classe les réponses en neuf types, de « intéressé » à « menace juridique » en passant par « absent du bureau », et applique la bonne action pour chacun.',
      },
      {
        title: 'Planification automatique',
        text: 'Les créneaux libres proviennent de Google Calendar. Chaque rendez-vous inclut un lien Meet, une protection contre les doubles réservations et des rappels.',
      },
      {
        title: 'Répartition des agendas',
        text: 'Attribuez les rendez-vous au bon commercial par répartition circulaire, pondérée, séquentielle ou selon la première disponibilité.',
      },
      {
        title: 'Garde-fous de délivrabilité',
        text: 'Des plafonds de montée en charge, des vérifications DNS et un frein automatique sur les taux de rebond et de plaintes protègent votre domaine d’envoi.',
      },
    ],
  },

  replies: {
    eyebrow: 'Traitement des réponses',
    title: 'Chaque réponse, classée et traitée',
    description:
      'Nova lit chaque réponse, la classe dans l’un des neuf types et applique la bonne action : planifier, reporter, bloquer ou transférer à une personne.',
    incoming: 'Réponses entrantes',
    example: 'Exemple',
    play: 'Lancer les réponses',
    pause: 'Mettre les réponses en pause',
    pausedWhileLooking: 'En pause pendant que vous regardez',
    reading: 'Nova lit la réponse',
    justSorted: 'Tout juste classée',
    nineTypes: 'Neuf types de réponses',
    sorted: 'Classée :',
    hint: 'Cliquez sur un type pour voir comment Nova le traite',
    exampleReply: 'Exemple de réponse',
    whatNovaDoes: 'Ce que fait Nova',
    types: [
      { name: 'Intéressé', example: '« Ça semble utile, pouvons-nous en parler ? »', action: 'Propose des créneaux et planifie le rendez-vous', short: 'créneaux envoyés' },
      { name: 'Objection', example: '« Nous utilisons déjà un outil pour ça. »', action: 'Répond à l’objection, dans le cadre de votre playbook', short: 'répondu' },
      { name: 'Pas maintenant', example: '« Peut-être le trimestre prochain. »', action: 'Met le prospect en attente et le relance plus tard', short: 'en attente' },
      { name: 'Absent du bureau', example: '« De retour le 14. »', action: 'Met en pause et reprend après la date de retour', short: 'en pause jusqu’au retour' },
      { name: 'Désinscription', example: '« Merci de me retirer de votre liste. »', action: 'Bloque l’adresse immédiatement', short: 'bloquée' },
      { name: 'Menace juridique', example: '« Je vais signaler ceci. »', action: 'Arrête le fil et le confie à une personne', short: 'confiée à une personne' },
      { name: 'Appelez-moi', example: '« Appelez-moi, tout simplement. »', action: 'Confie le prospect à un commercial', short: 'confié à un commercial' },
      { name: 'Transféré', example: '« J’ajoute mon collègue Sam. »', action: 'Poursuit la conversation avec le nouveau contact', short: 'nouveau contact pris en charge' },
      { name: 'Non distribué', example: 'Avis d’échec de livraison', action: 'Bloque l’adresse et la comptabilise pour le frein automatique', short: 'bloquée, alimente le frein automatique' },
    ],
    stream: [
      { from: 'Maya, Acme', text: 'Ça semble utile, pouvons-nous en parler ?' },
      { from: 'Absent du bureau', text: 'Je suis absente jusqu’au 14, avec un accès limité à mes e-mails.' },
      { from: 'Jonas, Northwind', text: 'Nous utilisons déjà un outil pour ça.' },
      { from: 'Priya, Helix', text: 'Peut-être le trimestre prochain, les budgets sont fixés pour l’instant.' },
      { from: 'Leo, Brightpath', text: 'Merci de me retirer de votre liste.' },
      { from: 'Mail Delivery System', text: 'Échec de livraison : adresse introuvable.' },
      { from: 'Sara, Kinetic', text: 'Appelez-moi demain matin, tout simplement.' },
      { from: 'Tom, Orbital', text: 'J’ajoute mon collègue Sam, qui s’occupe de ce sujet.' },
      { from: 'Dan, Vertex', text: 'Jeudi me convient. Quelles heures avez-vous ?' },
      { from: 'R. Hale', text: 'Écrivez-moi encore une fois et je vais signaler ceci.' },
      { from: 'Absent du bureau', text: 'De retour lundi, je vous répondrai à ce moment-là.' },
      { from: 'Ana, Lumen', text: 'Intéressant. Pouvez-vous m’envoyer quelques créneaux ?' },
    ],
  },

  productTour: {
    eyebrow: 'Au cœur du produit',
    title: 'Voyez exactement ce que fait Nova',
    description: 'Quatre écrans que votre équipe utilisera chaque jour.',
    tablistLabel: 'Écrans du produit',
    tabs: [
      {
        label: 'Tableau de bord',
        title: 'Voyez ce que Nova a fait aujourd’hui',
        text: 'Envois, réponses, rendez-vous et chaque action de l’agent, au même endroit.',
        bullets: ['Statistiques de campagne et rapport annuel', 'Fil de chaque action de l’agent', 'Rendez-vous pris par campagne'],
        more: 'En savoir plus sur le tableau de bord',
      },
      {
        label: 'Approbations',
        title: 'Approuvez, modifiez ou rejetez en un clic',
        text: 'Aux niveaux d’autonomie inférieurs, les brouillons vous attendent ici.',
        bullets: ['Modifiez un brouillon avant de l’approuver', 'Approuvez en bloc toute une persona', 'Les motifs de rejet entraînent l’IA'],
        more: 'En savoir plus sur les approbations',
      },
      {
        label: 'Réponses',
        title: 'Chaque réponse classée et traitée',
        text: 'Chaque réponse reçoit un type, et chaque type, une action.',
        bullets: ['Neuf types de réponses, une action pour chacun', 'Désinscriptions bloquées automatiquement', 'Les menaces juridiques et les « appelez-moi » sont confiés à une personne'],
        more: 'En savoir plus sur les réponses',
      },
      {
        label: 'Rendez-vous',
        title: 'Des rendez-vous dans le bon agenda',
        text: 'Planifiés selon les disponibilités réelles, sans allers-retours.',
        bullets: ['Créneaux tirés des disponibilités Google Calendar', 'Lien Meet et rappels 24 h et 1 h avant', 'Relance en cas d’absence'],
        more: 'En savoir plus sur les rendez-vous',
      },
    ],
  },

  autonomyDial: {
    eyebrow: 'Niveaux d’autonomie',
    title: 'Vous décidez de ce que Nova fait seule',
    description: 'La plupart des équipes commencent au niveau 1, vérifient une semaine de brouillons, puis montent d’un niveau à la fois.',
    levels: [
      { title: 'Vérifier chaque e-mail', text: 'Nova rédige. Vous approuvez chaque e-mail avant son envoi.', review: 'Chaque e-mail', alone: 'Rédige et met en file' },
      {
        title: 'Vérifier les premiers e-mails seulement',
        text: 'Vous approuvez l’e-mail d’ouverture. Les relances et les réponses partent toutes seules.',
        review: 'Premiers e-mails seulement',
        alone: 'Relances et réponses',
      },
      { title: 'Modèles approuvés seulement', text: 'Nova envoie librement, mais uniquement à partir des modèles que vous avez validés.', review: 'Nouveaux modèles', alone: 'Envoie à partir des modèles approuvés' },
      { title: 'Pilote automatique complet', text: 'Nova envoie, répond et planifie seule. Les transferts vous reviennent toujours.', review: 'Transferts seulement', alone: 'Envoie, répond et planifie' },
    ],
    legend: 'Niveau d’autonomie',
    level: 'Niveau {n}',
    levelShort: 'N{n}',
    levelHeading: 'Niveau {n} : {title}',
    youReview: 'Vous vérifiez',
    novaAlone: 'Nova fait seule',
    summary: 'Dans cet exemple de lot de {total}, {waiting} attendent votre approbation, {handoffs} est confié à une personne et {sent} sont envoyés par Nova.',
    counters: { waiting: 'En attente de votre part', sent: 'Envoyés par Nova', handoffs: 'Confiés à une personne' },
    example: 'Exemple',
    play: 'Lancer les e-mails',
    pause: 'Mettre les e-mails en pause',
    track: { nova: 'Nova', check: 'Contrôle d’approbation', sent: 'Envoyé' },
    waitingLane: 'En attente de votre approbation',
    approveAll: 'Tout approuver',
    nothingWaiting: 'Rien en attente. Nova les envoie seule.',
    more: 'et {n} de plus',
    handoffLane: 'Confiés à une personne',
    handoffNote: 'Les demandes d’appel, les menaces juridiques et les questions de prix hors playbook vous reviennent à tous les niveaux.',
    kinds: { first: 'Premier e-mail', followup: 'Relance', reply: 'Réponse', booking: 'Rendez-vous', handoff: 'Transfert' },
    routes: { approval: 'À approuver', handoff: 'À une personne', sent: 'Envoi' },
    approvedTemplate: 'Modèle approuvé',
    newTemplate: 'Nouveau modèle',
    subjects: [
      'Une idée pour la prospection d’Acme',
      'Re: Une idée pour la prospection d’Acme',
      'Re: Ça semble utile',
      'Une question pour Northwind',
      'Rendez-vous pris jeudi à 10:30',
      '« Appelez-moi, tout simplement. »',
      'Re: Une question pour Northwind',
      'Re: Nous utilisons déjà un outil',
    ],
  },

  deliverability: {
    eyebrow: 'Délivrabilité',
    title: 'Conçu pour protéger votre domaine',
    description: 'Nova envoie depuis votre vrai domaine, elle en prend donc soin. Les garde-fous s’appliquent à chaque boîte mail, en permanence.',
    items: [
      { title: 'Montée en charge progressive', text: 'Les nouvelles boîtes mail commencent petit et augmentent progressivement.' },
      { title: 'Frein automatique', text: 'L’envoi s’interrompt si le taux de rebond ou de plaintes dépasse votre limite.' },
      { title: 'Vérifications DNS', text: 'Enregistrements SPF, DKIM, DMARC et de suivi vérifiés pour vous.' },
      { title: 'Listes de blocage', text: 'Bloquez des adresses individuelles ou des domaines entiers avec *@domaine.' },
      { title: 'Plages d’envoi locales', text: 'En semaine de 9:00 à 17:00, dans le fuseau horaire de chaque prospect.' },
      { title: 'Incidents', text: 'Chaque problème ouvre un incident avec une chronologie, pour que rien ne passe entre les mailles.' },
    ],
    button: 'Vérifiez votre domaine gratuitement',
  },

  autoBrake: {
    title: 'Simulateur de frein automatique',
    example: 'Exemple',
    play: 'Lancer le graphique',
    pause: 'Mettre le graphique en pause',
    paused: 'En pause',
    sending: 'Envoi en cours',
    sendsPerMinute: 'Envois par minute',
    bounceRate: 'Taux de rebond',
    complaintRate: 'Taux de plaintes',
    overLimit: 'Au-dessus de la limite',
    underLimit: 'Sous la limite',
    limit: 'Limite {limit} %',
    valueOver: '{value} pour cent, égal ou supérieur à la limite de {limit} pour cent',
    valueUnder: '{value} pour cent, sous la limite de {limit} pour cent',
    status: {
      normal: { title: 'Envoi normal', text: 'Les taux de rebond et de plaintes sont sous les limites. Nova continue d’envoyer.' },
      paused: { title: 'Frein automatique : envoi en pause', text: 'Une limite a été dépassée : cette boîte mail a cessé d’envoyer et un incident a été ouvert.' },
      recovered: { title: 'Frein automatique : toujours en pause', text: 'Les taux sont repassés sous les limites. L’envoi reste en pause jusqu’à ce qu’un administrateur relâche le frein.' },
    },
    release: 'Relâcher le frein (admin)',
    timeline: 'Chronologie de l’incident',
    noIncidents: 'Aucun incident. Les limites sont vérifiées en permanence.',
    log: {
      paused: 'Boîte mail en pause, incident ouvert et équipe avertie',
      bounceCause: 'Le taux de rebond de {value} % a dépassé la limite de {limit} %',
      complaintCause: 'Le taux de plaintes de {value} % a dépassé la limite de {limit} %',
      backUnder: 'Taux repassés sous les limites. Le frein reste actif jusqu’à ce qu’un administrateur le relâche',
      released: 'Un administrateur a relâché le frein. Envoi repris, incident résolu',
    },
  },

  integrations: {
    eyebrow: 'Intégrations',
    title: 'Compatible avec les outils que vous utilisez déjà',
    description: 'Google Workspace gère l’envoi et la planification. Les CRM et les fournisseurs de données de prospects s’y connectent.',
    seeAll: 'Voir toutes les intégrations',
    statuses: { available: 'Disponible', connect: 'Connexion · synchro à venir', soon: 'Catalogue · import à venir' },
    items: [
      { name: 'Gmail', text: 'Envoyez et lisez les réponses depuis vos propres boîtes mail.' },
      { name: 'Google Calendar', text: 'Trouvez des créneaux libres et planifiez avec un lien Meet.' },
      { name: 'Google Workspace', text: 'Délégation à l’échelle du domaine avec quatre autorisations restreintes.' },
      { name: 'HubSpot', text: 'Connectez votre portail dès aujourd’hui. La synchronisation sortante arrive bientôt.' },
      { name: 'Salesforce', text: 'Connectez votre organisation dès aujourd’hui. La synchronisation sortante arrive bientôt.' },
      { name: 'Pipedrive', text: 'Connectez votre compte dès aujourd’hui. La synchronisation sortante arrive bientôt.' },
      { name: 'Apollo et fournisseurs de données', text: 'Apollo, ZoomInfo, Lusha, Hunter, Clearbit et plus encore.' },
    ],
  },

  stats: {
    heading: '247Meetings en chiffres',
    items: [
      { label: 'types de réponses classés et traités' },
      { label: 'niveaux d’autonomie, de la vérification totale au mode entièrement automatique' },
      { label: 'rappels de rendez-vous envoyés automatiquement' },
      { label: 'plage d’envoi en semaine, dans le fuseau horaire du prospect' },
    ],
  },

  testimonials: {
    eyebrow: 'Clients',
    title: 'Ce que les équipes disent de Nova',
    description: 'Des fondateurs, des responsables commerciaux et des équipes RevOps témoignent après avoir confié leur prospection à un agent IA.',
    items: [
      {
        quote:
          'Avant, des réponses intéressées se perdaient dans la boîte de quelqu’un. Aujourd’hui, chaque réponse est traitée en quelques minutes, et le rendez-vous est déjà dans l’agenda du bon commercial.',
        name: 'Maya Chen',
        role: 'Responsable des ventes, Northfield Analytics',
      },
      {
        quote:
          'Je suis fondateur et seul, sans SDR. Nova planifie mes premiers appels chaque semaine, et j’approuve toujours moi-même l’e-mail d’ouverture de chaque séquence.',
        name: 'Daniel Okafor',
        role: 'Fondateur, Ledgerline',
      },
      {
        quote:
          'Le frein automatique a mis une boîte mail en pause avant que notre taux de rebond ne devienne un problème. C’est ce qui a convaincu notre service informatique de laisser une IA envoyer depuis notre domaine.',
        name: 'Priya Raman',
        role: 'Responsable RevOps, Brightway Logistics',
      },
    ],
  },

  pricingTeaser: {
    eyebrow: 'Tarifs',
    title: 'Des tarifs simples, qui évoluent avec vos rendez-vous, pas avec vos licences',
    description: 'Chaque forfait comprend le cycle complet : rédaction, relances, traitement des réponses et planification.',
    recommended: 'Recommandé',
    perMonth: '/ mois',
    custom: 'Sur mesure',
    plans: {
      starter: {
        name: 'Starter',
        pitch: 'Pour les fondateurs qui testent la prospection.',
        cta: 'Commencer gratuitement',
        features: ['1 boîte mail d’envoi', 'Rédaction et relances par IA', 'Classement des réponses'],
      },
      growth: {
        name: 'Growth',
        pitch: 'Pour les petites équipes commerciales.',
        cta: 'Commencer gratuitement',
        features: ['Jusqu’à 5 boîtes mail d’envoi', 'Tout ce qu’inclut Starter', 'Répartition des agendas entre commerciaux'],
      },
      scale: {
        name: 'Scale',
        pitch: 'Pour les équipes de SDR et les agences.',
        cta: 'Commencer gratuitement',
        features: ['Jusqu’à 15 boîtes mail d’envoi', 'Tout ce qu’inclut Growth', 'Plusieurs espaces de travail'],
      },
    },
    needMore: 'Besoin de plus de boîtes mail ou d’un examen de sécurité ?',
    compareAll: 'Comparer tous les forfaits',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions fréquentes',
    stillHaveQuestions: 'Vous avez encore des questions ?',
    talkToUs: 'Contactez-nous',
    seeAll: 'Voir toute la FAQ',
    items: [
      {
        question: 'Que fait Nova, concrètement ?',
        answer:
          'Nova rédige et envoie vos premiers e-mails et vos relances, lit chaque réponse, la classe dans l’un des neuf types, y répond, propose des créneaux et planifie le rendez-vous dans le Google Calendar du bon commercial avec un lien Meet. Elle envoie aussi des rappels et relance les absents.',
      },
      {
        question: 'Dois-je laisser l’IA envoyer seule ?',
        answer:
          'Non. Il existe quatre niveaux d’autonomie. Au niveau 1, vous approuvez chaque e-mail. Au niveau 4, Nova fonctionne seule. La plupart des équipes commencent au niveau 1 et montent à mesure que les brouillons leur inspirent confiance.',
      },
      {
        question: 'Quels fournisseurs de messagerie prenez-vous en charge ?',
        answer:
          'Google Workspace pour l’instant. Nova envoie depuis vos propres boîtes mail grâce à la délégation à l’échelle du domaine, et planifie dans Google Calendar. La prise en charge des comptes Gmail hors Workspace est en cours de développement.',
      },
      {
        question: 'Comment protégez-vous mon domaine d’envoi ?',
        answer:
          'Les nouvelles boîtes mail montent en charge progressivement. Les envois ont lieu en semaine, pendant les heures de bureau locales de chaque prospect. Si le taux de rebond ou de plaintes dépasse votre limite, un frein automatique interrompt l’envoi et ouvre un incident. Nous vérifions aussi vos enregistrements SPF, DKIM et DMARC et contrôlons les listes noires.',
      },
      {
        question: 'Que se passe-t-il quand quelqu’un écrit « appelez-moi » ou menace d’intenter une action en justice ?',
        answer:
          'Nova confie le fil à une personne. Les menaces juridiques, les demandes d’appel et les questions de prix hors de votre playbook vont dans la file de transfert de votre équipe au lieu de recevoir une réponse automatique.',
      },
      {
        question: 'Puis-je connecter ChatGPT ou Claude à 247Meetings ?',
        answer:
          'Un serveur MCP qui permet aux assistants IA de gérer votre prospection est en accès anticipé. Inscrivez-vous sur la liste d’attente depuis la page MCP et nous vous préviendrons à son ouverture.',
      },
    ],
  },

  ctaBand: {
    ariaLabel: 'Comment Nova vous obtient un rendez-vous',
    stages: ['Prospect', 'E-mail', 'Réponse', 'Rendez-vous'],
  },
}
