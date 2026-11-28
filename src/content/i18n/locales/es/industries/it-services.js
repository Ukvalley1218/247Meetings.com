// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold email para servicios de TI y MSP | 247Meetings',
    description:
      'Outbound para proveedores de servicios de TI y MSP: correos que hablan de los problemas reales de los responsables de TI, seguimiento constante y llamadas de diagnóstico agendadas automáticamente.',
  },
  hero: {
    eyebrow: 'Para servicios de TI',
    title: 'Outbound para servicios de TI y MSP',
    description:
      'Los responsables de TI desconfían de los proveedores y tienen poco tiempo. Nova escribe correos claros y concretos sobre los problemas que realmente tienen, hace seguimiento con paciencia y agenda llamadas de diagnóstico cuando están listos para hablar.',
    pains: ['Las recomendaciones no bastan para crecer', 'Ingenieros que hacen ventas por su cuenta', 'Ciclos largos y seguimientos olvidados'],
  },
  personas: {
    title: 'Dos compradores a los que podría dirigirse una empresa de servicios de TI',
    description: 'Personas de ejemplo para un proveedor de TI gestionada y seguridad.',
    items: [
      {
        title: 'Director de TI',
        company: 'Empresa mediana, entre 200 y 1.000 empleados',
        pain: 'Un equipo pequeño repartido entre tickets de soporte, seguridad y proyectos.',
        tone: 'Técnico y directo. Nada de palabrería; la detectarán enseguida.',
        angle: 'Quitarle a su equipo una carga concreta, como las actualizaciones o la monitorización fuera de horario.',
      },
      {
        title: 'COO o director de operaciones',
        company: 'Negocio en crecimiento sin un departamento de TI completo',
        pain: 'Problemas de TI que interrumpen la operativa y ningún responsable claro de la seguridad.',
        tone: 'Centrado en el negocio. Explica resultados, no tecnología.',
        angle: 'Menos interrupciones y un único socio responsable.',
      },
    ],
  },
  thread: {
    title: 'Un hilo de ejemplo para servicios de TI',
    description: 'Escrito por Nova para la persona Director de TI. Los nombres y las empresas son ficticios.',
    subject: 'Monitorización fuera de horario para un equipo de tres',
    email: {
      from: 'Ravi en Northgate IT',
      to: 'Helen K., directora de TI',
      body: [
        'Hola Helen,',
        'Con tres personas dando soporte a 400 empleados, las alertas fuera de horario suelen caer en quien menos duerme. Hacemos monitorización nocturna y actualizaciones para equipos de tu tamaño, así que tu gente empieza el día con un informe en lugar de una incidencia.',
        '¿Te interesa una llamada breve para ver si encaja?',
        'Ravi',
      ],
    },
    reply: { from: 'Helen K.', body: 'Es un problema real para nosotros. ¿Podemos hablar después de la auditoría, la semana del 20?' },
    nova: {
      from: 'Ravi en Northgate IT',
      body: ['Por supuesto, Helen. Estos son algunos horarios de esa semana (tu zona horaria):'],
      slots: ['Lun 20, 14:00', 'Mar 21, 10:30', 'Mié 22, 16:00'],
      close: 'Elige uno y te envío la invitación con un enlace de Meet.',
    },
    outcome: 'Clasificado como Interesado · reunión reservada el mar 21, 10:30 con Ravi · enlace de Google Meet enviado',
    notes: [
      { title: 'Específico, no genérico', text: 'Nombra una situación real de un equipo de tres personas, en lugar de “soluciones de TI”.' },
      { title: 'Respeta su calendario', text: 'Helen pidió una semana más tarde, así que Nova propuso huecos de esa semana.' },
      { title: 'Breve y sencillo', text: 'Los compradores técnicos confían en correos que suenan a un ingeniero.' },
      { title: 'Reservado en el calendario correcto', text: 'El enrutamiento asignó la reunión a Ravi, que cubre esa región.' },
    ],
  },
  plays: {
    title: 'Tres jugadas que funcionan en servicios de TI',
    items: [
      { title: 'Empieza por una carga de trabajo', text: 'Ofrece quitarles una tarea clara de encima y amplía cuando ya confíen en ti.' },
      { title: 'Seguimiento paciente', text: 'Los ciclos de compra son largos. Pospón las respuestas de “ahora no” y retoma cuando se renueven los presupuestos.' },
      { title: 'Enruta por región o especialidad', text: 'Envía los leads de seguridad a especialistas en seguridad y los locales a gestores de cuenta de su zona.' },
    ],
  },
  compliance: {
    title: 'Notas de cumplimiento para la prospección de servicios de TI',
    points: [
      'No menciones clientes actuales, sus sistemas ni sus incidencias sin autorización por escrito.',
      'Mantén las afirmaciones de seguridad exactas; evita palabras como “garantizado” o “impenetrable”.',
      'Cada correo lleva un enlace para darse de baja, la cabecera List-Unsubscribe y tu dirección postal.',
      'Las normas sobre correo B2B varían según el país en la UE y el Reino Unido; comprueba dónde están tus leads.',
    ],
    note: 'Información general, no asesoramiento legal.',
  },
  faqs: [
    { question: '¿Pueden los ingenieros aprobar los correos antes de que salgan?', answer: 'Sí. En el Nivel de autonomía 1, cada correo espera aprobación, y cualquiera con el rol adecuado puede revisarlos.' },
    { question: 'Nuestro ciclo de venta dura meses. ¿Nova puede seguirlo?', answer: 'Sí. Las respuestas de “ahora no” se posponen y se retoman más adelante, y las secuencias pueden durar semanas.' },
    { question: '¿Podemos dirigirnos solo a empresas de un determinado tamaño?', answer: 'Sí. Importa listas filtradas por tamaño y describe el tamaño de la empresa en la persona, para que los correos encajen.' },
  ],
  cta: { title: 'Más llamadas de diagnóstico, menos llamadas en frío', description: 'Mira en una demo cómo escribe Nova para una empresa de servicios de TI.' },
}
