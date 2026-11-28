// DRAFT translation by Claude — needs native-speaker review before launch.
export const securityPage = {
  meta: {
    title: 'Seguridad para enviar desde tu dominio | 247Meetings',
    description:
      'Cómo 247Meetings protege tus datos y tu dominio: alcances mínimos de Google Workspace, roles, autenticación de dos factores, registro de auditoría y frenos de seguridad.',
  },
  hero: {
    eyebrow: 'Seguridad',
    title: 'Seguridad pensada para enviar desde tu dominio',
    description:
      'Una IA que envía desde tu dominio tiene que ganarse la confianza. 247Meetings pide solo cuatro permisos de Google, registra cada acción en un historial de auditoría, protege los inicios de sesión con autenticación de dos factores y deja de enviar automáticamente cuando algo no parece bien.',
  },
  controls: {
    eyebrow: 'De un vistazo',
    title: 'Los controles que hay hoy',
    items: [
      { title: 'Cuatro permisos de Google muy acotados', text: 'Enviar correo, leer respuestas, gestionar eventos del calendario y leer el directorio de usuarios. Nada más.' },
      { title: 'Roles y permisos', text: 'Una matriz de permisos decide quién lanza campañas, aprueba borradores o cambia los ajustes de seguridad.' },
      { title: 'Autenticación de dos factores', text: 'Códigos de aplicación de autenticación (TOTP) con códigos de respaldo para cada inicio de sesión.' },
      { title: 'Tokens limitados a la organización', text: 'El acceso a la API usa tokens limitados a tu organización, así que los datos nunca cruzan entre espacios de trabajo.' },
      { title: 'Registro de auditoría', text: 'Cada correo, clasificación, traspaso y reserva queda registrado en el registro de actividad del agente.' },
      { title: 'Bajas respetadas', text: 'Las bajas, cancelaciones de suscripción y rebotes se excluyen en todas las campañas.' },
    ],
  },
  scopes: {
    eyebrow: 'Acceso a Google',
    title: 'Exactamente a qué accedemos y por qué',
    description: 'Lo concede el administrador de tu Workspace mediante delegación en todo el dominio, y puede revocarse en cualquier momento.',
    items: [
      { name: 'Enviar correo', why: 'Para enviar primeros correos, seguimientos y respuestas desde los buzones que elijas.' },
      { name: 'Leer y organizar correo', why: 'Para leer las respuestas en los hilos que inicia Nova y mantener actualizado su estado. No permite eliminar de forma permanente.' },
      { name: 'Ver y editar calendarios', why: 'Para encontrar tiempo libre de tus vendedores y crear eventos de reunión con enlaces de Google Meet.' },
      { name: 'Ver usuarios de tu dominio (solo lectura)', why: 'Para listar a tu equipo y elegir qué buzones envían y en cuyos calendarios se agendan las reuniones. No puede modificar usuarios.' },
    ],
  },
  domain: {
    eyebrow: 'Seguridad del dominio',
    title: 'Protege tu reputación de envío',
    text: 'La seguridad también afecta a tu dominio. Los buzones aumentan el volumen de forma gradual, se revisan los registros DNS y un freno automático detiene todos los envíos si las tasas de rebote o de quejas superan tus límites.',
    bullets: ['Calendarios de aumento gradual por buzón', 'Comprobaciones de SPF, DKIM, DMARC y listas negras', 'Freno automático de toda la organización e incidencias'],
    link: { label: 'Sobre las salvaguardas de entregabilidad', href: '/features/deliverability-guardrails' },
  },
  ai: {
    eyebrow: 'IA responsable',
    title: 'Salvaguardas sobre la propia IA',
    points: [
      'Los niveles de autonomía deciden cuánto hace Nova sin que una persona lo apruebe.',
      'Las amenazas legales, las peticiones de llamada y los precios fuera de tu guion se pasan a una persona.',
      'Controles solo para administradores para subir la autonomía o liberar el freno automático.',
      'Cada acción de Nova queda registrada con su motivo.',
    ],
  },
  faqs: [
    { question: '¿247Meetings puede leer todo mi buzón?', answer: 'El acceso se concede mediante el permiso gmail.modify. Nova trabaja con los hilos que inician sus campañas y con las respuestas a ellos. El permiso no permite eliminar de forma permanente.' },
    { question: '¿Cómo quito el acceso?', answer: 'Un administrador de Google Workspace puede quitar a 247Meetings de la delegación en todo el dominio desde Google Admin, lo que detiene todo acceso de inmediato.' },
    { question: '¿Tienen certificaciones de seguridad como SOC 2?', answer: 'Contáctanos para recibir nuestra documentación de seguridad actual y las respuestas a tu cuestionario.' },
    { question: '¿Dónde encuentro los subencargados y la ubicación de los datos?', answer: 'En nuestro centro de confianza, junto con los enlaces a nuestra política de privacidad y al acuerdo de tratamiento de datos.' },
    { question: '¿Cómo informo de una vulnerabilidad?', answer: 'Escríbenos desde la página de contacto y elige “Seguridad y cumplimiento”. Responderemos y te mantendremos informado.' },
  ],
  related: [
    { label: 'Centro de confianza', title: 'Subencargados, ubicación de datos y documentos legales', href: '/trust' },
    { label: 'Google Workspace', title: 'Los cuatro permisos, explicados en detalle', href: '/integrations/google-workspace' },
    { label: 'Equipo y roles', title: 'Roles, permisos y autenticación de dos factores', href: '/features/team-roles' },
  ],
  cta: { title: 'Cuéntanos tus preguntas de seguridad', description: 'Revisaremos con tu equipo de TI el acceso, los roles y la seguridad en una demo.' },
  labels: {
    home: 'Inicio',
    security: 'Seguridad',
    talkToUs: 'Habla con nosotros',
    trustCenter: 'Centro de confianza',
    faqTitle: 'Preguntas de seguridad',
    learnMore: 'Más información',
    relatedTitle: 'Páginas relacionadas',
  },
}
