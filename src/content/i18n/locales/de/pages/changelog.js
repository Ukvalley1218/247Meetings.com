// DRAFT translation by Claude — needs native-speaker review before launch.
export const changelogPage = {
  meta: {
    title: 'Changelog: Neuigkeiten bei 247Meetings',
    description: 'Neue Funktionen, Verbesserungen und Fehlerbehebungen für 247Meetings und Nova, Version für Version.',
  },
  hero: {
    title: 'Neuigkeiten',
    description: 'Neue Funktionen, Verbesserungen und Fehlerbehebungen, Version für Version. Abonnieren Sie, um über die großen Neuerungen informiert zu bleiben.',
  },
  types: {
    new: { label: 'Neu' },
    improved: { label: 'Verbessert' },
    fixed: { label: 'Behoben' },
  },
  releases: [
    {
      date: 'Beispieldatum',
      title: 'Routing-Modi für Termine',
      summary: 'Mehr Kontrolle darüber, wer jeden Termin bekommt.',
      changes: [
        { text: 'Gewichteter und frühestverfügbarer Routing-Modus.' },
        { text: 'Wöchentliche Terminobergrenzen pro Abschlussverantwortlichem.' },
        { text: 'Die Buchung prüft den Kalender direkt vor der Bestätigung erneut.' },
      ],
    },
    {
      date: 'Beispieldatum',
      title: 'Intelligentere Antwortbearbeitung',
      summary: 'Nova erkennt jetzt weitergeleitete Antworten und setzt den Kontakt mit der neuen Person fort.',
      changes: [
        { text: 'Weitergeleitete Antworten setzen die Unterhaltung mit der neuen Kontaktperson fort.' },
        { text: 'Abwesenheitsnotizen werden nach dem Rückkehrdatum wieder aufgenommen.' },
        { text: 'Eine Neuklassifizierung führt die neue Aktion sofort aus.' },
      ],
    },
    {
      date: 'Beispieldatum',
      title: 'Team-Sicherheit',
      summary: 'Stärkerer Schutz für jede Anmeldung.',
      changes: [
        { text: 'Zwei-Faktor-Authentifizierung mit Authenticator-Apps und Backup-Codes.' },
        { text: 'Übersichtlichere Berechtigungsmatrix für Rollen.' },
      ],
    },
    {
      date: 'Beispieldatum',
      title: 'Zustellbarkeits-Schutzmaßnahmen',
      summary: 'Automatischer Schutz für Ihre Versanddomain.',
      changes: [
        { text: 'Organisationsweite automatische Bremse bei Bounce- und Beschwerdequoten.' },
        { text: 'Vorfälle mit Zeitverlauf, Bestätigung und Lösung.' },
        { text: 'DNS-Prüfungen umfassen jetzt Ihre Tracking-Domain.' },
      ],
    },
  ],
  upcoming: {
    title: 'Demnächst',
    items: ['CRM-Push-Sync für HubSpot, Salesforce und Pipedrive', 'MCP-Server für KI-Assistenten (Early Access)', 'Synchronisierung von Terminabsagen im Kalender', 'Direktes Abrufen von Leads bei Datenanbietern'],
  },
  cta: { title: 'Sehen Sie das Neueste im Einsatz', description: 'Buchen Sie eine 30-minütige Demo der aktuellen Version.' },
  labels: {
    home: 'Startseite',
    changelog: 'Changelog',
  },
}
