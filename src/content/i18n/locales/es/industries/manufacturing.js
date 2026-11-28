// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold email para empresas manufactureras | 247Meetings',
    description:
      'Outbound para fabricantes y proveedores: correos técnicos y concretos a responsables de planta y de compras, seguimiento paciente y reuniones agendadas automáticamente.',
  },
  hero: {
    eyebrow: 'Para fabricación',
    title: 'Outbound para fabricantes y proveedores',
    description:
      'Los responsables de planta y los equipos de compras no leen palabrería. Nova escribe correos concretos y técnicos, hace seguimiento durante ciclos de compra largos y agenda llamadas con el ingeniero o el gestor de cuenta adecuado.',
    pains: ['Las ventas dependen de las ferias comerciales', 'Ciclos de compra largos', 'Los compradores técnicos ignoran las propuestas genéricas'],
  },
  personas: {
    title: 'Dos compradores a los que podría dirigirse un proveedor industrial',
    description: 'Personas de ejemplo para un proveedor de piezas mecanizadas de precisión.',
    items: [
      {
        title: 'Responsable de compras',
        company: 'Fabricante de equipos industriales, entre 200 y 2.000 empleados',
        pain: 'Proveedores únicos y plazos de entrega largos que ponen en riesgo la producción.',
        tone: 'Factual y conciso. Especificaciones y plazos, no adjetivos.',
        angle: 'Una segunda fuente fiable con plazos de entrega claros.',
      },
      {
        title: 'Director de planta',
        company: 'Planta de fabricación de tamaño medio',
        pain: 'Paradas imprevistas a la espera de recambios.',
        tone: 'Práctico y directo. Respeta que dirigen una planta.',
        angle: 'Recambios más rápidos y menos paradas de línea.',
      },
    ],
  },
  thread: {
    title: 'Un hilo de ejemplo para fabricación',
    description: 'Escrito por Nova para la persona Responsable de compras. Los nombres son ficticios.',
    subject: 'Segunda fuente para carcasas mecanizadas',
    email: {
      from: 'Erik en Partline',
      to: 'Anna B., responsable de compras',
      body: [
        'Hola Anna,',
        'Muchos fabricantes de equipos dependen de un único proveedor de carcasas mecanizadas, y lo notan cuando se retrasan los plazos. Partline mecaniza carcasas según plano, con los plazos de entrega indicados desde el principio.',
        '¿Te ayudaría comparar con nosotros una pieza reciente?',
        'Erik',
      ],
    },
    reply: { from: 'Anna B.', body: 'Este trimestre estamos revisando proveedores. ¿Puedes hacer una llamada con nuestro ingeniero la semana que viene?' },
    nova: {
      from: 'Erik en Partline',
      body: ['Por supuesto, Anna. Estos son horarios de la semana que viene que le van bien a Erik (tu zona horaria), y puedes añadir a tu ingeniero:'],
      slots: ['Mar 09:00', 'Mié 13:00', 'Jue 15:00'],
      close: 'Elige uno y te envío una invitación de Google Meet.',
    },
    outcome: 'Clasificado como Interesado · reunión reservada el mié 13:00 con Erik · enlace de Google Meet enviado',
    notes: [
      { title: 'Específico de la pieza', text: 'Nombra una categoría de componente, no “soluciones de fabricación”.' },
      { title: 'Un siguiente paso concreto', text: 'Comparar una pieza real es un sí fácil para compras.' },
      { title: 'Invita al ingeniero', text: 'Nova dejó sitio para un segundo asistente del grupo comprador.' },
      { title: 'Sin exagerar', text: 'Los plazos se “indican desde el principio”, no se prometen.' },
    ],
  },
  plays: {
    title: 'Tres jugadas que funcionan en fabricación',
    items: [
      { title: 'Después de las ferias', text: 'Importa la lista de contactos escaneados en la feria y haz seguimiento personal en pocos días.' },
      { title: 'Revisiones de proveedores', text: 'Pospón las respuestas tipo “revisamos en el T3” y retoma el contacto cuando empiece la revisión.' },
      { title: 'Reuniones listas para ingeniería', text: 'Enruta los contactos técnicos a ingenieros de aplicaciones, y los comerciales a ventas.' },
    ],
  },
  compliance: {
    title: 'Notas de cumplimiento para la prospección industrial',
    points: [
      'Menciona solo las certificaciones y normas que realmente poseas.',
      'Indica los plazos de entrega y las especificaciones con exactitud; evita garantías que no puedas cumplir.',
      'No cites clientes ni sus piezas sin permiso.',
      'Cada correo incluye un enlace para darse de baja y tu dirección postal.',
    ],
    note: 'Información general, no asesoramiento legal.',
  },
  faqs: [
    { question: '¿Puede Nova escribir correos técnicos?', answer: 'Sí, a partir de lo que incluyas en los datos del producto y de la persona. Cuanto más específicos sean tus datos, más específicos serán los correos.' },
    { question: '¿Podemos hacer seguimiento después de las ferias?', answer: 'Sí. Importa el CSV de asistentes o de contactos escaneados y lanza una campaña de seguimiento.' },
    { question: '¿Pueden las reuniones incluir a un ingeniero?', answer: 'Sí. Los leads pueden añadir compañeros a la invitación, y el enrutamiento puede enviar los leads técnicos a ingenieros.' },
  ],
  cta: { title: 'Llena el pipeline entre ferias', description: 'Mira en una demo cómo escribe Nova para un fabricante.' },
}
