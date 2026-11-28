// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold email para empresas inmobiliarias | 247Meetings',
    description:
      'Outbound B2B para empresas que venden a agencias inmobiliarias, administradores de fincas y promotoras: correos personales, seguimiento constante y reuniones agendadas automáticamente.',
  },
  hero: {
    eyebrow: 'Para inmobiliaria',
    title: 'Outbound para agencias, administradores de fincas y promotoras',
    description:
      'Las empresas inmobiliarias se basan en las relaciones y siempre van con prisa. Nova escribe correos B2B personales a quienes las dirigen, hace seguimiento entre operaciones y agenda llamadas cuando están listos.',
    pains: ['Quienes deciden pasan el día visitando inmuebles', 'Las relaciones tardan meses en construirse', 'Cambios estacionales en la atención'],
  },
  personas: {
    title: 'Dos compradores a los que podría dirigirse un proveedor inmobiliario',
    description: 'Personas de ejemplo para una empresa que vende software de administración de fincas.',
    items: [
      {
        title: 'Director de administración de fincas',
        company: 'Cartera residencial, entre 500 y 5.000 viviendas',
        pain: 'Las solicitudes de mantenimiento y los mensajes de inquilinos repartidos entre bandejas de entrada.',
        tone: 'Cercano y práctico. Valoran más el tiempo ahorrado que las funciones.',
        angle: 'Menos llamadas de inquilinos y resolución más rápida de averías.',
      },
      {
        title: 'Propietario de agencia inmobiliaria',
        company: 'Agencia independiente, entre 10 y 50 agentes',
        pain: 'Los agentes pierden leads entre sistemas.',
        tone: 'Primero la relación, breve y personal.',
        angle: 'Más de los leads que ya tienen convertidos en operaciones.',
      },
    ],
  },
  thread: {
    title: 'Un hilo de ejemplo para inmobiliaria',
    description: 'Escrito por Nova para la persona Director de administración de fincas. Los nombres son ficticios.',
    subject: 'Solicitudes de mantenimiento en 1.200 viviendas',
    email: {
      from: 'Leo en Keyline',
      to: 'Maria S., directora de administración de fincas',
      body: [
        'Hola Maria,',
        'Gestionar 1.200 viviendas suele significar que las solicitudes de mantenimiento llegan por teléfono, correo y mensaje a la vez. Keyline las reúne en una sola cola y mantiene a los inquilinos informados automáticamente.',
        '¿Te interesa echarle un vistazo de 20 minutos?',
        'Leo',
      ],
    },
    reply: { from: 'Maria S.', body: 'Podría ser interesante. Estoy fuera visitando inmuebles casi todos los días, ¿sería posible a última hora de la tarde?' },
    nova: {
      from: 'Leo en Keyline',
      body: ['Por supuesto, Maria. Estos son algunos horarios de última hora de la tarde (tu zona horaria):'],
      slots: ['Lun 16:30', 'Mié 17:00', 'Jue 16:00'],
      close: 'Elige el que mejor te encaje y te envío una invitación de Google Meet.',
    },
    outcome: 'Clasificado como Interesado · reunión reservada el jue 16:00 con Leo · enlace de Google Meet enviado',
    notes: [
      { title: 'Usa su escala', text: 'Hace referencia al tamaño de la cartera, algo que importa a esta persona.' },
      { title: 'Se adapta a su día', text: 'Nova ofreció los horarios de última hora de la tarde que pidió Maria.' },
      { title: 'Un beneficio claro', text: 'Menos solicitudes dispersas, explicado en una frase.' },
      { title: 'Tono de relación', text: 'Breve y cercano, como un igual, no como una presentación comercial.' },
    ],
  },
  plays: {
    title: 'Tres jugadas que funcionan en inmobiliaria',
    items: [
      { title: 'Campañas estacionales', text: 'Programa las campañas para los meses más tranquilos y pospón las respuestas de temporada alta.' },
      { title: 'Personas según el tamaño de la cartera', text: 'Escribe de forma distinta a pequeñas agencias y a grandes gestoras.' },
      { title: 'Comerciales locales', text: 'Enruta las reuniones por región para que cada cliente hable con quien conoce su mercado.' },
    ],
  },
  compliance: {
    title: 'Notas de cumplimiento para la prospección inmobiliaria',
    points: [
      'Usa 247Meetings para la prospección empresa a empresa, no para comercializar a compradores de vivienda ni a inquilinos.',
      'Evita promesas sobre el valor de los inmuebles, las rentabilidades o las rentas.',
      'Las normas sobre correo no solicitado varían según el país; comprueba dónde están tus leads.',
      'Cada correo incluye un enlace para darse de baja y tu dirección postal.',
    ],
    note: 'Información general, no asesoramiento legal.',
  },
  faqs: [
    { question: '¿Podemos enviar correos a compradores de vivienda o inquilinos?', answer: '247Meetings está pensado para la prospección B2B a empresas. El marketing al consumidor tiene otras normas y debe hacerse con otras herramientas.' },
    { question: '¿Pueden las reuniones ir a comerciales locales?', answer: 'Sí. El enrutamiento del calendario puede asignar reuniones por segmento o responsable, para que los leads locales lleguen a comerciales locales.' },
    { question: 'Nuestro mercado es estacional. ¿Pueden pausarse las campañas?', answer: 'Sí. Puedes pausar y reanudar las campañas en cualquier momento, y los leads pospuestos se retoman más adelante.' },
  ],
  cta: { title: 'Más conversaciones con empresas inmobiliarias', description: 'Mira en una demo cómo escribe Nova para un proveedor inmobiliario.' },
}
