// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Outbound para RevOps: entregabilidad y datos | 247Meetings',
    description: 'Protección de dominio, importaciones de leads verificadas, listas de supresión y un registro de auditoría de cada acción de la IA. Conexiones con CRM hoy, sincronización de envío próximamente.',
  },
  hero: {
    eyebrow: 'Para RevOps',
    description: 'Tú eres responsable de la reputación del dominio, los datos y los sistemas. 247Meetings te ofrece medidas de protección en cada buzón, importaciones limpias, una sola lista de supresión y un registro de todo lo que hace la IA.',
    pains: [
      'Un pico de rebotes que nadie detectó',
      'Listas sucias de cinco fuentes',
      'Herramientas que nadie puede auditar',
    ],
  },
  beforeAfter: {
    title: 'Outbound que de verdad puedes gobernar',
    description: 'Cuando se multiplican las herramientas de ventas, RevOps hereda el riesgo. Aquí los controles ya vienen integrados.',
    before: {
      title: 'Operaciones de outbound hoy',
      points: [
        'Problemas de entregabilidad detectados después del daño',
        'Listas de leads importadas sin verificar',
        'Bajas registradas en tres sitios',
        'Ningún registro de lo que enviaron las herramientas ni por qué',
      ],
    },
    after: {
      title: 'Operaciones de outbound con 247Meetings',
      points: [
        'Freno automático y pausa de buzones según tus límites',
        'Importaciones verificadas antes de enviar ningún email',
        'Una sola lista de supresión, incluidos los dominios completos',
        'Cada acción del agente en un feed de actividad',
      ],
    },
  },
  workflows: {
    title: 'Cuatro flujos de trabajo que RevOps delega en Nova',
    description: 'Qué activa cada uno, qué hace Nova y qué se queda contigo.',
    items: [
      {
        title: 'Protege el dominio de envío',
        text: 'Los límites se aplican automáticamente, no mediante un informe semanal.',
        steps: [
          {
            who: 'trigger',
            text: 'La tasa de rebotes o de quejas supera tu límite',
          },
          {
            who: 'nova',
            text: 'Detiene el envío y abre un incidente',
          },
          {
            who: 'you',
            text: 'Corrige la causa y libera el freno',
          },
        ],
      },
      {
        title: 'Datos limpios desde la entrada',
        text: 'Cada lista pasa las mismas comprobaciones, sea cual sea su origen.',
        steps: [
          {
            who: 'trigger',
            text: 'Un comercial sube un CSV',
          },
          {
            who: 'nova',
            text: 'Asigna columnas, verifica y elimina los contactos suprimidos',
          },
          {
            who: 'you',
            text: 'Revisa las cifras del embudo',
          },
        ],
      },
      {
        title: 'Una sola fuente de verdad para las bajas',
        text: 'Las bajas por respuesta, clic en desuscribirse y rebote terminan todas en una lista.',
        steps: [
          {
            who: 'trigger',
            text: 'Alguien dice basta, de cualquier forma',
          },
          {
            who: 'nova',
            text: 'Suprime la dirección en todas las campañas',
          },
          {
            who: 'you',
            text: 'Añade bloqueos de dominio para clientes o competidores',
          },
        ],
      },
      {
        title: 'Prepárate para la sincronización con el CRM',
        text: 'Conecta tu CRM hoy para que esté listo cuando se lance la sincronización de envío.',
        steps: [
          {
            who: 'trigger',
            text: 'Conectas HubSpot, Salesforce o Pipedrive',
          },
          {
            who: 'nova',
            text: 'Mantiene la conexión lista para la sincronización',
          },
          {
            who: 'you',
            text: 'Usa el feed de actividad hasta que la sincronización esté activa',
          },
        ],
      },
    ],
  },
  recommended: [
    'deliverability-guardrails',
    'compliance-suppression',
    'lead-import',
  ],
  quote: {
    text: 'El freno automático y el feed de actividad son la razón por la que TI dio su visto bueno. Veo cada acción, y el envío se detiene antes de que una mala lista se convierta en un problema de reputación.',
    name: 'Priya Raman',
    role: 'Responsable de RevOps, Brightway Logistics',
  },
  faqs: [
    {
      question: '¿Qué registros DNS comprobáis?',
      answer: 'SPF, DKIM y DMARC de cada dominio de envío, el CNAME de tu dominio de seguimiento personalizado y comprobaciones de listas negras.',
    },
    {
      question: '¿Quién puede cambiar los límites y liberar el freno?',
      answer: 'Solo los roles que permitas, normalmente los administradores. Los cambios quedan vinculados a la persona que los hizo.',
    },
    {
      question: '¿La lista de supresión se comparte entre equipos?',
      answer: 'Sí. Hay una lista por organización, que se aplica a todas las campañas e importaciones.',
    },
    {
      question: '¿Cuándo estará disponible la sincronización de envío al CRM?',
      answer: 'Está en desarrollo. Puedes conectar HubSpot, Salesforce o Pipedrive hoy, y te avisaremos cuando la sincronización esté activa.',
    },
  ],
  cta: {
    title: 'Un outbound que tu equipo de operaciones pueda aprobar',
    description: 'Revisa las medidas de protección, las importaciones y el registro de auditoría en una demo.',
  },
}
