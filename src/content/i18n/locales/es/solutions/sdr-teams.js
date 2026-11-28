// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'IA para equipos SDR: deja de hacer seguimientos a mano | 247Meetings',
    description: 'Devuelve a tus SDR su día. Nova envía los seguimientos, clasifica cada respuesta y agenda reuniones, para que tu equipo dedique su tiempo a conversaciones reales.',
  },
  hero: {
    eyebrow: 'Para equipos SDR',
    description: 'Tus SDR fueron contratados para iniciar conversaciones, no para copiar y pegar seguimientos ni perseguir huecos en el calendario. Nova asume el trabajo repetitivo, y tu equipo dedica su tiempo a las respuestas que necesitan a una persona.',
    pains: [
      'Horas al día en seguimientos manuales',
      'Respuestas cálidas perdidas en bandejas compartidas',
      'Idas y vueltas para acordar horarios',
    ],
  },
  beforeAfter: {
    title: 'El mismo equipo, una semana muy distinta',
    description: 'La mayor parte del tiempo de un SDR se va en trabajo que no requiere criterio. Esa es la parte que asume Nova.',
    before: {
      title: 'La semana de un SDR hoy',
      points: [
        'Pasos de seguimiento enviados a mano, a menudo tarde',
        'Respuestas de fuera de la oficina y de bajas clasificadas manualmente',
        'Cinco emails para acordar una hora de reunión',
        'Cada comercial con sus propias plantillas y tiempos',
      ],
    },
    after: {
      title: 'La semana de un SDR con Nova',
      points: [
        'Seguimientos enviados a tiempo, detenidos al recibir respuesta',
        'Respuestas clasificadas automáticamente en nueve tipos',
        'Leads interesados agendados directamente en los calendarios',
        'Un estándar único para tiempos, tono e hilos',
      ],
    },
  },
  workflows: {
    title: 'Cuatro flujos de trabajo que los equipos SDR delegan en Nova',
    description: 'Qué activa cada uno, qué hace Nova y qué se queda para tus comerciales.',
    items: [
      {
        title: 'Seguimiento sin copiar y pegar',
        text: 'Cada paso sale a tiempo, en el mismo hilo, para cada lead.',
        steps: [
          {
            who: 'trigger',
            text: 'Sin respuesta tras el intervalo que definiste',
          },
          {
            who: 'nova',
            text: 'Escribe y envía el siguiente paso como «Re:»',
          },
          {
            who: 'you',
            text: 'Nada, a menos que respondan',
          },
        ],
      },
      {
        title: 'Clasifica la bandeja de entrada',
        text: 'Las respuestas rutinarias se gestionan solas. Las interesantes llegan a una persona.',
        steps: [
          {
            who: 'trigger',
            text: 'Llega una respuesta',
          },
          {
            who: 'nova',
            text: 'La clasifica y luego pospone, suprime o responde',
          },
          {
            who: 'you',
            text: 'Asume los traspasos que requieren criterio',
          },
        ],
      },
      {
        title: 'Agenda sin idas y vueltas',
        text: 'Los leads interesados reciben horas reales para reunirse en el mismo hilo.',
        steps: [
          {
            who: 'trigger',
            text: 'Un lead dice que sí',
          },
          {
            who: 'nova',
            text: 'Propone huecos y reserva en el calendario del comercial asignado',
          },
          {
            who: 'you',
            text: 'Prepara la llamada',
          },
        ],
      },
      {
        title: 'Revisa en lote, no uno a uno',
        text: 'Mientras se genera confianza, aprueba personas enteras de una vez.',
        steps: [
          {
            who: 'trigger',
            text: 'Los borradores esperan en la cola de aprobación',
          },
          {
            who: 'nova',
            text: 'Los agrupa y aprende de los motivos de rechazo',
          },
          {
            who: 'you',
            text: 'Aprueba en lote, edita o rechaza',
          },
        ],
      },
    ],
  },
  recommended: [
    'follow-up-sequences',
    'reply-handling',
    'approvals',
  ],
  quote: {
    text: 'Mi equipo dejó de vivir en hojas de cálculo con fechas de seguimiento. Pasan la mañana en traspasos y llamadas, y Nova hace el resto.',
    name: 'Lena Fischer',
    role: 'Responsable de SDR, Orbitly',
  },
  faqs: [
    {
      question: '¿Nova sustituye a mis SDR?',
      answer: 'Sustituye las partes repetitivas del trabajo: seguimientos, clasificación de respuestas y programación. Tus comerciales conservan las conversaciones que necesitan a una persona.',
    },
    {
      question: '¿Puede cada comercial enviar desde su propio buzón?',
      answer: 'Sí. Cada buzón se conecta a través de Google Workspace, con su propio programa de aumento gradual y su límite diario.',
    },
    {
      question: '¿Cómo se reparten las reuniones entre el equipo?',
      answer: 'El enrutamiento de calendarios decide: por turnos, ponderado, secuencial, el primero disponible o por propietario, con límites semanales por persona.',
    },
    {
      question: '¿Pueden los responsables ver lo que hizo cada comercial y Nova?',
      answer: 'Sí. Cada acción está en el feed de actividad, y las aprobaciones y los traspasos quedan vinculados a la persona que los hizo.',
    },
  ],
  cta: {
    title: 'Devuelve a tus SDR sus mañanas',
    description: 'Mira una jornada completa del trabajo de Nova para un equipo SDR en la demo.',
  },
}
