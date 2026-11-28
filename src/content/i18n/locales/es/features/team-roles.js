// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Roles de equipo de ventas, permisos y 2FA | 247Meetings',
    description: 'Invita a tu equipo, asigna roles con una matriz de permisos y protege cada inicio de sesión con autenticación de dos factores y códigos de respaldo.',
  },
  hero: {
    description: 'Incorpora a todo tu equipo sin darle las llaves a todos. Los roles deciden quién puede lanzar campañas, aprobar borradores o cambiar la autonomía, y la autenticación de dos factores protege cada inicio de sesión.',
  },
  problem: {
    title: 'La prospección toca tu dominio. El acceso debe ser deliberado.',
    description: 'Cuando todos comparten un mismo inicio de sesión, cualquiera puede subir el nivel de autonomía o conectar un buzón nuevo.',
    before: {
      title: 'Acceso compartido',
      points: [
        'Un solo inicio de sesión que pasa de mano en mano del equipo',
        'Cualquiera puede cambiar la configuración de envío',
        'No se sabe quién aprobó cada correo',
        'Las contraseñas son la única protección',
      ],
    },
    after: {
      title: 'Con roles y 2FA',
      points: [
        'Cada persona invitada con su propio inicio de sesión',
        'Una matriz de permisos por rol',
        'Aprobaciones y cambios vinculados a una persona',
        'Autenticación de dos factores con códigos de respaldo',
      ],
    },
  },
  benefitsTitle: 'El acceso adecuado para cada persona',
  benefits: [
    {
      eyebrow: 'Roles',
      title: 'Una matriz de permisos que puedes leer',
      text: 'Los roles se traducen en permisos claros: lanzar campañas, aprobar borradores, cambiar el nivel de autonomía, conectar buzones e invitar a compañeros.',
      bullets: [
        'Permisos basados en roles',
        'Valores predeterminados sensatos',
        'Invitaciones por correo',
      ],
      link: {
        label: 'Más sobre aprobaciones',
      },
    },
    {
      eyebrow: 'Control',
      title: 'La configuración sensible se queda con los administradores',
      text: 'Cambiar el nivel de autonomía o liberar el freno automático puede limitarse a las personas que deben tomar esas decisiones.',
      bullets: [
        'Cambios de autonomía restringidos',
        'Liberación del freno restringida',
        'Conexiones de buzones restringidas',
      ],
      link: {
        label: 'Más sobre niveles de autonomía',
      },
    },
    {
      eyebrow: 'Seguridad',
      title: 'Autenticación de dos factores',
      text: 'Protege los inicios de sesión con una aplicación de autenticación (TOTP) y guarda códigos de respaldo para cuando se pierda el teléfono. Cada acción queda vinculada a la persona que la realizó.',
      bullets: [
        'Aplicación de autenticación (TOTP)',
        'Códigos de respaldo',
        'Acciones vinculadas a personas',
      ],
    },
  ],
  steps: {
    title: 'Configurar tu equipo',
    items: [
      {
        title: 'Invitar',
        text: 'Envía invitaciones por correo a tus compañeros.',
      },
      {
        title: 'Asignar roles',
        text: 'Elige lo que puede hacer cada persona.',
      },
      {
        title: 'Activar 2FA',
        text: 'Protege cada inicio de sesión con una aplicación de autenticación.',
      },
      {
        title: 'Trabajar en equipo',
        text: 'Las aprobaciones y los traspasos llegan a las personas adecuadas.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Pago por asiento?',
      answer: 'Los planes se basan en buzones de envío, no en asientos, así que puedes invitar a todo el equipo. Consulta la página de precios para ver los detalles actuales.',
    },
    {
      question: '¿Qué métodos de 2FA son compatibles?',
      answer: 'Aplicaciones de autenticación con TOTP y códigos de respaldo. No se ofrecen códigos por SMS.',
    },
    {
      question: '¿Pueden las agencias dar acceso limitado a sus clientes?',
      answer: 'Las agencias pueden tener espacios de trabajo separados por cliente con el selector de empresa, y elegir el rol de cada persona que inviten.',
    },
    {
      question: '¿Está cada acción vinculada a una persona?',
      answer: 'Sí. Las aprobaciones, los cambios de configuración y las acciones de traspaso se registran a nombre de quien las hizo.',
    },
  ],
  cta: {
    title: 'Incorpora a tu equipo y mantén el control',
    description: 'Revisa roles y permisos en una demo de 30 minutos.',
  },
}
