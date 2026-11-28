// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Vertriebsteam-Rollen, Berechtigungen und 2FA | 247Meetings',
    description: 'Laden Sie Ihr Team ein, legen Sie Rollen mit einer Berechtigungsmatrix fest und schützen Sie jeden Login mit Zwei-Faktor-Authentifizierung und Backup-Codes.',
  },
  hero: {
    description: 'Holen Sie Ihr ganzes Team ins Boot, ohne jedem die Schlüssel zu geben. Rollen entscheiden, wer Kampagnen starten, Entwürfe freigeben oder die Autonomie ändern darf, und die Zwei-Faktor-Authentifizierung schützt jeden Login.',
  },
  problem: {
    title: 'Outbound greift auf Ihre Domain zu. Zugriff sollte bewusst vergeben werden.',
    description: 'Wenn alle sich einen Login teilen, kann jeder die Autonomiestufe erhöhen oder ein neues Postfach verbinden.',
    before: {
      title: 'Gemeinsamer Zugriff',
      points: [
        'Ein Login, das im Team herumgereicht wird',
        'Jeder kann die Versandeinstellungen ändern',
        'Niemand weiß, wer welche E-Mail freigegeben hat',
        'Passwörter als einziger Schutz',
      ],
    },
    after: {
      title: 'Mit Rollen und 2FA',
      points: [
        'Jede Person wird mit eigenem Login eingeladen',
        'Eine Berechtigungsmatrix pro Rolle',
        'Freigaben und Änderungen sind einer Person zugeordnet',
        'Zwei-Faktor-Authentifizierung mit Backup-Codes',
      ],
    },
  },
  benefitsTitle: 'Der richtige Zugriff für jede Person',
  benefits: [
    {
      eyebrow: 'Rollen',
      title: 'Eine Berechtigungsmatrix, die man lesen kann',
      text: 'Rollen ordnen klare Berechtigungen zu: Kampagnen starten, Entwürfe freigeben, die Autonomiestufe ändern, Postfächer verbinden und Teammitglieder einladen.',
      bullets: [
        'Rollenbasierte Berechtigungen',
        'Sinnvolle Standardwerte',
        'Einladungen per E-Mail',
      ],
      link: {
        label: 'Mehr über Freigaben',
      },
    },
    {
      eyebrow: 'Kontrolle',
      title: 'Sensible Einstellungen bleiben bei Administratoren',
      text: 'Die Änderung der Autonomiestufe oder das Aufheben der Auto-Bremse kann auf die Personen beschränkt werden, die diese Entscheidungen treffen sollen.',
      bullets: [
        'Änderung der Autonomie eingeschränkt',
        'Aufheben der Bremse eingeschränkt',
        'Postfach-Verbindungen eingeschränkt',
      ],
      link: {
        label: 'Mehr über Autonomiestufen',
      },
    },
    {
      eyebrow: 'Sicherheit',
      title: 'Zwei-Faktor-Authentifizierung',
      text: 'Schützen Sie Logins mit einer Authenticator-App (TOTP) und bewahren Sie Backup-Codes auf, falls das Telefon verloren geht. Jede Aktion ist der Person zugeordnet, die sie ausgeführt hat.',
      bullets: [
        'Authenticator-App (TOTP)',
        'Backup-Codes',
        'Aktionen Personen zugeordnet',
      ],
    },
  ],
  steps: {
    title: 'Ihr Team einrichten',
    items: [
      {
        title: 'Einladen',
        text: 'Senden Sie Einladungen per E-Mail an Teammitglieder.',
      },
      {
        title: 'Rollen zuweisen',
        text: 'Legen Sie fest, was jede Person darf.',
      },
      {
        title: '2FA aktivieren',
        text: 'Schützen Sie jeden Login mit einer Authenticator-App.',
      },
      {
        title: 'Gemeinsam arbeiten',
        text: 'Freigaben und Übergaben gehen an die richtigen Personen.',
      },
    ],
  },
  faqs: [
    {
      question: 'Zahle ich pro Platz?',
      answer: 'Tarife richten sich nach Versand-Postfächern statt nach Plätzen, daher können Sie das ganze Team einladen. Aktuelle Details finden Sie auf der Preisseite.',
    },
    {
      question: 'Welche 2FA-Methoden werden unterstützt?',
      answer: 'Authenticator-Apps mit TOTP und Backup-Codes. SMS-Codes werden nicht angeboten.',
    },
    {
      question: 'Können Agenturen Kunden eingeschränkten Zugriff geben?',
      answer: 'Agenturen können mit dem Firmenumschalter getrennte Arbeitsbereiche pro Kunde betreiben und für jede eingeladene Person eine Rolle wählen.',
    },
    {
      question: 'Ist jede Aktion einer Person zugeordnet?',
      answer: 'Ja. Freigaben, Einstellungsänderungen und Übergabeaktionen werden der Person zugeordnet, die sie ausgeführt hat.',
    },
  ],
  cta: {
    title: 'Bringen Sie Ihr Team mit und behalten Sie die Kontrolle',
    description: 'Sehen Sie Rollen und Berechtigungen in einer 30-minütigen Demo.',
  },
}
