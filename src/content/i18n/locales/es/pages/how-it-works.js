// DRAFT translation by Claude — needs native-speaker review before launch.
export const howItWorksPage = {
  breadcrumb: {
    product: 'Producto',
    self: 'Cómo funciona',
  },
  actions: {
    setup: 'Empezar por la configuración',
  },
  faqTitle: 'Preguntas sobre cómo empezar',
  meta: {
    title: 'Cómo funciona la prospección por correo con IA, paso a paso | 247Meetings',
    description: 'De conectar Google Workspace a una reunión agendada: cómo 247Meetings configura, lanza y gestiona tu prospección, y dónde mantienes el control.',
  },
  hero: {
    title: 'Cómo funciona 247Meetings, paso a paso',
    description: 'Configuras todo una sola vez. Después, Nova lleva el trabajo diario de la prospección y tú intervienes donde quieras. Esto es exactamente lo que pasa, en orden.',
  },
  setup: {
    eyebrow: 'Parte 1 · Configuración',
    title: 'Antes del primer correo',
    description: 'Cuatro cosas que se hacen una sola vez. Nuestro equipo puede hacerlas contigo durante el onboarding.',
    dialOf: 'de {n} · se configura una vez',
    visuals: {
      example: 'Ejemplo',
      connect: {
        title: 'Conexión con Google Workspace',
        scopes: [
          'Enviar correos como tu equipo',
          'Leer respuestas en los mismos hilos',
          'Ver disponibilidad en los calendarios',
          'Crear eventos en el calendario',
        ],
      },
      domain: {
        title: 'Salud del dominio · yourcompany.com',
        blacklists: 'Listas negras',
        pass: 'OK',
        clear: 'Limpio',
        ramp: 'Calentamiento del buzón',
        week: 'Semana 1 de 4',
      },
      persona: {
        title: 'Perfiles para los que escribe Nova',
        pain: 'Problema:',
        tone: 'Tono:',
        items: [
          {
            name: 'Director financiero',
            pain: 'El cierre de mes tarda demasiado',
            tone: 'Directo',
          },
          {
            name: 'Jefe de operaciones',
            pain: 'El trabajo manual frena al equipo',
            tone: 'Práctico',
          },
          {
            name: 'Fundador',
            pain: 'Sin tiempo para la prospección',
            tone: 'Breve',
          },
        ],
      },
      import: {
        title: 'leads.csv · verificación',
        mapped: 'Columnas mapeadas: correo, nombre, empresa, cargo',
        funnel: [
          'Filas subidas',
          'Correos válidos',
          'Fuera de la lista de exclusión',
          'Listos para contactar',
        ],
      },
    },
    items: [
      {
        label: 'Paso 1',
        title: 'Conecta Google Workspace',
        text: 'Autoriza 247Meetings con delegación de todo el dominio. Así Nova envía desde tus propios buzones, lee las respuestas en los mismos hilos y agenda en Google Calendar.',
        bullets: [
          'Enviar y leer correos como tu equipo',
          'Agendar en los calendarios de tus vendedores',
          'Cuatro permisos acotados',
        ],
        link: {
          label: 'Sobre la conexión con Google Workspace',
        },
      },
      {
        label: 'Paso 2',
        title: 'Revisa tu dominio',
        text: 'Nova revisa tus registros SPF, DKIM y DMARC y tu dominio de seguimiento, y cada buzón empieza con un plan de calentamiento.',
        bullets: [
          'Revisión de DNS y listas negras',
          'Curva de calentamiento por buzón',
          'Límites de rebotes y quejas definidos',
        ],
        link: {
          label: 'Sobre las protecciones de entregabilidad',
        },
      },
      {
        label: 'Paso 3',
        title: 'Describe lo que vendes',
        text: 'Completa el perfil de tu empresa, tus productos y los perfiles a los que vendes. Cada correo que escribe Nova parte de aquí.',
        bullets: [
          'Perfil de empresa y productos',
          'Perfiles con problemas y tono',
          'Perfiles sugeridos por IA para considerar',
        ],
        link: {
          label: 'Sobre ICP y perfiles',
        },
      },
      {
        label: 'Paso 4',
        title: 'Importa tus contactos',
        text: 'Sube un CSV, confirma el mapeo de columnas y deja que la verificación elimine las direcciones no válidas y bloqueadas.',
        bullets: [
          'Mapeo con nivel de confianza',
          'Embudo de verificación',
          'Lista de exclusión aplicada',
        ],
        link: {
          label: 'Sobre la importación de contactos',
        },
      },
    ],
  },
  launch: {
    eyebrow: 'Parte 2 · Lanzamiento',
    title: 'Crea una campaña y elige tu nivel de control',
    rows: [
      {
        eyebrow: 'Creador de campañas',
        title: 'Cuatro pasos para una campaña activa',
        text: 'Elige perfiles y listas de contactos, una secuencia, configura el seguimiento, revisa el resumen y lanza.',
        bullets: [
          'Secuencias incluidas o personalizadas',
          'Seguimiento en tu propio dominio',
          'Revisión antes del lanzamiento',
        ],
        link: {
          label: 'Sobre el creador de campañas',
        },
      },
      {
        eyebrow: 'Nivel de autonomía',
        title: 'Decide qué hace Nova por su cuenta',
        text: 'Empieza en el Nivel 1 y aprueba cada correo. Sube a medida que los borradores se ganen tu confianza, hasta el piloto automático completo.',
        bullets: [
          'Cuatro niveles',
          'Cámbialo cuando quieras',
          'Traspasos a una persona en todos los niveles',
        ],
        link: {
          label: 'Sobre los niveles de autonomía',
        },
      },
    ],
  },
  lifecycle: {
    eyebrow: 'Parte 3 · Cada día',
    title: 'Un contacto, del primer correo a la reunión',
    description: 'Un ejemplo de lo que hace Nova con un solo contacto. Dana es ficticia; los pasos son reales.',
    items: [
      {
        label: 'Día 0 · 09:42 en su hora',
        title: 'Primer correo enviado',
        text: 'Escrito para el perfil de Dana y enviado dentro de su horario laboral, respetando el límite diario del buzón.',
      },
      {
        label: 'Día 3',
        title: 'Seguimiento en el mismo hilo',
        text: 'Aún no hay respuesta, así que el siguiente paso sale como “Re:” con un enfoque nuevo.',
      },
      {
        label: 'Día 5 · 10:36',
        title: 'Dana responde: “Parece relevante. ¿Podemos hablar la próxima semana?”',
        text: 'Nova clasifica la respuesta como interesada y cancela los seguimientos pendientes.',
      },
      {
        label: 'Día 5 · 10:39',
        title: 'Tres horarios propuestos',
        text: 'Los huecos libres salen del Google Calendar del vendedor asignado y se envían en el mismo hilo.',
      },
      {
        label: 'Día 5 · 11:02',
        title: 'Reunión agendada',
        text: 'Dana elige el martes. La invitación sale con un enlace de Google Meet, protegida contra reservas dobles.',
      },
      {
        label: 'Día 9 y Día 10',
        title: 'Recordatorios enviados',
        text: 'Recordatorios 24 horas y 1 hora antes de la llamada. Si Dana no se presenta, Nova hace seguimiento para reagendar.',
      },
    ],
  },
  yourRole: {
    eyebrow: 'Parte 4 · Tu parte',
    title: 'Dónde intervienes tú',
    description: 'Nova hace el trabajo repetitivo. Esto sigue en tus manos.',
    items: [
      {
        title: 'Revisa los borradores al principio',
        text: 'En los Niveles 1 y 2, aprueba, edita o rechaza borradores. Tus comentarios dan forma a los siguientes.',
        link: 'Sobre las aprobaciones',
      },
      {
        title: 'Atiende los traspasos',
        text: 'Amenazas legales, peticiones de llamada y precios fuera de tu guion llegan a tu cola.',
        link: 'Sobre el traspaso a una persona',
      },
      {
        title: 'Lleva las reuniones',
        text: 'Nova las agenda. Tu equipo las gana. Sigue los resultados en el panel.',
        link: 'Sobre la analítica',
      },
    ],
  },
  faqs: [
    {
      question: '¿Qué necesito antes de empezar?',
      answer: 'Google Workspace para tu dominio de envío, acceso a la configuración de DNS, una descripción de lo que vendes y una lista de contactos.',
    },
    {
      question: '¿Cuándo envía correos Nova?',
      answer: 'Entre semana, de 9:00 a 17:00 en la zona horaria de cada contacto, con espacios naturales entre envíos.',
    },
    {
      question: '¿Y si quiero detenerlo todo?',
      answer: 'Pausa cualquier campaña cuando quieras. Además, el freno automático detiene todos los envíos por sí solo si la tasa de rebotes o de quejas supera tus límites.',
    },
    {
      question: '¿Su equipo puede ayudar con la configuración?',
      answer: 'Sí. Reserva una demo y te guiaremos para conectar Workspace, revisar tu dominio y crear tu primera campaña.',
    },
  ],
  cta: {
    title: '¿Listo para verlo con tus propios contactos?',
    description: 'Reserva una demo y haremos los primeros pasos contigo.',
  },
}
