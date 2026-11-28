// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Asignación de reuniones por turnos para equipos de ventas | 247Meetings',
    description: 'Asigna las reuniones agendadas al vendedor correcto con reparto por turnos, secuencial, ponderado, por primer hueco libre o por responsable, con límites semanales.',
  },
  hero: {
    description: 'Decide quién se queda cada reunión que agenda Nova. Repártelas por igual, dales más peso a tus mejores cerradores, envíalas a quien esté libre antes o mantenlas con el responsable de la cuenta.',
  },
  problem: {
    title: 'Quién toma la reunión no debería ser un debate',
    description: 'Un reparto desigual de reuniones agota a algunos vendedores y deja sin nada a otros.',
    before: {
      title: 'Asignación a mano',
      points: [
        'Las reuniones van a quien vio primero la respuesta',
        'Los mejores vendedores se saturan',
        'Los responsables de cuenta pierden sus propios contactos',
        'Nadie controla quién recibió qué',
      ],
    },
    after: {
      title: 'Asignación con 247Meetings',
      points: [
        'Reglas claras deciden cada reserva',
        'Los límites semanales protegen el calendario de cada vendedor',
        'Los responsables conservan sus cuentas',
        'Cada reserva muestra a quién se asignó',
      ],
    },
  },
  benefitsTitle: 'Cada reunión, a la persona correcta',
  benefits: [
    {
      eyebrow: 'Cerradores',
      title: 'Añade a quienes toman las reuniones',
      text: 'Añade a cada cerrador y conecta su Google Calendar. Nova solo ofrece horarios cuando esa persona está libre de verdad.',
      bullets: [
        'Un calendario por cerrador',
        'Disponibilidad real',
        'Protección contra reservas dobles',
      ],
      link: {
        label: 'Más sobre el agendamiento automático',
      },
    },
    {
      eyebrow: 'Límites',
      title: 'Los límites semanales lo hacen justo',
      text: 'Define el máximo de reuniones que cada persona debe tomar por semana. Cuando alguien llega a su límite, la asignación pasa a la siguiente persona.',
      bullets: [
        'Límite semanal de reuniones por persona',
        'Desborde automático',
        'Carga visible por vendedor',
      ],
    },
    {
      eyebrow: 'Resultados',
      title: 'Mira quién agendó qué',
      text: 'Cada reserva registra a qué vendedor se asignó, así el panel muestra las reuniones por persona y por campaña.',
      bullets: [
        'Reuniones por vendedor',
        'Reuniones por campaña',
        'Cada reserva en el registro de actividad',
      ],
      link: {
        label: 'Más sobre la analítica',
      },
    },
  ],
  table: {
    eyebrow: 'Modos de asignación',
    title: 'Elige el modo que encaja con tu equipo',
    columns: [
      'Modo',
      'Cómo funciona',
      'Ideal para',
    ],
    rows: [
      [
        'Por turnos',
        'Cada nueva reunión va a la siguiente persona en orden.',
        'Equipos de vendedores parecidos',
      ],
      [
        'Secuencial',
        'Llena a una persona hasta su límite y luego a la siguiente.',
        'Un cerrador principal con respaldo',
      ],
      [
        'Ponderado',
        'Reparte las reuniones por porcentaje, por ejemplo 50 / 30 / 20.',
        'Equipos con distinta experiencia',
      ],
      [
        'Primer hueco libre',
        'Ofrece a quien tenga el hueco libre más cercano.',
        'Rapidez hasta la reunión',
      ],
      [
        'Por segmento o responsable',
        'Envía los contactos al vendedor responsable de ese segmento o cuenta.',
        'Equipos por territorio',
      ],
    ],
  },
  steps: {
    title: 'Configurar la asignación',
    items: [
      {
        title: 'Añade cerradores',
        text: 'Conecta el Google Calendar de cada persona.',
      },
      {
        title: 'Define límites',
        text: 'Elige un límite semanal de reuniones por persona.',
      },
      {
        title: 'Elige un modo',
        text: 'Por turnos, ponderado, primer hueco libre y más.',
      },
      {
        title: 'Agenda',
        text: 'Nova ofrece horarios del calendario elegido.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Distintas campañas pueden asignar de forma distinta?',
      answer: 'Sí. Cada campaña puede usar su propio modo de asignación y sus cerradores.',
    },
    {
      question: '¿Cómo sabe Nova cuándo está libre un vendedor?',
      answer: 'Lee el tiempo libre y ocupado del Google Calendar del vendedor y solo ofrece huecos disponibles, y vuelve a comprobar antes de agendar.',
    },
    {
      question: '¿Cada reunión asignada tiene enlace de video?',
      answer: 'Sí. Cada reunión que agenda Nova incluye un enlace de Google Meet, sea cual sea el vendedor asignado.',
    },
    {
      question: '¿La asignación está vinculada a los responsables de mi CRM?',
      answer: 'La asignación por responsable funciona con los responsables que definas en 247Meetings. El envío de datos de vuelta a tu CRM llegará pronto.',
    },
  ],
  cta: {
    title: 'Reparte las reuniones de forma justa y automática',
    description: 'Configura la asignación para tu equipo en la demo.',
  },
}
