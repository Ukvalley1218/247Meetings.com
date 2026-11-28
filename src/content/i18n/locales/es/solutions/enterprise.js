// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Outbound con IA para empresas, con roles y 2FA | 247Meetings',
    description: 'Roles y permisos, autenticación de dos factores, permisos de Google Workspace acotados, controles de seguridad solo para administradores y un registro de auditoría de cada acción de la IA.',
  },
  hero: {
    eyebrow: 'Para empresas',
    description: 'Los equipos grandes necesitan algo más que buenos emails. 247Meetings te ofrece una matriz de permisos, autenticación de dos factores, acceso a Google con alcance limitado, controles de seguridad solo para administradores y un registro de cada acción que realiza la IA.',
    pains: [
      'Revisiones de seguridad para cada herramienta nueva',
      'Demasiadas personas con derechos de administrador',
      'Sin registro de auditoría de las acciones de la IA',
    ],
  },
  beforeAfter: {
    title: 'Prospección con IA que supera la revisión',
    description: 'Seguridad, legal y TI harán preguntas difíciles. Estas son las respuestas integradas en el producto.',
    before: {
      title: 'Herramientas de ventas con IA habituales',
      points: [
        'Acceso amplio a buzones y datos',
        'Todos pueden cambiarlo todo',
        'Las contraseñas como única protección',
        'Ningún registro de lo que la IA envió ni por qué',
      ],
    },
    after: {
      title: '247Meetings para empresas',
      points: [
        'Cuatro permisos acotados de Google Workspace',
        'Roles y una matriz de permisos',
        'Autenticación de dos factores con códigos de respaldo',
        'Cada acción del agente registrada',
      ],
    },
  },
  workflows: {
    title: 'Cuatro flujos de trabajo en los que confían los equipos empresariales',
    description: 'Qué activa cada uno, qué hace Nova y qué se queda en manos de tus administradores.',
    items: [
      {
        title: 'Aprobar el acceso de forma centralizada',
        text: 'TI concede el acceso a Google Workspace una vez, en Google Admin, con los cuatro permisos listados.',
        steps: [
          {
            who: 'trigger',
            text: 'El administrador de Workspace concede la delegación',
          },
          {
            who: 'nova',
            text: 'Usa solo los cuatro permisos concedidos',
          },
          {
            who: 'you',
            text: 'Revisa o revoca el acceso en Google Admin',
          },
        ],
      },
      {
        title: 'Asigna a cada persona el rol adecuado',
        text: 'Los permisos deciden quién lanza, aprueba y cambia la configuración.',
        steps: [
          {
            who: 'trigger',
            text: 'Se invita a un nuevo compañero',
          },
          {
            who: 'nova',
            text: 'Aplica los permisos de su rol',
          },
          {
            who: 'you',
            text: 'Ajusta los roles cuando cambien las responsabilidades',
          },
        ],
      },
      {
        title: 'Mantén los controles de seguridad en manos de los administradores',
        text: 'Los niveles de autonomía y el freno automático están restringidos a las personas adecuadas.',
        steps: [
          {
            who: 'trigger',
            text: 'Alguien quiere más automatización',
          },
          {
            who: 'nova',
            text: 'Solo permite el cambio a los roles autorizados',
          },
          {
            who: 'you',
            text: 'Decide, con cada cambio registrado',
          },
        ],
      },
      {
        title: 'Audita lo que hizo la IA',
        text: 'Cada email, clasificación, traspaso y reserva aparece en el feed de actividad.',
        steps: [
          {
            who: 'trigger',
            text: 'Una pregunta de cumplimiento o seguridad',
          },
          {
            who: 'nova',
            text: 'Registra la acción, la hora y el motivo',
          },
          {
            who: 'you',
            text: 'Responde con el registro, no con una suposición',
          },
        ],
      },
    ],
  },
  recommended: [
    'team-roles',
    'autonomy-levels',
    'incidents-auto-brake',
  ],
  quote: {
    text: 'Nuestra revisión de seguridad fue breve porque las respuestas ya estaban: cuatro permisos, roles, 2FA y un registro de cada acción.',
    name: 'Sofia Laurent',
    role: 'Vicepresidenta de operaciones comerciales, Northfield Analytics',
  },
  faqs: [
    {
      question: '¿Ofrecéis SLA?',
      answer: 'Los niveles de servicio para clientes empresariales se acuerdan con nuestro equipo. Contacta con ventas para hablar de tus requisitos.',
    },
    {
      question: '¿Admitís inicio de sesión único (SSO)?',
      answer: 'El SSO no forma parte del producto actualmente. Los inicios de sesión están protegidos con autenticación de dos factores y códigos de respaldo. Cuéntanos si el SSO es un requisito para ti.',
    },
    {
      question: '¿Podéis ayudarnos con nuestra revisión de seguridad?',
      answer: 'Sí. Empieza por nuestras páginas de seguridad y confianza, y luego contacta con nosotros para cuestionarios y documentación.',
    },
    {
      question: '¿Dónde se almacenan nuestros datos?',
      answer: 'La ubicación de los datos y los subencargados se indican en nuestro centro de confianza.',
    },
  ],
  cta: {
    title: 'Lleva 247Meetings a tu revisión de seguridad',
    description: 'Habla con nuestro equipo sobre roles, accesos y niveles de servicio.',
  },
}
