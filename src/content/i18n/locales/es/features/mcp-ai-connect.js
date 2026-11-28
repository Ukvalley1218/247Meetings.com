// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'MCP para automatización de ventas (acceso anticipado) | 247Meetings',
    description: 'Un servidor MCP previsto permitirá que los asistentes de IA gestionen tu prospección: crear campañas, revisar respuestas, aprobar borradores y agendar reuniones. Únete a la lista de espera.',
  },
  hero: {
    description: 'Estamos creando un servidor MCP para que el asistente de IA que ya usas pueda gestionar tu prospección: «crea una campaña para CFO de fintech, muéstrame las respuestas de ayer, aprueba los borradores». Está en acceso anticipado, y puedes unirte a la lista de espera hoy.',
    secondary: {
      label: 'Únete a la lista de espera',
    },
  },
  problem: {
    title: 'Tu asistente de IA todavía no puede llegar a tu prospección',
    description: 'Le pides a un asistente que planifique una campaña y luego copias su respuesta a mano en otra herramienta.',
    before: {
      title: 'Hoy',
      points: [
        'El asistente escribe, tú copias y pegas',
        'Revisar respuestas implica cambiar de aplicación',
        'Las aprobaciones ocurren en una pantalla aparte',
        'Ningún contexto compartido entre herramientas',
      ],
    },
    after: {
      title: 'Con MCP (previsto)',
      points: [
        'Pide a tu asistente que cree y lance campañas',
        'Pregunta qué respuestas necesitan a una persona',
        'Aprueba borradores en la misma conversación',
        'Cada acción registrada y limitada por tu nivel de autonomía',
      ],
    },
  },
  benefitsTitle: 'Para qué está diseñado el servidor MCP',
  benefits: [
    {
      eyebrow: 'Seguridad',
      title: 'Tu nivel de autonomía sigue aplicándose',
      text: 'Las herramientas de lectura, como listar campañas o respuestas, son seguras por defecto. Las de escritura, como lanzar una campaña o aprobar borradores, están limitadas por tu nivel de autonomía y piden confirmación.',
      bullets: [
        'Herramientas de lectura activadas por defecto',
        'Las herramientas de escritura requieren confirmación',
        'Herramientas solo para administradores para el freno y la autonomía',
      ],
      link: {
        label: 'Más sobre niveles de autonomía',
      },
    },
    {
      eyebrow: 'Auditoría',
      title: 'Cada acción del asistente queda registrada',
      text: 'Las acciones realizadas mediante MCP aparecerán en el mismo feed de actividad del agente que todo lo demás, para que siempre puedas ver qué hizo tu asistente.',
      bullets: [
        'Mismo feed de actividad',
        'Tokens de acceso limitados a la organización',
        'Mínimo privilegio por diseño',
      ],
      link: {
        label: 'Más sobre analítica',
      },
    },
    {
      eyebrow: 'Acceso',
      title: 'Limitado a tu organización',
      text: 'El servidor está previsto para envolver la API REST existente de 247Meetings con tokens limitados a la organización, de modo que un asistente solo vea tu espacio de trabajo y solo haga lo que permita su token.',
      bullets: [
        'Envuelve la API REST existente',
        'Tokens limitados a la organización',
        'Funciona con cualquier cliente MCP',
      ],
      link: {
        label: 'Más sobre roles de equipo',
      },
    },
  ],
  table: {
    eyebrow: 'Herramientas previstas',
    title: 'La lista de herramientas MCP propuesta',
    description: 'Esta lista es una propuesta y puede cambiar antes del lanzamiento.',
    columns: [
      'Herramientas',
      'Qué hacen',
      'Tipo',
    ],
    rows: [
      [
        'list_campaigns, get_campaign_stats',
        'Ver campañas y sus resultados',
        {
          text: 'Lectura',
        },
      ],
      [
        'create_campaign, launch_campaign, pause_campaign, resume_campaign',
        'Crear y controlar campañas',
        {
          text: 'Escritura',
        },
      ],
      [
        'import_leads, list_leads',
        'Añadir y explorar leads',
        {
          text: 'Lectura / escritura',
        },
      ],
      [
        'list_pending_approvals, approve_draft, edit_draft, reject_draft',
        'Gestionar la cola de aprobaciones',
        {
          text: 'Escritura',
        },
      ],
      [
        'list_replies, reclassify_reply, list_handoffs, take_handoff',
        'Revisar respuestas y traspasos',
        {
          text: 'Lectura / escritura',
        },
      ],
      [
        'find_free_slots, book_meeting, list_bookings, update_booking_status',
        'Gestionar reuniones',
        {
          text: 'Escritura',
        },
      ],
      [
        'get_dashboard, get_deliverability, list_incidents',
        'Revisar rendimiento y salud',
        {
          text: 'Lectura',
        },
      ],
      [
        'set_autonomy_level, engage_or_release_brake',
        'Cambiar la configuración de seguridad',
        {
          text: 'Administrador',
        },
      ],
    ],
  },
  steps: {
    title: 'Cómo está previsto que funcione',
    items: [
      {
        title: 'Conectar',
        text: 'Añade el servidor MCP de 247Meetings a tu cliente de IA.',
      },
      {
        title: 'Autorizar',
        text: 'Usa un token limitado a la organización.',
      },
      {
        title: 'Preguntar',
        text: 'Habla con tu asistente en lenguaje sencillo.',
      },
      {
        title: 'Confirmar',
        text: 'Las acciones de escritura piden permiso antes de ejecutarse.',
      },
    ],
  },
  waitlist: {
    title: 'Obtén acceso anticipado a MCP',
    description: 'Cuéntanos qué asistente de IA usas. Invitaremos a los miembros de la lista de espera a medida que se abra el servidor MCP.',
  },
  faqs: [
    {
      question: '¿Está disponible el servidor MCP ahora?',
      answer: 'Todavía no. Está en fase de planificación de acceso anticipado. Únete a la lista de espera y te escribiremos cuando se abra.',
    },
    {
      question: '¿Qué asistentes de IA funcionarán con él?',
      answer: 'Cualquier cliente que admita el Model Context Protocol, incluidos Claude, clientes tipo ChatGPT y agentes personalizados.',
    },
    {
      question: '¿Podría un asistente enviar correos sin mi aprobación?',
      answer: 'Solo dentro del nivel de autonomía que definas. Las acciones de escritura están previstas para pedir confirmación, y la configuración de seguridad es solo para administradores.',
    },
    {
      question: '¿Qué tipo de peticiones admitirá?',
      answer: 'Por ejemplo: «Muestra las respuestas de las últimas 24 h que necesiten a una persona», «Lanza la campaña de CFO de fintech con nivel de autonomía 2» o «¿Por qué está activado mi freno?».',
    },
  ],
  cta: {
    title: '¿Quieres MCP antes? Cuéntanos cómo lo usarías.',
    description: 'Reserva una demo para ver lo que funciona hoy y comparte tu caso de uso de MCP con el equipo.',
  },
}
