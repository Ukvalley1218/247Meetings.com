// DRAFT translation by Claude — needs native-speaker review before launch.
export const trustPage = {
  meta: {
    title: 'Centro de confianza: subencargados y datos | 247Meetings',
    description:
      'El centro de confianza de 247Meetings: postura de seguridad, subencargados, ubicación de los datos, documentos legales y cómo notificar un problema de seguridad.',
  },
  hero: {
    eyebrow: 'Centro de confianza',
    title: 'Centro de confianza',
    description:
      'Todo lo que tus equipos de seguridad, legal y compras necesitan en un solo lugar: cómo protegemos los datos, quién los procesa, dónde se guardan y los documentos que los regulan.',
  },
  pillars: [
    { title: 'Seguridad', text: 'Permisos, roles, 2FA, registro de auditoría y seguridad del dominio.', link: 'Lee el resumen de seguridad' },
    { title: 'Documentos legales', text: 'Política de privacidad, términos, DPA, cookies y uso aceptable.', link: 'Ver los documentos' },
    { title: 'IA responsable', text: 'Niveles de autonomía, traspaso a una persona y un registro completo de acciones.', link: 'Sobre los niveles de autonomía' },
  ],
  subprocessors: {
    title: 'Subencargados',
    description: 'Terceros que procesan datos de clientes en nuestro nombre.',
    columns: ['Subencargado', 'Finalidad', 'Datos implicados', 'Ubicación'],
    rows: [
      ['Google LLC', 'API de Gmail y Google Calendar a través de tu Workspace', 'Correos, respuestas, eventos del calendario, usuarios del directorio', 'Según la configuración de tu Google Workspace'],
      [{ text: 'Proveedor de modelos de IA (por confirmar)', tone: 'warn' }, 'Redacción de correos y clasificación de respuestas', 'Contenido de correos, datos del perfil y del lead', { text: 'Por confirmar', tone: 'warn' }],
      [{ text: 'Proveedor de alojamiento (por confirmar)', tone: 'warn' }, 'Alojamiento de la aplicación y base de datos', 'Todos los datos de clientes', { text: 'Por confirmar', tone: 'warn' }],
      [{ text: 'Proveedor de correo (por confirmar)', tone: 'warn' }, 'Correos de producto y newsletter', 'Nombre y dirección de correo', { text: 'Por confirmar', tone: 'warn' }],
      [{ text: 'Analítica (tras consentimiento)', tone: 'warn' }, 'Analítica del sitio web, solo tras el consentimiento de cookies', 'Datos de uso', { text: 'Por confirmar', tone: 'warn' }],
    ],
    note: 'Esta lista es provisional hasta que se finalice con nuestros asesores legales. Avisaremos a los clientes de los cambios según lo descrito en el DPA.',
  },
  data: [
    { term: 'Ubicación de los datos', value: 'Por confirmar con ingeniería' },
    { term: 'Retención de datos', value: 'Por confirmar; descrita en la política de privacidad y en el DPA' },
    { term: 'Acceso a los datos de clientes', value: 'Limitado a tu organización; el acceso a Google lo concede y lo revoca tu administrador' },
    { term: 'Solicitudes de eliminación', value: 'Contáctanos; se gestionan según lo descrito en el DPA' },
  ],
  documents: [
    { label: 'Política de privacidad' },
    { label: 'Términos del servicio' },
    { label: 'Acuerdo de tratamiento de datos (DPA)' },
    { label: 'Política de cookies' },
    { label: 'Política de uso aceptable' },
  ],
  faqs: [
    { question: '¿Podéis firmar nuestro DPA o cuestionario?', answer: 'Contáctanos con tus documentos y los revisaremos con nuestro equipo legal.' },
    { question: '¿Usáis los datos de clientes para entrenar modelos de IA?', answer: 'Está por confirmar según los términos de nuestro proveedor de IA antes del lanzamiento. Pídenos la postura actual.' },
    { question: '¿Cómo nos enteraremos de los cambios en los subencargados?', answer: 'Tal como se describe en el acuerdo de tratamiento de datos.' },
  ],
  cta: { title: '¿Necesitas algo para tu revisión?', description: 'Habla con nuestro equipo sobre documentación, cuestionarios y tus requisitos.' },
  labels: {
    home: 'Inicio',
    trustCenter: 'Centro de confianza',
    subprocessors: 'Subencargados',
    yourData: 'Tus datos',
    dataTitle: 'Dónde se guardan y quién puede verlos',
    documents: 'Documentos',
    legalTitle: 'Documentos legales',
    faqTitle: 'Preguntas sobre confianza',
    toConfirm: 'Por confirmar',
  },
}
