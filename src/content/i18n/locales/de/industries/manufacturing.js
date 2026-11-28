// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold E-Mails für Fertigungsunternehmen | 247Meetings',
    description:
      'Outbound für Hersteller und Zulieferer: technische, konkrete E-Mails an Werks- und Einkaufsverantwortliche, geduldiges Follow-up und automatisch gebuchte Termine.',
  },
  hero: {
    eyebrow: 'Für die Fertigung',
    title: 'Outbound für Hersteller und Zulieferer',
    description:
      'Werksleiter und Einkaufsteams lesen keine Floskeln. Nova schreibt konkrete, technische E-Mails, folgt durch lange Kaufzyklen nach und bucht Gespräche mit dem richtigen Ingenieur oder Account Manager.',
    pains: ['Der Vertrieb hängt an Fachmessen', 'Lange Beschaffungszyklen', 'Technische Käufer ignorieren generische Angebote'],
  },
  personas: {
    title: 'Zwei Käufer, die ein Industriezulieferer ansprechen könnte',
    description: 'Beispiel-Personas für einen Zulieferer von präzisen Frästeilen.',
    items: [
      {
        title: 'Einkaufsleiter',
        company: 'Hersteller von Industrieanlagen, 200–2.000 Mitarbeitende',
        pain: 'Single-Source-Lieferanten und lange Lieferzeiten gefährden die Produktion.',
        tone: 'Sachlich und knapp. Spezifikationen und Lieferzeiten, keine Adjektive.',
        angle: 'Eine verlässliche zweite Quelle mit klaren Lieferzeiten.',
      },
      {
        title: 'Werksleiter',
        company: 'Mittelgroßer Produktionsstandort',
        pain: 'Ungeplante Stillstände, während Ersatzteile erst noch geliefert werden.',
        tone: 'Praxisnah und direkt. Respektieren Sie, dass sie eine Produktion führen.',
        angle: 'Schnellere Ersatzteile und weniger Linienstillstände.',
      },
    ],
  },
  thread: {
    title: 'Ein Beispiel-Verlauf für die Fertigung',
    description: 'Von Nova für die Persona Einkaufsleiter geschrieben. Namen sind fiktiv.',
    subject: 'Zweite Quelle für gefräste Gehäuse',
    email: {
      from: 'Erik von Partline',
      to: 'Anna B., Einkaufsleiterin',
      body: [
        'Hallo Anna,',
        'Viele Gerätehersteller verlassen sich bei gefrästen Gehäusen auf einen einzigen Lieferanten und spüren es, wenn sich Lieferzeiten verschieben. Partline fertigt Gehäuse nach Zeichnung, mit Lieferzeiten, die vorab genannt werden.',
        'Würde es helfen, ein aktuelles Teil mit uns zu vergleichen?',
        'Erik',
      ],
    },
    reply: { from: 'Anna B.', body: 'Wir prüfen in diesem Quartal Lieferanten. Können Sie nächste Woche ein Gespräch mit unserem Ingenieur führen?' },
    nova: {
      from: 'Erik von Partline',
      body: ['Selbstverständlich, Anna. Hier sind Termine nächste Woche, die für Erik passen (Ihre Zeitzone), und Sie können gern Ihren Ingenieur ergänzen:'],
      slots: ['Di 09:00', 'Mi 13:00', 'Do 15:00'],
      close: 'Wählen Sie einen aus, dann sende ich Ihnen eine Google-Meet-Einladung.',
    },
    outcome: 'Als Interessiert eingestuft · Mi 13:00 mit Erik gebucht · Google-Meet-Link gesendet',
    notes: [
      { title: 'Konkret zum Teil', text: 'Es nennt eine Bauteilkategorie, nicht „Fertigungslösungen“.' },
      { title: 'Ein konkreter nächster Schritt', text: 'Den Vergleich eines echten Teils kann der Einkauf leicht zusagen.' },
      { title: 'Lädt den Ingenieur ein', text: 'Nova ließ Raum für einen zweiten Teilnehmer aus der Kaufgruppe.' },
      { title: 'Keine Übertreibung', text: 'Die Lieferzeiten werden „vorab genannt“, nicht versprochen.' },
    ],
  },
  plays: {
    title: 'Drei Vorgehensweisen, die in der Fertigung funktionieren',
    items: [
      { title: 'Nach Fachmessen', text: 'Importieren Sie die Liste der gescannten Badges und folgen Sie innerhalb weniger Tage persönlich nach.' },
      { title: 'Lieferantenbewertungen', text: 'Stellen Sie Antworten wie „wir prüfen im dritten Quartal“ zurück und melden Sie sich, sobald die Prüfung beginnt.' },
      { title: 'Termine mit Fachbezug', text: 'Leiten Sie technische Leads an Anwendungsingenieure weiter und kaufmännische an den Vertrieb.' },
    ],
  },
  compliance: {
    title: 'Compliance-Hinweise für Outreach in der Fertigung',
    points: [
      'Nennen Sie nur Zertifizierungen und Normen, über die Sie tatsächlich verfügen.',
      'Geben Sie Lieferzeiten und Spezifikationen korrekt an; vermeiden Sie Zusagen, die Sie nicht halten können.',
      'Nennen Sie keine Kunden oder deren Teile ohne Genehmigung.',
      'Jede E-Mail enthält einen Abmeldelink und Ihre Postanschrift.',
    ],
    note: 'Allgemeine Informationen, keine Rechtsberatung.',
  },
  faqs: [
    { question: 'Kann Nova technische E-Mails schreiben?', answer: 'Ja, auf Basis der Angaben zu Produkt und Persona. Je konkreter Ihre Eingaben, desto konkreter die E-Mails.' },
    { question: 'Können wir nach Fachmessen nachfassen?', answer: 'Ja. Importieren Sie die CSV-Datei mit Teilnehmenden oder gescannten Badges und starten Sie eine Follow-up-Kampagne.' },
    { question: 'Können Termine einen Ingenieur einschließen?', answer: 'Ja. Leads können Kolleginnen und Kollegen in die Einladung aufnehmen, und das Routing kann technische Leads an Ingenieure leiten.' },
  ],
  cta: { title: 'Die Pipeline zwischen den Messen füllen', description: 'Sehen Sie in einer Demo, wie Nova für einen Hersteller schreibt.' },
}
