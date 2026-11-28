// DRAFT translation by Claude — needs native-speaker review before launch.
export const integrationsHubPage = {
  meta: {
    title: 'Integraciones: Gmail, Google Calendar, CRM | 247Meetings',
    description:
      'Conecta 247Meetings con Google Workspace, Gmail, Google Calendar, HubSpot, Salesforce, Pipedrive y proveedores de datos de leads. Filtra y busca cada integración.',
  },
  hero: {
    title: 'Integraciones',
    description:
      'Google Workspace gestiona el envío y las reservas. Los CRM y los proveedores de datos de leads se integran alrededor. Filtra por categoría o busca tu herramienta.',
  },
  legend: [
    { text: 'Funciona hoy.' },
    { text: 'Conecta tu cuenta hoy; la sincronización de datos está en desarrollo.' },
    { text: 'Aparece en el catálogo; importa hoy exportaciones CSV.' },
  ],
  builders: [
    {
      title: 'API REST',
      text: 'La misma API en la que funciona el producto, con tokens limitados a la organización.',
      link: 'Lee la documentación de la API',
    },
    {
      title: 'Servidor MCP',
      text: 'Conecta asistentes de IA a tu outbound. En acceso anticipado.',
      link: 'Únete a la lista de espera',
      badge: 'Acceso anticipado',
    },
  ],
  faqs: [
    {
      question: '¿Necesito Google Workspace?',
      answer: 'Sí, por ahora. El envío, la lectura de respuestas y las reservas funcionan a través de Google Workspace. El soporte para cuentas de Gmail fuera de Workspace está en desarrollo.',
    },
    {
      question: '¿Qué significa “Conectar · sincronización próximamente”?',
      answer: 'Puedes vincular tu cuenta del CRM ahora, pero los datos aún no fluyen hacia él. La sincronización de envío está en desarrollo.',
    },
    {
      question: '¿Puedo usar una herramienta que no aparece en la lista?',
      answer: 'Para leads, sí: cualquier exportación CSV funciona con el asistente de importación. Para otras herramientas, cuéntanos cuál usas y lo estudiaremos.',
    },
    {
      question: '¿Hay una API?',
      answer: 'Sí. Una API REST con tokens limitados a la organización. Un servidor MCP para asistentes de IA está en acceso anticipado.',
    },
  ],
  cta: {
    title: '¿No sabes qué encaja con tu stack?',
    description: 'Muéstranos tus herramientas en una demo y definiremos la configuración.',
  },
  labels: {
    home: 'Inicio',
    integrations: 'Integraciones',
    connectionEyebrow: 'Mapa de conexiones',
    connectionTitle: 'Todo a lo que se conecta Nova',
    connectionDescription: 'Las líneas sólidas están activas hoy. Las discontinuas se conectan ahora, con la sincronización en camino. Las punteadas llegarán pronto.',
    developersEyebrow: 'Para desarrolladores',
    buildTitle: 'Crea tu propia conexión',
    filterLabel: 'Filtrar por categoría',
    searchLabel: 'Buscar integraciones',
    searchPlaceholder: 'Buscar integraciones',
    clearSearch: 'Borrar búsqueda',
    integrationOne: 'integración',
    integrationMany: 'integraciones',
    noMatch: 'Ninguna integración coincide con “{query}”.',
    csvLead: 'Cualquier fuente de leads que exporte CSV funciona con el',
    importWizard: 'asistente de importación',
    csvOther: 'Para cualquier otra cosa,',
    tellUs: 'cuéntanos qué usas',
    dataProviderText: 'Importa exportaciones de {name} hoy. La obtención directa llegará pronto.',
    faqTitle: 'Preguntas sobre integraciones',
  },
}
