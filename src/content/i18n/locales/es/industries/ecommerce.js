// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold email para empresas que venden al e-commerce | 247Meetings',
    description:
      'Outbound B2B para agencias, apps y proveedores de servicios que venden a marcas online: correos personales a responsables de e-commerce y reuniones agendadas automáticamente.',
  },
  hero: {
    eyebrow: 'Para e-commerce',
    title: 'Outbound para marcas online y minoristas',
    description:
      'Si vendes a marcas de e-commerce, tus compradores reciben propuestas constantemente. Nova escribe correos sobre su tienda y su temporada, hace seguimiento en los momentos oportunos y agenda llamadas con tu equipo.',
    pains: ['Fundadores de marcas saturados de propuestas de proveedores', 'La temporada alta frena cualquier conversación', 'Las agencias compiten sobre las mismas listas'],
  },
  personas: {
    title: 'Dos compradores a los que podría dirigirse un proveedor de e-commerce',
    description: 'Personas de ejemplo para una empresa de software de envíos y devoluciones. Solo contactos B2B.',
    items: [
      {
        title: 'Responsable de e-commerce',
        company: 'Marca directa al consumidor, con ingresos de millones',
        pain: 'Las devoluciones se comen el margen y el tiempo de atención al cliente.',
        tone: 'Rápido y concreto. Piensan en conversión y margen.',
        angle: 'Menos coste de devoluciones y menos tickets de “¿dónde está mi pedido?”.',
      },
      {
        title: 'Fundador',
        company: 'Marca en crecimiento en Shopify, entre 5 y 30 personas',
        pain: 'Demasiado tiempo en operaciones y poco en crecimiento.',
        tone: 'Informal y directo, de fundador a fundador.',
        angle: 'Horas recuperadas cada semana en envíos y devoluciones.',
      },
    ],
  },
  thread: {
    title: 'Un hilo de ejemplo para e-commerce',
    description: 'Escrito por Nova para la persona Responsable de e-commerce. Los nombres y las marcas son ficticios.',
    subject: 'Las devoluciones después de tu rebajas de verano',
    email: {
      from: 'Mia en Parcelith',
      to: 'Oscar L., responsable de e-commerce',
      body: [
        'Hola Oscar,',
        'Las marcas de tu tamaño suelen ver un pico de devoluciones dos semanas después de una gran campaña de rebajas, justo cuando el equipo ya está al límite. Parcelith automatiza las etiquetas de devolución y las actualizaciones de “¿dónde está mi pedido?”.',
        '¿Merece la pena echarle un vistazo antes de la próxima campaña?',
        'Mia',
      ],
    },
    reply: { from: 'Oscar L.', body: 'Llega en buen momento. Ahora estamos planificando las rebajas de otoño. ¿Podemos hablar esta semana?' },
    nova: {
      from: 'Mia en Parcelith',
      body: ['Muy buen momento, Oscar. Estos son los horarios de esta semana con Mia (tu zona horaria):'],
      slots: ['Mié 11:00', 'Jue 14:00', 'Vie 09:30'],
      close: 'Elige uno y te envío una invitación de Google Meet.',
    },
    outcome: 'Clasificado como Interesado · reunión reservada el jue 14:00 con Mia · enlace de Google Meet enviado',
    notes: [
      { title: 'Ligado a su calendario', text: 'Hace referencia a la temporada de rebajas, en torno a la cual planifican todas las marcas.' },
      { title: 'Un solo problema', text: 'Las devoluciones tras una rebaja, no una lista de funciones.' },
      { title: 'Respuesta rápida', text: 'Oscar quería esta semana, y Nova ofreció esta semana.' },
      { title: 'Evita la temporada alta', text: 'La campaña se programó para la fase de planificación, no para las prisas.' },
    ],
  },
  plays: {
    title: 'Tres jugadas que funcionan en e-commerce',
    items: [
      { title: 'Planifica en torno a la temporada alta', text: 'Lanza campañas en las fases de planificación y pospone las respuestas durante las prisas.' },
      { title: 'Personas por plataforma', text: 'Escribe de forma distinta a marcas que usan diferentes plataformas de tienda y tamaños.' },
      { title: 'Fundador frente a equipo', text: 'Personas separadas para fundadores y para responsables de e-commerce en marcas más grandes.' },
    ],
  },
  compliance: {
    title: 'Notas de cumplimiento para la prospección en e-commerce',
    points: [
      'Usa 247Meetings para contactar empresas, no compradores. El email marketing al consumidor tiene normas de consentimiento más estrictas.',
      'No uses listas de clientes de otras marcas ni datos de compradores extraídos de la web.',
      'Evita prometer aumentos concretos de conversión o de ingresos.',
      'Cada correo incluye un enlace para darse de baja y tu dirección postal.',
    ],
    note: 'Información general, no asesoramiento legal.',
  },
  faqs: [
    { question: '¿Podemos enviar esto a compradores?', answer: 'No. 247Meetings es para la prospección B2B a empresas. Para compradores, usa tu plataforma de email marketing, con consentimiento.' },
    { question: '¿Podemos pausar durante el Black Friday?', answer: 'Sí. Puedes pausar las campañas en cualquier momento, y las respuestas de “ahora no” se posponen y se retoman más adelante.' },
    { question: '¿Pueden las agencias gestionarlo para varias marcas?', answer: 'Sí. Las agencias pueden tener un espacio de trabajo independiente por cliente.' },
  ],
  cta: { title: 'Llega a las marcas en el momento adecuado', description: 'Mira a Nova escribir para un proveedor de e-commerce en una demo.' },
}
