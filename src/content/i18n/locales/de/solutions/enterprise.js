// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'KI-Outbound für Unternehmen mit Rollen und 2FA | 247Meetings',
    description: 'Rollen und Berechtigungen, Zwei-Faktor-Authentifizierung, eng begrenzte Google-Workspace-Bereiche, nur für Administratoren zugängliche Sicherheitskontrollen und ein Prüfprotokoll jeder KI-Aktion.',
  },
  hero: {
    eyebrow: 'Für Unternehmen',
    description: 'Große Teams brauchen mehr als gute E-Mails. 247Meetings bietet Ihnen eine Berechtigungsmatrix, Zwei-Faktor-Authentifizierung, eng begrenzten Google-Zugriff, nur für Administratoren zugängliche Sicherheitskontrollen und ein Protokoll jeder Aktion der KI.',
    pains: [
      'Sicherheitsprüfungen für jedes neue Tool',
      'Zu viele Personen mit Administratorrechten',
      'Kein Prüfprotokoll für KI-Aktionen',
    ],
  },
  beforeAfter: {
    title: 'KI-Outbound, der die Prüfung besteht',
    description: 'Sicherheit, Recht und IT stellen harte Fragen. Hier sind die Antworten, die bereits im Produkt stecken.',
    before: {
      title: 'Übliche KI-Vertriebstools',
      points: [
        'Breiter Zugriff auf Postfächer und Daten',
        'Jeder kann alles ändern',
        'Passwörter als einziger Schutz',
        'Keine Aufzeichnung, was die KI gesendet hat oder warum',
      ],
    },
    after: {
      title: '247Meetings für Unternehmen',
      points: [
        'Vier eng begrenzte Google-Workspace-Bereiche',
        'Rollen und eine Berechtigungsmatrix',
        'Zwei-Faktor-Authentifizierung mit Backup-Codes',
        'Jede Agentenaktion protokolliert',
      ],
    },
  },
  workflows: {
    title: 'Vier Abläufe, auf die sich Unternehmensteams verlassen',
    description: 'Was jeden auslöst, was Nova tut und was bei Ihren Administratoren bleibt.',
    items: [
      {
        title: 'Zugriff zentral freigeben',
        text: 'Die IT gewährt den Google-Workspace-Zugriff einmal, im Google Admin, mit den vier aufgelisteten Bereichen.',
        steps: [
          {
            who: 'trigger',
            text: 'Der Workspace-Administrator erteilt die Delegation',
          },
          {
            who: 'nova',
            text: 'Nutzt nur die vier gewährten Bereiche',
          },
          {
            who: 'you',
            text: 'Zugriff im Google Admin prüfen oder widerrufen',
          },
        ],
      },
      {
        title: 'Jeder Person die richtige Rolle geben',
        text: 'Berechtigungen entscheiden, wer startet, freigibt und Einstellungen ändert.',
        steps: [
          {
            who: 'trigger',
            text: 'Ein neuer Teamkollege wird eingeladen',
          },
          {
            who: 'nova',
            text: 'Wendet die Berechtigungen seiner Rolle an',
          },
          {
            who: 'you',
            text: 'Rollen anpassen, wenn sich Verantwortlichkeiten ändern',
          },
        ],
      },
      {
        title: 'Sicherheitskontrollen bei Administratoren belassen',
        text: 'Autonomiestufen und Auto-Bremse sind auf die richtigen Personen beschränkt.',
        steps: [
          {
            who: 'trigger',
            text: 'Jemand möchte mehr Automatisierung',
          },
          {
            who: 'nova',
            text: 'Erlaubt die Änderung nur für berechtigte Rollen',
          },
          {
            who: 'you',
            text: 'Entscheiden Sie, wobei jede Änderung protokolliert wird',
          },
        ],
      },
      {
        title: 'Prüfen Sie, was die KI getan hat',
        text: 'Jede E-Mail, Klassifizierung, Übergabe und Buchung erscheint im Aktivitätsfeed.',
        steps: [
          {
            who: 'trigger',
            text: 'Eine Compliance- oder Sicherheitsfrage',
          },
          {
            who: 'nova',
            text: 'Aktion, Zeitpunkt und Grund werden protokolliert',
          },
          {
            who: 'you',
            text: 'Antworten Sie mit dem Protokoll, nicht mit einer Vermutung',
          },
        ],
      },
    ],
  },
  recommended: [
    'team-roles',
    'autonomy-levels',
    'incidents-auto-brake',
  ],
  quote: {
    text: 'Unsere Sicherheitsprüfung war kurz, weil die Antworten schon vorlagen: vier Bereiche, Rollen, 2FA und ein Protokoll jeder Aktion.',
    name: 'Sofia Laurent',
    role: 'VP Sales Operations, Northfield Analytics',
  },
  faqs: [
    {
      question: 'Bieten Sie SLAs an?',
      answer: 'Service-Level für Unternehmenskunden werden mit unserem Team vereinbart. Kontaktieren Sie den Vertrieb, um Ihre Anforderungen zu besprechen.',
    },
    {
      question: 'Unterstützen Sie Single Sign-on (SSO)?',
      answer: 'SSO ist derzeit nicht Teil des Produkts. Logins sind mit Zwei-Faktor-Authentifizierung und Backup-Codes geschützt. Sagen Sie uns, ob SSO für Sie eine Anforderung ist.',
    },
    {
      question: 'Können Sie uns bei unserer Sicherheitsprüfung helfen?',
      answer: 'Ja. Beginnen Sie mit unseren Sicherheits- und Vertrauensseiten und kontaktieren Sie uns dann für Fragebögen und Dokumentation.',
    },
    {
      question: 'Wo werden unsere Daten gespeichert?',
      answer: 'Der Datenstandort und die Unterauftragsverarbeiter sind in unserem Trust Center aufgeführt.',
    },
  ],
  cta: {
    title: 'Bringen Sie 247Meetings in Ihre Sicherheitsprüfung',
    description: 'Sprechen Sie mit unserem Team über Rollen, Zugriffe und Service-Level.',
  },
}
