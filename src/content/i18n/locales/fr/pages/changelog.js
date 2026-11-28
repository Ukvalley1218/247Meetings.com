// DRAFT translation by Claude — needs native-speaker review before launch.
export const changelogPage = {
  meta: {
    title: 'Journal des modifications : nouveautés de 247Meetings',
    description: 'Nouvelles fonctionnalités, améliorations et corrections de 247Meetings et Nova, version après version.',
  },
  hero: {
    title: 'Nouveautés',
    description: 'Nouvelles fonctionnalités, améliorations et corrections, version après version. Abonnez-vous pour être informé des grandes évolutions.',
  },
  types: {
    new: { label: 'Nouveau' },
    improved: { label: 'Amélioré' },
    fixed: { label: 'Corrigé' },
  },
  releases: [
    {
      date: 'Date fictive',
      title: 'Modes de répartition des rendez-vous',
      summary: 'Plus de contrôle sur la personne qui reçoit chaque rendez-vous.',
      changes: [
        { text: 'Modes de répartition pondérée et par première disponibilité.' },
        { text: 'Plafonds hebdomadaires de rendez-vous par commercial.' },
        { text: 'La réservation vérifie à nouveau l’agenda juste avant la confirmation.' },
      ],
    },
    {
      date: 'Date fictive',
      title: 'Gestion des réponses plus intelligente',
      summary: 'Nova reconnaît désormais les réponses transférées et poursuit l’échange avec le nouveau contact.',
      changes: [
        { text: 'Les réponses transférées poursuivent la conversation avec le nouveau contact.' },
        { text: 'Les réponses d’absence reprennent après la date de retour.' },
        { text: 'Reclasser une réponse exécute immédiatement la nouvelle action.' },
      ],
    },
    {
      date: 'Date fictive',
      title: 'Sécurité de l’équipe',
      summary: 'Une protection renforcée pour chaque connexion.',
      changes: [
        { text: 'Authentification à deux facteurs avec applications d’authentification et codes de secours.' },
        { text: 'Matrice des permissions par rôle plus claire.' },
      ],
    },
    {
      date: 'Date fictive',
      title: 'Garde-fous de délivrabilité',
      summary: 'Une protection automatique pour votre domaine d’envoi.',
      changes: [
        { text: 'Frein automatique à l’échelle de l’organisation en cas de taux de rebond et de plaintes.' },
        { text: 'Incidents avec chronologie, accusé de réception et résolution.' },
        { text: 'Les contrôles DNS incluent désormais votre domaine de suivi.' },
      ],
    },
  ],
  upcoming: {
    title: 'Bientôt disponible',
    items: ['Synchronisation des envois vers le CRM pour HubSpot, Salesforce et Pipedrive', 'Serveur MCP pour assistants IA (accès anticipé)', 'Synchronisation des annulations de rendez-vous dans l’agenda', 'Récupération directe des prospects auprès de fournisseurs de données'],
  },
  cta: { title: 'Voyez les nouveautés en action', description: 'Réservez une démo de 30 minutes de la version actuelle.' },
  labels: {
    home: 'Accueil',
    changelog: 'Nouveautés',
  },
}
