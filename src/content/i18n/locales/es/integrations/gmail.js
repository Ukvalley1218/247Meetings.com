// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Integración con Gmail para cold email con IA | 247Meetings',
    description:
      'Nova envía desde tus propios buzones de Gmail en Google Workspace, lee las respuestas dentro de los mismos hilos y guarda cada conversación en tu carpeta de Enviados.',
  },
  hero: {
    description:
      'Nova envía desde los buzones reales de Gmail de tu equipo en Google Workspace, no desde un servidor compartido. Los correos quedan en tu carpeta de Enviados, las respuestas llegan a los mismos hilos y los prospectos ven una conversación normal con tu equipo.',
    flows: ['Correos enviados', 'Respuestas recibidas', 'Rebotes recibidos'],
  },
  rowsTitle: 'Qué hace Nova con Gmail',
  rows: [
    {
      eyebrow: 'Enviar',
      title: 'Enviado desde tu buzón, con tu nombre',
      text: 'Cada primer correo, seguimiento y respuesta sale por Gmail como el propietario del buzón. Cada buzón tiene su propio límite de aumento gradual y envía solo en el horario laboral del prospecto.',
      bullets: ['Buzones reales en tu dominio', 'Límites diarios por buzón', 'Hilos “Re:” exactos'],
      link: { label: 'Sobre las secuencias de seguimiento', href: '/features/follow-up-sequences' },
    },
    {
      eyebrow: 'Leer',
      title: 'Respuestas recogidas desde el hilo',
      text: 'Cuando un prospecto contesta, la respuesta llega al mismo hilo de Gmail. Nova la lee, la clasifica y actúa en consecuencia, desde reservar una reunión hasta suprimir una baja.',
      bullets: ['Nueve tipos de respuesta', 'Rebotes detectados', 'Los seguimientos se detienen al responder'],
      link: { label: 'Sobre la gestión de respuestas', href: '/features/reply-handling' },
    },
  ],
  syncs: {
    title: 'Qué se mueve entre Gmail y 247Meetings',
    columns: ['Datos', 'Dirección', 'Para qué se usa'],
    rows: [
      ['Correos salientes', { text: '247Meetings → Gmail', tone: 'accent' }, 'Primeros correos, seguimientos y respuestas, enviados desde tu buzón y guardados en Enviados'],
      ['Respuestas', { text: 'Gmail → 247Meetings', tone: 'ok' }, 'Clasificadas por Nova y atendidas: reservadas, pospuestas o traspasadas'],
      ['Hilo y asunto', { text: 'En ambos sentidos', tone: 'neutral' }, 'Mantiene cada seguimiento y cada respuesta en un único hilo “Re:”'],
      ['Rebotes', { text: 'Gmail → 247Meetings', tone: 'ok' }, 'Las direcciones que rebotan se suprimen y cuentan para el freno automático'],
    ],
  },
  setup: {
    title: 'Conecta Gmail en tres pasos',
    steps: [
      { title: 'Autoriza en Google Admin', text: 'Un administrador de Workspace concede a 247Meetings la delegación en todo el dominio con los permisos indicados.' },
      { title: 'Elige buzones', text: 'Selecciona qué buzones del equipo puede usar Nova para enviar.' },
      { title: 'Empieza el aumento gradual', text: 'Cada buzón empieza con un calendario de aumento gradual tras una comprobación DNS.' },
    ],
  },
  permissions: {
    title: 'Los permisos de Gmail que pedimos, y por qué',
    description: 'El acceso a Gmail se concede mediante la delegación en todo el dominio de Google Workspace. Estos son los permisos de Gmail implicados.',
    items: [
      {
        name: 'Enviar correo en tu nombre',
        why: 'Para enviar primeros correos, seguimientos y respuestas desde los buzones que elijas.',
      },
      {
        name: 'Leer y organizar correo',
        why: 'Para leer las respuestas en los hilos que inicia Nova y mantener su estado actualizado. No permite eliminar correos de forma permanente.',
      },
    ],
    note: 'Los permisos de calendario y de directorio se explican en la página de Google Workspace.',
    noteLink: { label: 'Integración con Google Workspace', href: '/integrations/google-workspace' },
  },
  faqs: [
    {
      question: '¿Funciona con una dirección personal @gmail.com?',
      answer: 'Todavía no. Hoy 247Meetings necesita Google Workspace. El soporte para cuentas de Gmail fuera de Workspace está en desarrollo.',
    },
    {
      question: '¿Los correos aparecerán en mi carpeta de Enviados?',
      answer: 'Sí. Los correos se envían desde tu propio buzón, así que aparecen en Enviados como cualquier correo que escribas.',
    },
    {
      question: '¿Puedo conectar varios buzones?',
      answer: 'Sí. Cada buzón se conecta por separado, con su propio calendario de aumento gradual y su propio límite diario.',
    },
    {
      question: '¿Con qué correos trabaja Nova?',
      answer: 'Nova trabaja con los hilos que inician sus campañas y con las respuestas a ellos.',
    },
  ],
  cta: { title: 'Tus buzones, en piloto automático', description: 'Conecta con nosotros un buzón de prueba en una demo de 30 minutos.' },
}
