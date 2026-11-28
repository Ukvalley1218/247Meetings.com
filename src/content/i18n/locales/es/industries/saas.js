// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold email para empresas SaaS: consigue más demos | 247Meetings',
    description:
      'Outbound para SaaS: correos específicos por persona, seguimiento dentro del mismo hilo y demos agendadas en el calendario del AE adecuado. Mira un hilo de ejemplo de SaaS.',
  },
  hero: {
    eyebrow: 'Para SaaS',
    title: 'Outbound que consigue demos de SaaS',
    description:
      'Los compradores de SaaS reciben una docena de correos en frío al día. Nova escribe sobre su problema real, hace seguimiento en el mismo hilo y convierte el “enséñame” en una demo en el calendario del ejecutivo de cuentas adecuado.',
    pains: ['El pipeline de demos depende del inbound', 'Las secuencias genéricas se ignoran', 'Los SDR nuevos tardan meses en arrancar'],
  },
  personas: {
    title: 'Dos compradores a los que podría dirigirse un equipo SaaS',
    description: 'Personas de ejemplo para una empresa que vende analítica de feedback de clientes. La tuya reflejará tu propio producto.',
    items: [
      {
        title: 'VP de Producto',
        company: 'SaaS B2B, entre 100 y 500 empleados',
        pain: 'Decisiones de hoja de ruta tomadas por intuición, porque el feedback de clientes está repartido entre herramientas.',
        tone: 'Curioso y conciso. Los líderes de producto leen en diagonal; una idea clara por correo.',
        angle: 'Una idea concreta que sus propios datos podrían mostrarles, no una lista de funciones.',
      },
      {
        title: 'Director de Customer Success',
        company: 'Scale-up SaaS B2B, Serie B o posterior',
        pain: 'El churn se detecta en el correo de cancelación, cuando ya es tarde para salvar la cuenta.',
        tone: 'Práctico y empático. Se mide por la retención, no por la novedad.',
        angle: 'Aviso anticipado de las cuentas en riesgo y menos tiempo leyendo tickets.',
      },
    ],
  },
  thread: {
    title: 'Un hilo de ejemplo de SaaS, de principio a fin',
    description: 'Escrito por Nova para la persona Director de Customer Success. Los nombres y las empresas son ficticios.',
    subject: 'Señales de churn en tus tickets de soporte',
    email: {
      from: 'Sam en Signalyst',
      to: 'Marco R., director de CS',
      body: [
        'Hola Marco,',
        'La mayoría de equipos de CS se enteran de que una cuenta está descontenta por el correo de cancelación. Signalyst lee los tickets de soporte y marca las cuentas que se desvían, normalmente con semanas de antelación.',
        '¿Merece la pena echarle un vistazo de 20 minutos a lo que marcaría en tus datos?',
        'Sam',
      ],
    },
    reply: {
      from: 'Marco R.',
      body: 'Llega en buen momento. Acabamos de perder dos cuentas que no vimos venir. ¿Me lo puedes enseñar la semana que viene?',
    },
    nova: {
      from: 'Sam en Signalyst',
      body: ['Lamento lo de esas dos cuentas, Marco. Estos son tres horarios que le van bien a Sam la semana que viene, en tu zona horaria:'],
      slots: ['Mar 10:00', 'Mié 15:30', 'Jue 11:00'],
      close: 'Elige uno y te envío una invitación de Google Meet.',
    },
    outcome: 'Clasificado como Interesado · reunión reservada el mié 15:30 con Sam · enlace de Google Meet enviado',
    notes: [
      { title: 'Empieza por su problema', text: 'El churn detectado tarde es el problema central de la persona, así que el correo empieza ahí.' },
      { title: 'Una petición pequeña', text: 'Un vistazo de 20 minutos, no una “llamada rápida para explorar sinergias”.' },
      { title: 'Responde como una persona', text: 'Nova reconoce lo que dijo Marco antes de proponer horarios.' },
      { title: 'Disponibilidad real', text: 'Los huecos salen del Google Calendar de Sam, mostrados en la zona horaria de Marco.' },
    ],
  },
  plays: {
    title: 'Tres jugadas que funcionan en SaaS',
    items: [
      { title: 'Enruta las demos por segmento', text: 'Envía los leads de empresa a los AE de empresa y las cuentas pequeñas al equipo de pymes, con límites semanales por comercial.' },
      { title: 'Haz seguimiento tras los webinars', text: 'Importa las listas de asistentes y deja que Nova haga seguimiento personal mientras el interés sigue fresco.' },
      { title: 'Retoma los leads de “ahora no”', text: 'Las respuestas tipo “el próximo trimestre” se posponen y se retoman cuando llega el momento.' },
    ],
  },
  compliance: {
    title: 'Notas de cumplimiento para la prospección SaaS',
    points: [
      'Cada correo incluye un enlace para darse de baja, una cabecera List-Unsubscribe y tu dirección postal, requisitos de las normas estadounidenses CAN-SPAM.',
      'En la UE y el Reino Unido, las normas sobre prospección B2B en frío varían según el país; algunas exigen consentimiento previo. Comprueba dónde están tus leads.',
      'No nombres clientes ni cites sus resultados sin permiso por escrito.',
      'Las bajas se respetan de inmediato, en todas las campañas.',
    ],
    note: 'Información general, no asesoramiento legal.',
  },
  faqs: [
    {
      question: '¿Pueden las demos ir a distintos ejecutivos de cuentas según el segmento?',
      answer: 'Sí. El enrutamiento del calendario puede asignar reuniones por segmento o responsable, o usar modos de turno rotativo, ponderado o por disponibilidad más próxima.',
    },
    {
      question: '¿Puede Nova evitar mencionar a la competencia?',
      answer: 'Sí. Cada persona tiene temas que hay que evitar, y Nova los respeta al escribir.',
    },
    {
      question: '¿Funciona para empresas con producto que se vende solo?',
      answer: 'Sí, para la parte asistida por ventas: llegar a cuentas que encajan con tu perfil de cliente ideal y agendar demos con tu equipo comercial.',
    },
  ],
  cta: { title: 'Llena la agenda de tus AE con demos', description: 'Mira en una demo de 30 minutos cómo escribe Nova para tu producto SaaS.' },
}
