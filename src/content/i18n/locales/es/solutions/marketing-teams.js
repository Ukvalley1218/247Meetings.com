// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Seguimiento de eventos y webinars para marketing | 247Meetings',
    description: 'Convierte las listas de eventos y webinars en reuniones agendadas. Nova escribe seguimientos personales, responde a las respuestas y agenda llamadas para ventas mientras el interés sigue fresco.',
  },
  hero: {
    eyebrow: 'Para equipos de marketing',
    description: 'Los eventos y webinars generan interés que se apaga en pocos días. Nova hace seguimiento personal con cada asistente, responde a sus respuestas y agenda reuniones para ventas antes de que pase el momento.',
    pains: [
      'Listas de eventos que llevan una semana sin tocar',
      'Envíos masivos de «gracias por asistir»',
      'Leads pasados a ventas sin contexto',
    ],
  },
  beforeAfter: {
    title: 'De la lista de asistentes a la reunión de ventas',
    description: 'El seguimiento tras un evento importa más que el propio evento. Además, es el paso que suele retrasarse.',
    before: {
      title: 'El seguimiento de eventos hoy',
      points: [
        'Listas subidas días después del evento',
        'Un mismo email tipo boletín para todos',
        'Las respuestas llegan a una bandeja de marketing',
        'Ventas pide «hacer seguimiento» sin ningún contexto',
      ],
    },
    after: {
      title: 'Seguimiento de eventos con Nova',
      points: [
        'Listas importadas y verificadas el mismo día',
        'Emails personales que mencionan el evento',
        'Respuestas contestadas y reuniones agendadas',
        'Las reuniones agendadas aparecen en los calendarios de ventas',
      ],
    },
  },
  workflows: {
    title: 'Cuatro flujos de trabajo que los equipos de marketing delegan en Nova',
    description: 'Qué activa cada uno, qué hace Nova y qué se queda contigo.',
    items: [
      {
        title: 'Importa la lista de asistentes',
        text: 'Los escaneos de credenciales y las exportaciones de registro se convierten en leads verificados.',
        steps: [
          {
            who: 'trigger',
            text: 'Termina el evento o el webinar',
          },
          {
            who: 'nova',
            text: 'Asigna y verifica el CSV, elimina las bajas',
          },
          {
            who: 'you',
            text: 'Elige la campaña y la persona',
          },
        ],
      },
      {
        title: 'Haz seguimiento mientras el interés está fresco',
        text: 'Cada email menciona el evento y el cargo del asistente.',
        steps: [
          {
            who: 'trigger',
            text: 'La campaña se lanza',
          },
          {
            who: 'nova',
            text: 'Envía seguimientos personales y se detiene al recibir respuesta',
          },
          {
            who: 'you',
            text: 'Aprueba los primeros emails si lo deseas',
          },
        ],
      },
      {
        title: 'Agenda reuniones para ventas',
        text: 'Los asistentes interesados pasan directamente a un calendario de ventas.',
        steps: [
          {
            who: 'trigger',
            text: 'Un asistente responde con interés',
          },
          {
            who: 'nova',
            text: 'Agenda una llamada en el calendario del comercial asignado',
          },
          {
            who: 'you',
            text: 'Informa de las reuniones generadas por el evento',
          },
        ],
      },
      {
        title: 'Deriva las preguntas a la persona adecuada',
        text: 'Las consultas de precio y las peticiones de llamada llegan a una persona, con el hilo adjunto.',
        steps: [
          {
            who: 'trigger',
            text: 'Un asistente pregunta algo delicado',
          },
          {
            who: 'nova',
            text: 'Pasa el hilo en lugar de responder',
          },
          {
            who: 'you',
            text: 'Derívalo a ventas o respóndelo tú mismo',
          },
        ],
      },
    ],
  },
  recommended: [
    'lead-import',
    'follow-up-sequences',
    'calendar-routing',
  ],
  quote: {
    text: 'Nuestras listas de webinars se enfriaban antes de que alguien les escribiera. Ahora los seguimientos salen a la mañana siguiente, y ventas ve las reuniones en sus calendarios.',
    name: 'Jonas Weber',
    role: 'Responsable de generación de demanda, Orbitly',
  },
  faqs: [
    {
      question: '¿Pueden los emails mencionar el evento concreto?',
      answer: 'Sí. Describe el evento en los detalles de la persona o del producto de la campaña, y Nova escribe seguimientos que lo mencionan.',
    },
    {
      question: '¿Sustituye esto a nuestra herramienta de email marketing?',
      answer: 'No. Los boletines y los programas de nutrición siguen donde están. Nova se encarga del seguimiento uno a uno, cuyo objetivo es una reunión.',
    },
    {
      question: '¿A quién van las reuniones agendadas?',
      answer: 'A tus comerciales, mediante el enrutamiento de calendarios: por turnos, ponderado, el primero disponible o por propietario.',
    },
    {
      question: '¿Podemos medir las reuniones por evento?',
      answer: 'Sí. Lleva cada evento como una campaña independiente y compara las reuniones agendadas en el panel.',
    },
  ],
  cta: {
    title: 'Convierte tu próximo evento en reuniones',
    description: 'Trae una lista de asistentes a la demo y mira el seguimiento que enviaría Nova.',
  },
}
