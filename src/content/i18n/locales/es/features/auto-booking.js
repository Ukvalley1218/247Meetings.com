// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Agendamiento automático de reuniones desde las respuestas | 247Meetings',
    description: 'Nova propone huecos libres reales en su respuesta y agenda la reunión con enlace de Google Meet, protección contra reservas dobles y recordatorios.',
  },
  hero: {
    description: 'Cuando un contacto dice que sí, Nova responde con horarios en los que tu vendedor está libre de verdad, agenda el que elija y envía una invitación de Google Meet. Sin enlaces de agenda ni idas y vueltas.',
  },
  problem: {
    title: 'Interesado no es lo mismo que agendado',
    description: 'Cada correo dedicado a acordar una hora es una oportunidad para que un contacto interesado se enfríe.',
    before: {
      title: 'Agendar a mano',
      points: [
        'Cinco correos para acordar una hora',
        'Se ofrecen horarios que ya no están libres',
        'Invitaciones enviadas sin enlace de video',
        'Sin recordatorio, el contacto se olvida',
      ],
    },
    after: {
      title: 'Agendar con Nova',
      points: [
        'Horarios propuestos en la primera respuesta',
        'Disponibilidad real, con protección contra reservas dobles',
        'Enlace de Google Meet en cada invitación',
        'Recordatorios a las 24 horas y a 1 hora',
      ],
    },
  },
  benefitsTitle: 'De la respuesta a la invitación del calendario',
  benefits: [
    {
      eyebrow: 'Agendar',
      title: 'Agendado en el calendario correcto',
      text: 'Los huecos libres salen de los Google Calendar de tus vendedores. Cuando el contacto elige uno, la reunión se agenda con enlace de Google Meet y el hueco queda protegido contra reservas dobles.',
      bullets: [
        'Disponibilidad real de Google Calendar',
        'Protección contra reservas dobles',
        'Enlace de Google Meet incluido',
      ],
    },
    {
      eyebrow: 'Asignar',
      title: 'El vendedor correcto, siempre',
      text: 'La asignación decide de qué calendario salen los horarios: por turnos, ponderada, secuencial, primer hueco libre o por responsable.',
      bullets: [
        'Varios modos de asignación',
        'Límites semanales por vendedor',
        'Se define por campaña',
      ],
      link: {
        label: 'Más sobre la asignación de agenda',
      },
    },
    {
      eyebrow: 'Asistencia',
      title: 'Recordatorios y seguimiento de ausencias',
      text: 'Nova envía recordatorios 24 horas y 1 hora antes de la reunión. Si el contacto no se presenta, Nova hace seguimiento para reagendar.',
      bullets: [
        'Recordatorio a las 24 horas',
        'Recordatorio a 1 hora',
        'Seguimiento de ausencias',
      ],
    },
  ],
  steps: {
    title: 'Cómo se agenda una reunión',
    items: [
      {
        title: 'El contacto dice que sí',
        text: 'La respuesta se clasifica como interesada.',
      },
      {
        title: 'Se buscan huecos',
        text: 'Se leen los horarios libres del calendario del vendedor asignado.',
      },
      {
        title: 'Se proponen horarios',
        text: 'Nova responde en el mismo hilo.',
      },
      {
        title: 'El contacto elige',
        text: 'La reunión se agenda con enlace de Meet.',
      },
      {
        title: 'Recordatorios',
        text: 'Enviados 24 horas y 1 hora antes.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Los contactos tienen que usar un enlace de reserva?',
      answer: 'No. Nova ofrece horarios en una respuesta de correo normal y el contacto solo contesta con el que prefiere. Hay planes para una página pública de reservas.',
    },
    {
      question: '¿Qué calendarios son compatibles?',
      answer: 'Google Calendar, mediante tu conexión con Google Workspace.',
    },
    {
      question: '¿Y si el hueco se ocupa antes de que el contacto responda?',
      answer: 'La protección contra reservas dobles vuelve a revisar el calendario antes de agendar, así que un hueco ocupado no se reserva dos veces.',
    },
    {
      question: '¿Qué pasa si una reunión se cancela en Google Calendar?',
      answer: 'Sincronizar las cancelaciones hechas directamente en el calendario está en la hoja de ruta. Hoy, actualiza el estado de la reserva en 247Meetings.',
    },
  ],
  cta: {
    title: 'Deja que Nova se encargue de la agenda',
    description: 'Responde “me interesa” a un correo de prueba en la demo y recibe una invitación real.',
  },
}
