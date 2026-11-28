// DRAFT translation by Claude — needs native-speaker review before launch.
export const securityPage = {
  meta: {
    title: 'Sicherheit beim Versand über Ihre Domain | 247Meetings',
    description:
      'So schützt 247Meetings Ihre Daten und Ihre Domain: eng gefasste Google-Workspace-Berechtigungen, Rollen, Zwei-Faktor-Authentifizierung, ein Audit-Protokoll und Sicherheitsbremsen.',
  },
  hero: {
    eyebrow: 'Sicherheit',
    title: 'Sicherheit für den Versand über Ihre Domain',
    description:
      'Eine KI, die über Ihre Domain sendet, muss sich Vertrauen verdienen. 247Meetings fordert nur vier Google-Berechtigungen an, erfasst jede Aktion in einem Audit-Protokoll, schützt Anmeldungen mit Zwei-Faktor-Authentifizierung und stoppt den Versand automatisch, wenn etwas nicht stimmt.',
  },
  controls: {
    eyebrow: 'Auf einen Blick',
    title: 'Die heute aktiven Kontrollen',
    items: [
      { title: 'Vier eng gefasste Google-Berechtigungen', text: 'E-Mails senden, Antworten lesen, Kalendertermine verwalten und das Benutzerverzeichnis lesen. Mehr nicht.' },
      { title: 'Rollen und Berechtigungen', text: 'Eine Berechtigungsmatrix legt fest, wer Kampagnen startet, Entwürfe freigibt oder Sicherheitseinstellungen ändert.' },
      { title: 'Zwei-Faktor-Authentifizierung', text: 'Codes per Authenticator-App (TOTP) mit Backup-Codes für jede Anmeldung.' },
      { title: 'Auf die Organisation beschränkte Tokens', text: 'Der API-Zugriff nutzt Tokens, die auf Ihre Organisation beschränkt sind, sodass Daten nie Arbeitsbereiche überschreiten.' },
      { title: 'Audit-Protokoll', text: 'Jede E-Mail, Klassifizierung, Übergabe und Buchung wird im Aktivitätsverlauf des Agenten erfasst.' },
      { title: 'Abmeldungen werden beachtet', text: 'Abmeldungen, Abbestellungen und Bounces werden in allen Kampagnen unterdrückt.' },
    ],
  },
  scopes: {
    eyebrow: 'Zugriff auf Google',
    title: 'Worauf wir genau zugreifen und warum',
    description: 'Ihr Workspace-Administrator erteilt den Zugriff über domainweite Delegation. Er lässt sich jederzeit widerrufen.',
    items: [
      { name: 'E-Mails senden', why: 'Um erste E-Mails, Follow-ups und Antworten aus den von Ihnen gewählten Postfächern zu senden.' },
      { name: 'E-Mails lesen und organisieren', why: 'Um Antworten in den von Nova gestarteten Threads zu lesen und deren Status aktuell zu halten. Dauerhaftes Löschen ist nicht erlaubt.' },
      { name: 'Kalender einsehen und bearbeiten', why: 'Um freie Zeiten Ihrer Abschlussverantwortlichen zu finden und Besprechungstermine mit Google-Meet-Links anzulegen.' },
      { name: 'Benutzer in Ihrer Domain einsehen (nur lesend)', why: 'Um Ihr Team aufzulisten, damit Sie wählen können, welche Postfächer senden und in welchen Kalendern Termine landen. Benutzer können nicht geändert werden.' },
    ],
  },
  domain: {
    eyebrow: 'Domainsicherheit',
    title: 'Ihren Versand-Ruf schützen',
    text: 'Sicherheit betrifft auch Ihre Domain. Postfächer werden schrittweise hochgefahren, DNS-Einträge werden geprüft, und eine automatische Bremse stoppt jeden Versand, wenn Bounce- oder Beschwerdequoten Ihre Grenzen überschreiten.',
    bullets: ['Hochlauf-Pläne pro Postfach', 'Prüfung von SPF, DKIM, DMARC und Blacklists', 'Organisationsweite automatische Bremse und Vorfälle'],
    link: { label: 'Über die Zustellbarkeits-Schutzmaßnahmen', href: '/features/deliverability-guardrails' },
  },
  ai: {
    eyebrow: 'Verantwortungsvolle KI',
    title: 'Schutzmaßnahmen für die KI selbst',
    points: [
      'Autonomiestufen legen fest, wie viel Nova ohne Freigabe durch eine Person tut.',
      'Rechtliche Drohungen, Rückrufwünsche und Preise außerhalb Ihres Leitfadens gehen an eine Person.',
      'Nur für Administratoren: Autonomie erhöhen oder die automatische Bremse lösen.',
      'Jede Aktion von Nova wird mit ihrer Begründung protokolliert.',
    ],
  },
  faqs: [
    { question: 'Kann 247Meetings mein gesamtes Postfach lesen?', answer: 'Der Zugriff wird über den Bereich gmail.modify erteilt. Nova arbeitet mit den Threads, die Ihre Kampagnen starten, und den Antworten darauf. Dieser Bereich erlaubt kein dauerhaftes Löschen.' },
    { question: 'Wie entziehe ich den Zugriff?', answer: 'Ein Google-Workspace-Administrator kann 247Meetings in Google Admin aus der domainweiten Delegation entfernen. Damit endet jeder Zugriff sofort.' },
    { question: 'Haben Sie Sicherheitszertifizierungen wie SOC 2?', answer: 'Kontaktieren Sie uns für unsere aktuelle Sicherheitsdokumentation und die Antworten auf Ihren Fragebogen.' },
    { question: 'Wo finde ich die Unterauftragsverarbeiter und den Datenstandort?', answer: 'Im Trust Center, zusammen mit unserer Datenschutzerklärung und dem Auftragsverarbeitungsvertrag.' },
    { question: 'Wie melde ich eine Sicherheitslücke?', answer: 'Nutzen Sie die Kontaktseite und wählen Sie „Sicherheit & Compliance“. Wir antworten und halten Sie auf dem Laufenden.' },
  ],
  related: [
    { label: 'Trust Center', title: 'Unterauftragsverarbeiter, Datenstandort und Rechtsdokumente', href: '/trust' },
    { label: 'Google Workspace', title: 'Die vier Berechtigungen im Detail erklärt', href: '/integrations/google-workspace' },
    { label: 'Team & Rollen', title: 'Rollen, Berechtigungen und Zwei-Faktor-Authentifizierung', href: '/features/team-roles' },
  ],
  cta: { title: 'Senden Sie uns Ihre Sicherheitsfragen', description: 'Wir gehen mit Ihrer IT-Abteilung in einer Demo durch Zugriff, Rollen und Sicherheit.' },
  labels: {
    home: 'Startseite',
    security: 'Sicherheit',
    talkToUs: 'Sprechen Sie mit uns',
    trustCenter: 'Trust Center',
    faqTitle: 'Fragen zur Sicherheit',
    learnMore: 'Mehr erfahren',
    relatedTitle: 'Verwandte Seiten',
  },
}
