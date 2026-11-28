// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold email para consultoras | 247Meetings',
    description:
      'Outbound para consultoras: correos con criterio a nivel de socio, un seguimiento que nunca resulta insistente y llamadas de presentación agendadas en los calendarios de los socios.',
  },
  hero: {
    eyebrow: 'Para consultoras',
    title: 'Outbound para consultoras, con la voz de un socio',
    description:
      'La consultoría se vende por confianza, y los socios no tienen tiempo para prospectar. Nova escribe correos reflexivos a nivel de igual, hace seguimiento sin presionar y agenda llamadas de presentación directamente en los calendarios de los socios.',
    pains: ['El pipeline depende de las redes de unos pocos socios', 'Sin tiempo para prospectar entre proyectos', 'Una utilización con altibajos muy marcados'],
  },
  personas: {
    title: 'Dos compradores a los que podría dirigirse una consultora',
    description: 'Personas de ejemplo para una consultora de operaciones.',
    items: [
      {
        title: 'Director de Operaciones (COO)',
        company: 'Empresa mediana, entre 500 y 5.000 empleados',
        pain: 'Un programa de transformación que se ha estancado.',
        tone: 'De igual a igual y reflexivo. Primero la idea, después los servicios.',
        angle: 'Una observación concreta sobre por qué se estancan programas como el suyo.',
      },
      {
        title: 'Director de Estrategia',
        company: 'Empresa en rápido crecimiento que planifica su siguiente etapa',
        pain: 'Demasiadas prioridades y poca capacidad para evaluarlas.',
        tone: 'Conciso y analítico.',
        angle: 'Una forma estructurada de decidir, no más diapositivas.',
      },
    ],
  },
  thread: {
    title: 'Un hilo de ejemplo para consultoría',
    description: 'Escrito por Nova para la persona COO. Los nombres y las firmas son ficticios.',
    subject: 'Por qué los programas de operaciones se estancan en el segundo año',
    email: {
      from: 'Claire en Halden Partners',
      to: 'Peter M., COO',
      body: [
        'Hola Peter,',
        'Los programas de operaciones suelen estancarse en su segundo año, cuando las victorias rápidas ya están hechas y la responsabilidad se vuelve difusa. Ayudamos a los COO a redefinir responsabilidades y ritmo sin empezar de cero.',
        '¿Te resultaría útil una conversación de 30 minutos?',
        'Claire',
      ],
    },
    reply: { from: 'Peter M.', body: 'Eso es exactamente donde estamos. Encantado de hablar, pero me gustaría entender antes vuestro enfoque.' },
    nova: {
      from: 'Claire en Halden Partners',
      body: ['Tiene sentido, Peter. Claire puede explicarte el enfoque en una llamada corta. Estos son algunos horarios (tu zona horaria):'],
      slots: ['Lun 11:00', 'Mar 15:00', 'Vie 10:00'],
      close: 'Elige uno y te envío una invitación de Google Meet.',
    },
    outcome: 'Clasificado como Interesado · reunión reservada el mar 15:00 con Claire · enlace de Google Meet enviado',
    notes: [
      { title: 'Primero la idea', text: 'Abre con una observación, no con una lista de servicios.' },
      { title: 'Tono de igual', text: 'Escrito como un socio, no como un equipo de ventas.' },
      { title: 'Responde a la duda', text: 'Peter quería entender el enfoque, así que la llamada se plantea en esos términos.' },
      { title: 'Calendario del socio', text: 'El enrutamiento reserva con el socio que lleva ese sector.' },
    ],
  },
  plays: {
    title: 'Tres jugadas que funcionan en consultoría',
    items: [
      { title: 'Cuentas que lleva un socio', text: 'Enruta las reuniones según el responsable, para que cada socio conserve sus relaciones.' },
      { title: 'Seguimiento con contenido', text: 'Haz seguimiento con una perspectiva o un punto de vista, no con un “solo quería saber si lo has visto”.' },
      { title: 'Traspasa las respuestas delicadas', text: 'Las preguntas sobre precios y alcance pasan a un socio, no a una respuesta automática.' },
    ],
  },
  compliance: {
    title: 'Notas de cumplimiento para la prospección en consultoría',
    points: [
      'Nunca menciones proyectos, nombres ni resultados de clientes sin permiso.',
      'Algunas profesiones, como la abogacía y la contabilidad, tienen normas sobre la captación de clientes. Consulta la guía de tu colegio profesional.',
      'Evita prometer resultados o ahorros concretos.',
      'Cada correo incluye un enlace para darse de baja y tu dirección postal.',
    ],
    note: 'Información general, no asesoramiento legal ni profesional.',
  },
  faqs: [
    { question: '¿Sonará como un correo de ventas?', answer: 'No, si tu persona indica otra cosa. Define un tono de igual a igual y los temas que hay que evitar, y aprueba los primeros borradores hasta que suene bien.' },
    { question: '¿Puede cada socio conservar sus propias cuentas?', answer: 'Sí. El enrutamiento por responsable reserva las reuniones con el socio que lleva la cuenta.' },
    { question: '¿Qué pasa con las preguntas sobre alcance y precios?', answer: 'Se pasan a una persona en lugar de recibir una respuesta automática.' },
  ],
  cta: { title: 'Más presentaciones, sin que los socios tengan que prospectar', description: 'Mira a Nova escribir con la voz de un socio en una demo.' },
}
