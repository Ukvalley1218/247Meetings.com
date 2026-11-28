// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold email para empresas de logística y transporte | 247Meetings',
    description:
      'Outbound para proveedores de logística: correos concretos a responsables de cadena de suministro y operaciones, seguimiento persistente y reuniones agendadas automáticamente.',
  },
  hero: {
    eyebrow: 'Para logística',
    title: 'Outbound para logística, transporte y cadena de suministro',
    description:
      'Los cargadores se quedan con sus transportistas y socios hasta que algo falla. Nova te mantiene presente ante los responsables de cadena de suministro con correos concretos y oportunos, para que seas la primera llamada cuando revisen a sus socios.',
    pains: ['Los cargadores rara vez cambian de socio', 'Las ventas ligadas a los ciclos de RFP', 'Los responsables de operaciones nunca están en su mesa'],
  },
  personas: {
    title: 'Dos compradores a los que podría dirigirse una empresa de logística',
    description: 'Personas de ejemplo para un proveedor regional de transporte y almacenaje.',
    items: [
      {
        title: 'Director de cadena de suministro',
        company: 'Fabricante o distribuidor que envía a nivel nacional',
        pain: 'Ventanas de entrega incumplidas y poca visibilidad de los envíos.',
        tone: 'Operativo y preciso. Rutas, volúmenes y niveles de servicio.',
        angle: 'Capacidad fiable en sus rutas más cargadas.',
      },
      {
        title: 'Director de operaciones',
        company: 'Marca de e-commerce o retail con un operador logístico (3PL)',
        pain: 'Capacidad en temporada alta y costes en aumento.',
        tone: 'Directo y práctico.',
        angle: 'Un socio de respaldo antes de la temporada alta, no durante ella.',
      },
    ],
  },
  thread: {
    title: 'Un hilo de ejemplo para logística',
    description: 'Escrito por Nova para la persona Director de cadena de suministro. Los nombres son ficticios.',
    subject: 'Capacidad en tus rutas del Medio Oeste antes de la temporada alta',
    email: {
      from: 'Hannah en Routelane',
      to: 'Victor N., director de cadena de suministro',
      body: [
        'Hola Victor,',
        'Los cargadores con gran volumen en el Medio Oeste suelen tener problemas de capacidad en las semanas previas a la temporada alta. Routelane opera transporte regional programado en esas rutas, con seguimiento que tu equipo puede ver.',
        '¿Merece la pena comparar notas antes de tu próxima revisión de transportistas?',
        'Hannah',
      ],
    },
    reply: { from: 'Victor N.', body: 'Revisamos transportistas el mes que viene. Envíame algunos horarios e incluye a nuestro responsable de logística.' },
    nova: {
      from: 'Hannah en Routelane',
      body: ['Gracias, Victor. Estos son horarios para Hannah (tu zona horaria); no dudes en añadir a tu responsable de logística a la invitación:'],
      slots: ['Lun 09:30', 'Mié 14:00', 'Jue 10:00'],
      close: 'Elige uno y te envío una invitación de Google Meet.',
    },
    outcome: 'Clasificado como Interesado · reunión reservada el mié 14:00 con Hannah · enlace de Google Meet enviado',
    notes: [
      { title: 'Específico de la ruta', text: 'Menciona las rutas y los plazos que importan a este cargador.' },
      { title: 'Programado para la revisión', text: 'Las revisiones de transportistas son la ventana para ganar negocio.' },
      { title: 'Trae al equipo', text: 'Nova facilitó añadir al responsable de logística.' },
      { title: 'Sin garantías', text: 'Ofrece visibilidad y capacidad programada, no plazos de entrega prometidos.' },
    ],
  },
  plays: {
    title: 'Tres jugadas que funcionan en logística',
    items: [
      { title: 'Antes de la temporada alta', text: 'Contacta con los cargadores mientras planifican la capacidad, no mientras apagan incendios.' },
      { title: 'Personas por ruta', text: 'Escribe por región y tipo de carga para que cada correo sea específico.' },
      { title: 'Calendario de RFP', text: 'Pospón las respuestas de “revisamos en primavera” y vuelve cuando se abra la revisión.' },
    ],
  },
  compliance: {
    title: 'Notas de cumplimiento para la prospección logística',
    points: [
      'Evita garantizar plazos de entrega o tarifas que no puedas asumir por escrito.',
      'No menciones cargadores ni sus volúmenes sin permiso.',
      'Las normas sobre correo B2B varían según el país; comprueba dónde están tus leads.',
      'Cada correo incluye un enlace para darse de baja y tu dirección postal.',
    ],
    note: 'Información general, no asesoramiento legal.',
  },
  faqs: [
    { question: '¿Pueden los correos ser específicos por región o ruta?', answer: 'Sí. Crea personas por región o tipo de carga y Nova escribe a cada una.' },
    { question: '¿Pueden las reuniones ir a comerciales regionales?', answer: 'Sí. El enrutamiento del calendario puede asignar reuniones por segmento o responsable.' },
    { question: 'Nuestros compradores revisan a sus socios una vez al año. ¿Merece la pena el outbound?', answer: 'Sí, si estás en contacto antes de la revisión. Las respuestas pospuestas aseguran que vuelvas en el momento oportuno.' },
  ],
  cta: { title: 'Sé la primera llamada en la próxima revisión de transportistas', description: 'Mira en una demo cómo escribe Nova para un proveedor de logística.' },
}
