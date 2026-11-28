// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Outbound para agencias: un inicio de sesión, todos los clientes | 247Meetings',
    description: 'Gestiona la prospección de cada cliente desde un solo inicio de sesión. Espacios de trabajo separados por cliente, cada uno con sus propios buzones, personas, campañas y resultados.',
  },
  hero: {
    eyebrow: 'Para agencias',
    description: 'Gestiona la prospección de cada cliente desde un solo inicio de sesión. Cambia entre espacios de trabajo de clientes con un clic, cada uno con sus propios buzones, personas, campañas y resultados, mientras Nova hace el trabajo diario en todos ellos.',
    pains: [
      'Una configuración de herramientas distinta para cada cliente',
      'Los seguimientos se retrasan a medida que crecen los clientes',
      'Informes unidos a mano',
    ],
  },
  beforeAfter: {
    title: 'Más clientes, el mismo equipo',
    description: 'El margen de una agencia depende de cuánto puede gestionar una persona. Nova asume el trabajo repetitivo de cada cuenta.',
    before: {
      title: 'La prospección de agencias hoy',
      points: [
        'Inicios de sesión y herramientas separadas para cada cliente',
        'Los gestores de cuenta persiguen respuestas entre bandejas de entrada',
        'Los dominios de los clientes en riesgo por una mala lista',
        'Informes mensuales hechos a mano',
      ],
    },
    after: {
      title: 'Prospección de agencias con 247Meetings',
      points: [
        'Un inicio de sesión, un espacio de trabajo por cliente',
        'Respuestas gestionadas y reuniones agendadas en cada cuenta',
        'Medidas de protección en el dominio de cada cliente',
        'Paneles por cliente, listos cuando los necesites',
      ],
    },
  },
  workflows: {
    title: 'Cuatro flujos de trabajo que las agencias delegan en Nova',
    description: 'Qué activa cada uno, qué hace Nova y qué se queda en tu equipo.',
    items: [
      {
        title: 'Incorporar a un nuevo cliente',
        text: 'Cada cliente tiene su propio espacio de trabajo, buzones y configuración.',
        steps: [
          {
            who: 'trigger',
            text: 'Firmas un nuevo cliente',
          },
          {
            who: 'nova',
            text: 'Revisa su dominio y aumenta gradualmente sus buzones',
          },
          {
            who: 'you',
            text: 'Añade su perfil, productos y personas',
          },
        ],
      },
      {
        title: 'Escribe con la voz de cada cliente',
        text: 'Las personas y los productos se configuran por espacio de trabajo, así que los emails nunca se mezclan.',
        steps: [
          {
            who: 'trigger',
            text: 'Se lanza una campaña para un cliente',
          },
          {
            who: 'nova',
            text: 'Redacta borradores a partir del perfil y las personas de ese cliente',
          },
          {
            who: 'you',
            text: 'Aprueba los primeros emails mientras el cliente genera confianza',
          },
        ],
      },
      {
        title: 'Agenda en los calendarios del cliente',
        text: 'Las reuniones caen con los propios comerciales del cliente, no con los tuyos.',
        steps: [
          {
            who: 'trigger',
            text: 'Un lead dice que sí',
          },
          {
            who: 'nova',
            text: 'Agenda en el calendario enrutado del cliente con un enlace de Meet',
          },
          {
            who: 'you',
            text: 'Nada, salvo que el cliente quiera un traspaso',
          },
        ],
      },
      {
        title: 'Informes sin hojas de cálculo',
        text: 'Cada espacio de trabajo tiene su propio panel y feed de actividad.',
        steps: [
          {
            who: 'trigger',
            text: 'Revisión mensual con el cliente',
          },
          {
            who: 'nova',
            text: 'Tiene registrados los envíos, respuestas y reuniones por campaña',
          },
          {
            who: 'you',
            text: 'Repasa el panel con el cliente',
          },
        ],
      },
    ],
  },
  recommended: [
    'campaign-builder',
    'deliverability-guardrails',
    'team-roles',
  ],
  quote: {
    text: 'Antes necesitábamos un coordinador por cada tres clientes solo para mantener los seguimientos en marcha. Ahora un gestor de cuenta lleva ocho, y cada cliente ve su propio panel.',
    name: 'Tom Becker',
    role: 'Dirección general, Kestrel Growth',
  },
  faqs: [
    {
      question: '¿Son independientes los espacios de trabajo de los clientes?',
      answer: 'Sí. Cada cliente tiene su propio espacio de trabajo, con sus propios buzones, personas, campañas y resultados. Cambias entre ellos desde un solo inicio de sesión.',
    },
    {
      question: '¿Pueden los clientes iniciar sesión para ver sus resultados?',
      answer: 'Puedes invitar a personas al espacio de trabajo de un cliente y elegir su rol, para que vean lo que tú quieres que vean.',
    },
    {
      question: '¿Afecta el problema de un cliente a los demás?',
      answer: 'Cada cliente envía desde su propio dominio y buzones, con medidas de protección en cada uno, así que un problema en un espacio de trabajo se queda allí.',
    },
    {
      question: '¿Tienen un programa de socios?',
      answer: 'Sí, estamos creando uno para agencias. Consulta la página de socios para más detalles.',
    },
  ],
  cta: {
    title: 'Gestiona más clientes con el mismo equipo',
    description: 'Mira el selector de espacios de trabajo y los paneles de clientes en una demo.',
  },
}
