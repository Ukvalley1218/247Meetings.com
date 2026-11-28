// DRAFT translation by Claude — needs native-speaker review before launch.
/** Home page text in es. Same shape as en.js; anything missing falls back to English. */
export default {
  days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],

  intro: {
    ariaLabel: 'Animación de introducción',
  },

  globe: {
    srDescription: 'Nova envía cada correo a las 09:42 en la zona horaria del contacto, luego lee las respuestas y agenda la reunión.',
    timeCaption: 'en la zona horaria de cada contacto',
    legend: ['Correo enviado a las 09:42 hora local', 'Respuesta leída', 'Reunión agendada'],
    labels: {
      sent: '{city} · {time} · enviado',
      replied: '{city} · respondió',
      booked: '{city} · Reunión agendada',
      bookedAt: 'Reunión agendada · {city} · {slot}',
    },
  },

  logoStrip: {
    ariaLabel: 'Clientes',
    title: 'Equipos que agendan reuniones con Nova',
  },

  story: {
    eyebrow: 'Ejemplo · un contacto',
    title: 'Un contacto, un día',
    description:
      'Sigue a un contacto de ejemplo, Dana R., desde el primer correo de Nova hasta una reunión en el calendario de tu vendedor. Todas las horas están en su zona horaria.',
    leadRole: 'VP de Finanzas',
    email: {
      subject: '¿Un cierre de mes más rápido?',
      lines: [
        'Hola, Dana: dirijo un pequeño equipo que ayuda a líderes de finanzas a acortar el cierre.',
        '¿Te serviría una llamada de 20 minutos la próxima semana?',
      ],
    },
    reply: 'Parece relevante. ¿Podemos hablar la próxima semana?',
    replyTypes: ['Objeción', 'Ahora no', 'Fuera de la oficina', 'Baja', 'Llámame', 'Reenviado', 'Interesado'],
    booked: 'Enlace de Google Meet enviado · recordatorios 24 h y 1 h antes',
    beats: [
      {
        label: 'Redacción',
        title: 'Nova escribe el primer correo',
        text: 'Redactado a partir del perfil de tu empresa, tu producto y tu buyer persona, más lo que Nova sabe de Dana, y revisado para detectar activadores de spam.',
        detail:
          'Correo de ejemplo para Dana R., VP de Finanzas. Asunto: ¿Un cierre de mes más rápido? Hola, Dana: dirijo un pequeño equipo que ayuda a líderes de finanzas a acortar el cierre. ¿Te serviría una llamada de 20 minutos la próxima semana?',
      },
      {
        label: 'Enviado',
        title: 'Enviado desde tu propio buzón',
        text: 'Sale de tu buzón de Google Workspace a las 09:42 en la zona horaria de Dana, dentro de la ventana de envío de lunes a viernes de 9:00 a 17:00.',
      },
      {
        label: 'Respuesta',
        title: 'Dana responde',
        text: 'La respuesta se vincula con su contacto y su hilo, y se detienen los seguimientos pendientes de su secuencia.',
        detail: 'Su respuesta: “Parece relevante. ¿Podemos hablar la próxima semana?”',
      },
      {
        label: 'Clasificada',
        title: 'Leída y clasificada: Interesado',
        text: 'Nova clasifica cada respuesta en uno de nueve tipos, cada uno con su propia acción. Puedes reclasificar cualquier respuesta.',
        detail: 'Tipo de respuesta: Interesado.',
      },
      {
        label: 'Horarios',
        title: 'Tres horarios para reunirse',
        text: 'Nova responde en el mismo hilo con horarios realmente libres del Google Calendar de tu vendedor.',
        detail: 'Horarios propuestos: {slots}.',
      },
      {
        label: 'Agendada',
        title: 'Reunión agendada',
        text: 'Dana elige el martes a las 10:00. La reunión llega al calendario de tu vendedor con un enlace de Google Meet, y se envían recordatorios 24 horas y 1 hora antes.',
        detail: 'Enlace de Google Meet enviado · recordatorios 24 h y 1 h antes.',
      },
    ],
    list: {
      step: '{n}/{total} · {label}',
      typesIntro: 'Nueve tipos de respuesta. Esta es:',
    },
    pinned: {
      example: 'Ejemplo',
      localTime: 'Hora local de Dana',
      sendingWindow: 'Ventana de envío, lunes a viernes 09:00–17:00',
      step: '{n} de {total} · {label}',
      threadWith: 'Hilo con Dana R., VP de Finanzas',
      status: ['Redactando', 'Enviado', 'Respuesta recibida', 'Interesado', 'Horarios propuestos', 'Agendada'],
    },
    screen: {
      to: 'Para',
      draftedBy: 'Redactado por Nova',
      subject: 'Asunto:',
      spamChecked: 'Revisado para detectar activadores de spam',
      send: 'Enviar',
      you: 'Tú',
      sentTo: 'Para {name} · {day} {time} hora local',
      sent: 'Enviado',
      sentFrom: 'Enviado desde tu buzón de Google Workspace',
      followUpScheduled: 'Seguimiento 1 programado',
      followUpsStopped: 'Seguimientos detenidos: Dana respondió',
      replyType: 'Tipo de respuesta',
      novaInThread: 'Nova, en el mismo hilo',
      slotsMessage: 'Me alegra que te sirva, Dana. ¿Te funciona alguno de estos?',
      repsCalendar: 'Calendario del vendedor',
      nextWeek: 'la próxima semana',
    },
  },

  howItWorks: {
    eyebrow: 'Cómo funciona',
    title: 'Configúralo una vez. Nova hace el resto.',
    description: 'Cuatro pasos, de una bandeja conectada a reuniones en tu calendario.',
    stepLabel: 'Paso {n}: ',
    steps: [
      { title: 'Conecta Google Workspace', text: 'Autoriza una sola vez. Nova envía desde tus propios buzones y lee las respuestas en los mismos hilos.' },
      { title: 'Describe a quién le vendes', text: 'Agrega el perfil de tu empresa, tus productos y tus buyer personas, y luego importa contactos con el asistente de CSV.' },
      { title: 'Elige un nivel de autonomía', text: 'Empieza revisando cada correo. Pasa a modo totalmente automático cuando confíes en los borradores.' },
      { title: 'Nova agenda las reuniones', text: 'Las respuestas se contestan, se proponen horarios y las reuniones llegan a los calendarios de tus vendedores.' },
    ],
  },

  featureGrid: {
    eyebrow: 'Funciones',
    title: 'No se queda en el envío',
    description: 'La mayoría de las herramientas envían correos. Nova también gestiona la respuesta y agenda la reunión.',
    learnMore: 'Más información',
    learnMoreAbout: 'sobre {title}',
    items: [
      {
        title: 'Redacción de correos con IA',
        text: 'Cada correo se redacta a partir del perfil de tu empresa, tu producto, tu buyer persona, el contacto y el hilo hasta ese momento, y se revisa para detectar activadores de spam.',
      },
      {
        title: 'Seguimientos que se detienen al recibir respuesta',
        text: 'Secuencias con tiempos definidos que envían en el mismo hilo "Re:" y se detienen en cuanto alguien responde.',
      },
      {
        title: 'Cada respuesta gestionada',
        text: 'Nova clasifica las respuestas en nueve tipos, desde interesado hasta fuera de la oficina o amenaza legal, y toma la acción adecuada para cada una.',
      },
      {
        title: 'Agendamiento automático',
        text: 'Los horarios libres salen de Google Calendar. Las reservas incluyen enlace de Meet, protección contra reservas dobles y recordatorios.',
      },
      {
        title: 'Enrutamiento de calendario',
        text: 'Asigna reuniones al vendedor adecuado con enrutamiento round robin, ponderado, secuencial o por primera disponibilidad.',
      },
      {
        title: 'Protecciones de entregabilidad',
        text: 'Límites de calentamiento, verificaciones de DNS y un freno automático por tasas de rebote y de quejas protegen tu dominio de envío.',
      },
    ],
  },

  replies: {
    eyebrow: 'Gestión de respuestas',
    title: 'Cada respuesta, clasificada y contestada',
    description:
      'Nova lee cada respuesta, la clasifica en uno de nueve tipos y toma la acción adecuada: agendar, posponer, suprimir o pasarla a una persona.',
    incoming: 'Respuestas entrantes',
    example: 'Ejemplo',
    play: 'Reproducir respuestas',
    pause: 'Pausar respuestas',
    pausedWhileLooking: 'En pausa mientras miras',
    reading: 'Nova está leyendo la respuesta',
    justSorted: 'Recién clasificada',
    nineTypes: 'Nueve tipos de respuesta',
    sorted: 'Clasificada:',
    hint: 'Haz clic en cualquier tipo para ver cómo lo gestiona Nova',
    exampleReply: 'Respuesta de ejemplo',
    whatNovaDoes: 'Qué hace Nova',
    types: [
      { name: 'Interesado', example: '“Suena útil, ¿podemos hablar?”', action: 'Propone horarios y agenda la reunión', short: 'horarios enviados' },
      { name: 'Objeción', example: '“Ya usamos una herramienta para esto.”', action: 'Responde a la objeción, dentro de tu playbook', short: 'respondida' },
      { name: 'Ahora no', example: '“Quizá el próximo trimestre.”', action: 'Pospone el contacto y lo retoma más adelante', short: 'pospuesto' },
      { name: 'Fuera de la oficina', example: '“Vuelvo el día 14.”', action: 'Pausa y reanuda después de la fecha de regreso', short: 'en pausa hasta su regreso' },
      { name: 'Baja', example: '“Por favor, elimíname.”', action: 'Suprime la dirección de inmediato', short: 'suprimido' },
      { name: 'Amenaza legal', example: '“Voy a denunciar esto.”', action: 'Detiene el hilo y lo pasa a una persona', short: 'pasado a una persona' },
      { name: 'Llámame', example: '“Mejor llámame.”', action: 'Pasa el contacto a un vendedor', short: 'pasado a un vendedor' },
      { name: 'Reenviado', example: '“Sumo a mi colega Sam.”', action: 'Continúa la conversación con el nuevo contacto', short: 'nuevo contacto retomado' },
      { name: 'Rebote', example: 'Aviso de error de entrega', action: 'Suprime la dirección y la cuenta para el freno automático', short: 'suprimido, cuenta para el freno' },
    ],
    stream: [
      { from: 'Maya, Acme', text: 'Suena útil, ¿podemos hablar?' },
      { from: 'Fuera de la oficina', text: 'Estoy fuera hasta el día 14 con acceso limitado al correo.' },
      { from: 'Jonas, Northwind', text: 'Ya usamos una herramienta para esto.' },
      { from: 'Priya, Helix', text: 'Quizá el próximo trimestre, por ahora los presupuestos están cerrados.' },
      { from: 'Leo, Brightpath', text: 'Por favor, elimíname de tu lista.' },
      { from: 'Mail Delivery System', text: 'Error de entrega: dirección no encontrada.' },
      { from: 'Sara, Kinetic', text: 'Mejor llámame mañana por la mañana.' },
      { from: 'Tom, Orbital', text: 'Sumo a mi colega Sam, que se encarga de esto.' },
      { from: 'Dan, Vertex', text: 'El jueves me funciona. ¿Qué horarios tienes?' },
      { from: 'R. Hale', text: 'Vuelve a escribirme y lo denunciaré.' },
      { from: 'Fuera de la oficina', text: 'Vuelvo el lunes, responderé entonces.' },
      { from: 'Ana, Lumen', text: 'Interesante. ¿Me mandas un par de horarios?' },
    ],
  },

  productTour: {
    eyebrow: 'Dentro del producto',
    title: 'Ve exactamente lo que hace Nova',
    description: 'Cuatro pantallas que tu equipo usará todos los días.',
    tablistLabel: 'Pantallas del producto',
    tabs: [
      {
        label: 'Panel',
        title: 'Ve lo que Nova hizo hoy',
        text: 'Envíos, respuestas, reuniones y cada acción del agente, en un solo lugar.',
        bullets: ['Estadísticas de campaña y un informe anual', 'Feed de actividad con cada acción del agente', 'Reuniones agendadas por campaña'],
        more: 'Más sobre el panel',
      },
      {
        label: 'Aprobaciones',
        title: 'Aprueba, edita o rechaza con un clic',
        text: 'En los niveles de autonomía más bajos, los borradores te esperan aquí.',
        bullets: ['Edita un borrador antes de aprobarlo', 'Aprueba en bloque una buyer persona completa', 'Los motivos de rechazo enseñan a la IA'],
        more: 'Más sobre aprobaciones',
      },
      {
        label: 'Respuestas',
        title: 'Cada respuesta clasificada y contestada',
        text: 'Cada respuesta recibe un tipo, y cada tipo, una acción.',
        bullets: ['Nueve tipos de respuesta, una acción cada uno', 'Bajas suprimidas automáticamente', 'Amenazas legales y "llámame" pasan a una persona'],
        more: 'Más sobre respuestas',
      },
      {
        label: 'Reservas',
        title: 'Reuniones en el calendario correcto',
        text: 'Agendadas según la disponibilidad real, sin idas y vueltas.',
        bullets: ['Horarios según la disponibilidad de Google Calendar', 'Enlace de Meet y recordatorios 24 h y 1 h antes', 'Seguimiento de inasistencias'],
        more: 'Más sobre reservas',
      },
    ],
  },

  autonomyDial: {
    eyebrow: 'Niveles de autonomía',
    title: 'Tú eliges cuánto hace Nova sola',
    description: 'La mayoría de los equipos empieza en el Nivel 1, revisa una semana de borradores y luego sube de nivel de uno en uno.',
    levels: [
      { title: 'Revisar cada correo', text: 'Nova redacta. Tú apruebas cada correo antes de enviarlo.', review: 'Cada correo', alone: 'Redacta y pone en cola' },
      {
        title: 'Revisar solo los primeros correos',
        text: 'Tú apruebas el correo inicial. Los seguimientos y las respuestas se envían solos.',
        review: 'Solo primeros correos',
        alone: 'Seguimientos y respuestas',
      },
      { title: 'Solo plantillas aprobadas', text: 'Nova envía libremente, pero solo a partir de plantillas que tú aprobaste.', review: 'Plantillas nuevas', alone: 'Envía con plantillas aprobadas' },
      { title: 'Piloto automático total', text: 'Nova envía, responde y agenda sola. Los traspasos siguen llegándote a ti.', review: 'Solo traspasos', alone: 'Envía, responde y agenda' },
    ],
    legend: 'Nivel de autonomía',
    level: 'Nivel {n}',
    levelShort: 'N{n}',
    levelHeading: 'Nivel {n}: {title}',
    youReview: 'Tú revisas',
    novaAlone: 'Nova hace sola',
    summary: 'En este lote de ejemplo de {total}, {waiting} esperan tu aprobación, {handoffs} pasa a una persona y Nova envía {sent}.',
    counters: { waiting: 'Esperándote', sent: 'Enviados por Nova', handoffs: 'Pasados a una persona' },
    example: 'Ejemplo',
    play: 'Reproducir correos',
    pause: 'Pausar correos',
    track: { nova: 'Nova', check: 'Control de aprobación', sent: 'Enviado' },
    waitingLane: 'Esperando tu aprobación',
    approveAll: 'Aprobar todo',
    nothingWaiting: 'Nada pendiente. Nova los envía sola.',
    more: 'y {n} más',
    handoffLane: 'Pasados a una persona',
    handoffNote: 'Las solicitudes de llamada, las amenazas legales y los precios fuera del playbook llegan a ti en todos los niveles.',
    kinds: { first: 'Primer correo', followup: 'Seguimiento', reply: 'Respuesta', booking: 'Reserva', handoff: 'Traspaso' },
    routes: { approval: 'Requiere aprobación', handoff: 'A una persona', sent: 'Se envía' },
    approvedTemplate: 'Plantilla aprobada',
    newTemplate: 'Plantilla nueva',
    subjects: [
      'Idea para el outbound de Acme',
      'Re: Idea para el outbound de Acme',
      'Re: Suena útil',
      'Una pregunta para Northwind',
      'Jueves 10:30 agendado',
      '“Mejor llámame.”',
      'Re: Una pregunta para Northwind',
      'Re: Ya usamos una herramienta',
    ],
  },

  deliverability: {
    eyebrow: 'Entregabilidad',
    title: 'Diseñado para proteger tu dominio',
    description: 'Nova envía desde tu dominio real, así que lo cuida. Las protecciones funcionan en cada buzón, todo el tiempo.',
    items: [
      { title: 'Calendarios de calentamiento', text: 'Los buzones nuevos empiezan con poco volumen y crecen de forma gradual.' },
      { title: 'Freno automático', text: 'El envío se pausa si las tasas de rebote o de quejas superan tu límite.' },
      { title: 'Verificaciones de DNS', text: 'Revisamos por ti los registros SPF, DKIM, DMARC y de seguimiento.' },
      { title: 'Listas de supresión', text: 'Bloquea correos individuales o dominios completos con *@dominio.' },
      { title: 'Ventanas de envío locales', text: 'De lunes a viernes, 9:00–17:00, en la zona horaria de cada contacto.' },
      { title: 'Incidentes', text: 'Cada problema abre un incidente con una cronología, para que nada se pase por alto.' },
    ],
    button: 'Revisa tu dominio gratis',
  },

  autoBrake: {
    title: 'Simulador de freno automático',
    example: 'Ejemplo',
    play: 'Reproducir gráfico',
    pause: 'Pausar gráfico',
    paused: 'En pausa',
    sending: 'Enviando',
    sendsPerMinute: 'Envíos por minuto',
    bounceRate: 'Tasa de rebote',
    complaintRate: 'Tasa de quejas',
    overLimit: 'Sobre el límite',
    underLimit: 'Bajo el límite',
    limit: 'Límite {limit}%',
    valueOver: '{value} por ciento, igual o por encima del límite de {limit} por ciento',
    valueUnder: '{value} por ciento, por debajo del límite de {limit} por ciento',
    status: {
      normal: { title: 'Envío normal', text: 'Las tasas de rebote y de quejas están por debajo de los límites. Nova sigue enviando.' },
      paused: { title: 'Freno automático: envío en pausa', text: 'Se superó un límite, así que este buzón dejó de enviar y se abrió un incidente.' },
      recovered: { title: 'Freno automático: sigue en pausa', text: 'Las tasas volvieron a estar bajo los límites. El envío sigue en pausa hasta que un administrador libere el freno.' },
    },
    release: 'Liberar freno (admin)',
    timeline: 'Cronología del incidente',
    noIncidents: 'Sin incidentes. Los límites se revisan todo el tiempo.',
    log: {
      paused: 'Buzón en pausa, incidente abierto y equipo notificado',
      bounceCause: 'La tasa de rebote de {value}% superó el límite de {limit}%',
      complaintCause: 'La tasa de quejas de {value}% superó el límite de {limit}%',
      backUnder: 'Tasas de nuevo bajo los límites. El freno sigue activo hasta que un administrador lo libere',
      released: 'Un administrador liberó el freno. Envío reanudado, incidente resuelto',
    },
  },

  integrations: {
    eyebrow: 'Integraciones',
    title: 'Funciona con las herramientas que ya usas',
    description: 'Google Workspace se encarga del envío y el agendamiento. Los CRM y los proveedores de datos de contactos se conectan a su alrededor.',
    seeAll: 'Ver todas las integraciones',
    statuses: { available: 'Disponible', connect: 'Conexión · sincronización próximamente', soon: 'Catálogo · importación próximamente' },
    items: [
      { name: 'Gmail', text: 'Envía y lee respuestas desde tus propios buzones.' },
      { name: 'Google Calendar', text: 'Encuentra horarios libres y agenda con un enlace de Meet.' },
      { name: 'Google Workspace', text: 'Delegación de todo el dominio con cuatro permisos acotados.' },
      { name: 'HubSpot', text: 'Conecta tu portal hoy. La sincronización saliente está en camino.' },
      { name: 'Salesforce', text: 'Conecta tu org hoy. La sincronización saliente está en camino.' },
      { name: 'Pipedrive', text: 'Conecta tu cuenta hoy. La sincronización saliente está en camino.' },
      { name: 'Apollo y proveedores de datos', text: 'Apollo, ZoomInfo, Lusha, Hunter, Clearbit y más.' },
    ],
  },

  stats: {
    heading: '247Meetings en cifras',
    items: [
      { label: 'tipos de respuesta clasificados y gestionados' },
      { label: 'niveles de autonomía, de revisarlo todo a totalmente automático' },
      { label: 'recordatorios de reunión enviados automáticamente' },
      { label: 'ventana de envío entre semana, en la zona horaria del contacto' },
    ],
  },

  testimonials: {
    eyebrow: 'Clientes',
    title: 'Lo que dicen los equipos sobre Nova',
    description: 'Fundadores, líderes de ventas y equipos de RevOps sobre delegar el outbound en un agente de IA.',
    items: [
      {
        quote:
          'Antes perdíamos respuestas de contactos interesados en la bandeja de alguien. Ahora cada respuesta se contesta en minutos y la reunión ya está en el calendario del vendedor correcto.',
        name: 'Maya Chen',
        role: 'Head of Sales, Northfield Analytics',
      },
      {
        quote:
          'Soy fundador sin equipo y sin SDR. Nova me agenda las primeras llamadas cada semana, y yo sigo aprobando el correo inicial de cada secuencia.',
        name: 'Daniel Okafor',
        role: 'Fundador, Ledgerline',
      },
      {
        quote:
          'El freno automático pausó un buzón antes de que nuestra tasa de rebote se volviera un problema. Eso fue lo que le dio confianza a TI para dejar que una IA enviara desde nuestro dominio.',
        name: 'Priya Raman',
        role: 'Líder de RevOps, Brightway Logistics',
      },
    ],
  },

  pricingTeaser: {
    eyebrow: 'Precios',
    title: 'Precios simples que escalan con las reuniones, no con los usuarios',
    description: 'Todos los planes incluyen el ciclo completo: redacción, seguimientos, gestión de respuestas y agendamiento.',
    recommended: 'Recomendado',
    perMonth: '/ mes',
    custom: 'A medida',
    plans: {
      starter: {
        name: 'Starter',
        pitch: 'Para fundadores que prueban el outbound.',
        cta: 'Empezar gratis',
        features: ['1 buzón de envío', 'Redacción y seguimientos con IA', 'Clasificación de respuestas'],
      },
      growth: {
        name: 'Growth',
        pitch: 'Para equipos de ventas pequeños.',
        cta: 'Empezar gratis',
        features: ['Hasta 5 buzones de envío', 'Todo lo de Starter', 'Enrutamiento de calendario entre vendedores'],
      },
      scale: {
        name: 'Scale',
        pitch: 'Para equipos de SDR y agencias.',
        cta: 'Empezar gratis',
        features: ['Hasta 15 buzones de envío', 'Todo lo de Growth', 'Varios espacios de trabajo'],
      },
    },
    needMore: '¿Necesitas más buzones o una revisión de seguridad?',
    compareAll: 'Comparar todos los planes',
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Preguntas frecuentes',
    stillHaveQuestions: '¿Tienes más preguntas?',
    talkToUs: 'Habla con nosotros',
    seeAll: 'Ver todas las preguntas',
    items: [
      {
        question: '¿Qué hace Nova exactamente?',
        answer:
          'Nova redacta y envía tus primeros correos y seguimientos, lee cada respuesta, la clasifica en uno de nueve tipos, la contesta, propone horarios de reunión y agenda la reunión en el Google Calendar del vendedor correcto con un enlace de Meet. También envía recordatorios y hace seguimiento de las inasistencias.',
      },
      {
        question: '¿Tengo que dejar que la IA envíe sola?',
        answer:
          'No. Hay cuatro niveles de autonomía. En el Nivel 1 apruebas cada correo. En el Nivel 4 Nova funciona sola. La mayoría de los equipos empieza en el Nivel 1 y sube a medida que confía en los borradores.',
      },
      {
        question: '¿Qué proveedores de correo admiten?',
        answer:
          'Hoy, Google Workspace. Nova envía desde tus propios buzones mediante delegación de todo el dominio y agenda en Google Calendar. El soporte para cuentas de Gmail fuera de Workspace está en desarrollo.',
      },
      {
        question: '¿Cómo protegen mi dominio de envío?',
        answer:
          'Los buzones nuevos aumentan su volumen poco a poco. Los envíos se hacen entre semana, en el horario laboral local de cada contacto. Si las tasas de rebote o de quejas superan tu límite, un freno automático pausa el envío y abre un incidente. También revisamos tus registros SPF, DKIM y DMARC y verificamos listas negras.',
      },
      {
        question: '¿Qué pasa cuando alguien dice "llámame" o amenaza con acciones legales?',
        answer:
          'Nova pasa el hilo a una persona. Las amenazas legales, las solicitudes de llamada y las preguntas de precios fuera de tu playbook van a la cola de traspasos de tu equipo en lugar de recibir una respuesta automática.',
      },
      {
        question: '¿Puedo conectar ChatGPT o Claude a 247Meetings?',
        answer:
          'Un servidor MCP que permite a los asistentes de IA gestionar tu outbound está en acceso anticipado. Únete a la lista de espera en la página de MCP y te avisaremos cuando abra.',
      },
    ],
  },

  ctaBand: {
    ariaLabel: 'Cómo Nova te consigue una reunión',
    stages: ['Contacto', 'Correo', 'Respuesta', 'Reunión'],
  },
}
