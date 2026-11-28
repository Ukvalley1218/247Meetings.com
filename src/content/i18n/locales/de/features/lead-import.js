// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Leads für Kaltakquise importieren, zuordnen und prüfen | 247Meetings',
    description: 'Ein CSV-Import in drei Schritten: hochladen, Spalten mit Konfidenzwerten zuordnen, dann prüfen. Nur saubere, nicht unterdrückte Leads erreichen Ihre Kampagnen.',
  },
  hero: {
    description: 'Laden Sie eine CSV-Datei hoch, prüfen Sie die Spaltenzuordnung, die Nova vorschlägt, und sehen Sie zu, wie der Prüftrichter fehlerhafte und unterdrückte Adressen entfernt, bevor eine einzige E-Mail gesendet wird.',
  },
  problem: {
    title: 'Schlechte Listen verbrennen gute Domains',
    description: 'Jede ungültige Adresse, die zurückprallt, belastet Ihren Absender-Ruf. Eine Liste sollte vor dem ersten Versand bereinigt werden, nicht danach.',
    before: {
      title: 'Leads von Hand importieren',
      points: [
        'Spalten falsch zugeordnet, sodass Namen im falschen Feld landen',
        'Tippfehler und tote Adressen gehen direkt in den Versand',
        'Personen, die sich abgemeldet haben, werden erneut angeschrieben',
        'Niemand weiß, wie viele Zeilen brauchbar waren',
      ],
    },
    after: {
      title: 'Import mit 247Meetings',
      points: [
        'Vorgeschlagene Zuordnung mit einem Konfidenzwert pro Spalte',
        'Ungültige und unzustellbare Adressen werden herausgefiltert',
        'Unterdrückte E-Mails und Domains werden automatisch entfernt',
        'Ein Trichter zeigt genau, was durchgekommen ist',
      ],
    },
  },
  benefitsTitle: 'Saubere Leads in drei Schritten',
  benefits: [
    {
      eyebrow: 'Zuordnen',
      title: 'Eine Spaltenzuordnung, der Sie vertrauen können',
      text: 'Nova schlägt vor, wie jede Spalte Ihrer Datei den Lead-Feldern zugeordnet wird, mit einem Konfidenzwert. Zuordnungen mit niedriger Konfidenz werden zur Prüfung markiert.',
      bullets: [
        'Vorgeschlagene Zuordnung pro Spalte',
        'Konfidenzwerte',
        'Zuordnungen mit niedriger Konfidenz markiert',
      ],
    },
    {
      eyebrow: 'Prüfen',
      title: 'Ein Trichter statt einer Blackbox',
      text: 'Nach der Zuordnung durchlaufen Leads die Prüfung: gültiges Format, Zustellbarkeit und Ihre Unterdrückungsliste. Sie sehen, wie viele Zeilen jede Stufe überstehen.',
      bullets: [
        'Format- und Zustellbarkeitsprüfungen',
        'Unterdrückungsliste angewendet',
        'Zählungen auf jeder Stufe',
      ],
      link: {
        label: 'Mehr über Compliance und Unterdrückung',
      },
    },
    {
      eyebrow: 'Nutzen',
      title: 'Listen bereit für Kampagnen',
      text: 'Importierte Leads werden als Lead-Listen gespeichert, auf die Sie im Kampagnen-Builder zugreifen können. Lead-Datenanbieter wie Apollo und ZoomInfo sind im Katalog enthalten; der direkte Abruf kommt bald.',
      bullets: [
        'Wiederverwendbare Lead-Listen',
        'Listen nach Persona ansprechen',
        'Abruf von Anbietern kommt bald',
      ],
      link: {
        label: 'Mehr über den Kampagnen-Builder',
      },
    },
  ],
  steps: {
    title: 'Der Import-Assistent',
    items: [
      {
        title: 'Hochladen',
        text: 'Zuordnen',
      },
      {
        title: 'Prüfen',
        text: 'Speichern',
      },
      {
        title: 'Laden Sie einen CSV-Export aus einem beliebigen Tool hoch.',
        text: 'Bestätigen Sie die vorgeschlagene Spaltenzuordnung.',
      },
      {
        title: 'Ungültige und unterdrückte Adressen werden entfernt.',
        text: 'Verwenden Sie die Liste in jeder Kampagne.',
      },
    ],
  },
  faqs: [
    {
      question: 'Welche Dateiformate kann ich importieren?',
      answer: 'CSV-Dateien. Die meisten CRMs und Lead-Datentools können in CSV exportieren.',
    },
    {
      question: 'Was passiert mit Leads, die die Prüfung nicht bestehen?',
      answer: 'Sie bleiben aus Ihren Kampagnen heraus. Der Trichter zeigt, wie viele auf jeder Stufe entfernt wurden.',
    },
    {
      question: 'Kann ich Leads direkt aus Apollo oder ZoomInfo abrufen?',
      answer: 'Anbieter wie Apollo, ZoomInfo, Lusha, Hunter, Clearbit, Cognism und Seamless sind im Katalog enthalten. Der direkte Abruf kommt bald; exportieren Sie bis dahin eine CSV-Datei und importieren Sie sie.',
    },
    {
      question: 'Wird jemand, der sich abgemeldet hat, erneut importiert?',
      answer: 'Nein. Beim Import wird Ihre Unterdrückungsliste geprüft, auch ganze gesperrte Domains, und diese Kontakte werden übersprungen.',
    },
  ],
  cta: {
    title: 'Bringen Sie Ihre Liste in die Demo mit',
    description: 'Wir importieren sie gemeinsam mit Ihnen und zeigen, was die Prüfung übersteht.',
  },
}
