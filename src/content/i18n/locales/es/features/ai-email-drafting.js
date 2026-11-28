// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Redactor de correos en frío con IA | 247Meetings',
    description: 'Nova escribe cada correo en frío a partir de tu empresa, tu producto, el perfil, el contacto y el hilo hasta ahora, y lo revisa en busca de disparadores de spam antes de enviarlo.',
  },
  hero: {
    description: 'Cada correo que escribe Nova parte de lo que le contaste: tu empresa, tu producto, el perfil, el contacto, el paso de la secuencia y el hilo hasta ahora. Luego se revisa en busca de disparadores de spam antes de enviar nada.',
  },
  problem: {
    title: 'Los correos genéricos de IA dan resultados genéricos',
    description: 'Una plantilla con la variable del nombre no es personal, y tampoco lo es una IA que no sabe nada de tu negocio.',
    before: {
      title: 'Herramientas típicas de redacción con IA',
      points: [
        'Una sola instrucción, el mismo correo para todos',
        'No saben qué se dijo antes en el hilo',
        'Palabras exageradas y guiones que suenan a bot',
        'Tus correcciones se olvidan la próxima vez',
      ],
    },
    after: {
      title: 'Redacción con Nova',
      points: [
        'Escrito a partir de tu perfil, producto y perfil de cliente',
        'Conoce el paso de la secuencia y los correos anteriores',
        'Revisado contra spam, lenguaje claro, sin rayas ni guiones largos',
        'Tus correcciones y motivos de rechazo mejoran los siguientes borradores',
      ],
    },
  },
  benefitsTitle: 'Correos que suenan como tu mejor vendedor',
  benefits: [
    {
      eyebrow: 'Contexto',
      title: 'Seis datos detrás de cada correo',
      text: 'Nova combina el perfil de tu empresa, el producto que vendes, el perfil de cliente, los datos del contacto, el paso de la secuencia y el hilo hasta ahora. Un seguimiento nunca repite el primer correo.',
      bullets: [
        'Perfil de empresa y producto',
        'Problemas y tono del perfil',
        'Datos del contacto, paso e historial del hilo',
      ],
      link: {
        label: 'Más sobre ICP y perfiles',
      },
    },
    {
      eyebrow: 'Calidad',
      title: 'Revisado antes de poder enviarse',
      text: 'Cada borrador pasa por un filtro de spam que señala palabras y patrones de riesgo. Las respuestas conservan el asunto original exacto, para que se agrupen como “Re:” en la bandeja del contacto.',
      bullets: [
        'Revisión de disparadores de spam en cada borrador',
        'Sin rayas ni guiones largos',
        'Hilos con el asunto “Re:” exacto',
      ],
      link: {
        label: 'Más sobre las protecciones de entregabilidad',
      },
    },
    {
      eyebrow: 'Aprendizaje',
      title: 'Mejora a medida que revisas',
      text: 'Cuando editas un borrador o lo rechazas con un motivo, Nova tiene en cuenta esa opinión en los siguientes. Los equipos suelen revisar a fondo la primera semana y mucho menos después.',
      bullets: [
        'Edita antes de aprobar',
        'Rechaza con un motivo',
        'Tus comentarios dan forma a los próximos borradores',
      ],
      link: {
        label: 'Más sobre las aprobaciones',
      },
    },
  ],
  steps: {
    title: 'Cómo se crea un borrador',
    items: [
      {
        title: 'Reúne el contexto',
        text: 'Perfil, producto, perfil de cliente, contacto, paso e hilo.',
      },
      {
        title: 'Escribe el borrador',
        text: 'Un correo breve y claro, en el tono del perfil.',
      },
      {
        title: 'Lo revisa',
        text: 'Filtro de spam, reglas de formato e hilos.',
      },
      {
        title: 'Aprueba o envía',
        text: 'En cola para revisión o enviado, según tu nivel de autonomía.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Puedo controlar el tono de los correos?',
      answer: 'Sí. El tono se define por perfil, junto con los problemas en los que centrarse y los temas que evitar. Cambia el perfil y los siguientes borradores lo siguen.',
    },
    {
      question: '¿Cada contacto recibe un correo distinto?',
      answer: 'Sí. Cada borrador usa los datos del contacto y el punto de la secuencia en que está, así que no hay dos correos iguales.',
    },
    {
      question: '¿Puedo ver un borrador antes de que se envíe?',
      answer: 'En los Niveles 1 y 2 de autonomía, los borradores esperan en la cola de aprobación. Puedes editar, aprobar o rechazar cada uno.',
    },
    {
      question: '¿Tengo que escribir instrucciones?',
      answer: 'No. Nova usa un modelo de lenguaje de primer nivel, guiado por el perfil de tu empresa, tus productos, tus perfiles y las revisiones anteriores. Tú rellenas campos sencillos; Nova se encarga de las instrucciones.',
    },
  ],
  cta: {
    title: 'Mira a Nova escribir para tu mercado',
    description: 'Trae un perfil de cliente a la demo y mira cómo Nova redacta para él en vivo.',
  },
}
