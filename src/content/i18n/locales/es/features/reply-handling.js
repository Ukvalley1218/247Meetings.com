// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Gestión de respuestas con IA para correos en frío | 247Meetings',
    description: 'Nova lee cada respuesta, la clasifica en uno de nueve tipos y toma la acción correcta: agendar, posponer, bloquear o pasarla a una persona.',
  },
  hero: {
    description: 'Nova lee cada respuesta a tu prospección, entiende lo que la persona quiso decir y actúa. Los contactos interesados reciben horarios para reunirse, las bajas se bloquean y todo lo delicado va a una persona.',
  },
  problem: {
    title: 'En las respuestas es donde las herramientas de prospección se rinden',
    description: 'La mayoría de las herramientas se quedan en el envío. La respuesta cae en una bandeja compartida y espera a que alguien tenga tiempo.',
    before: {
      title: 'Respuestas a mano',
      points: [
        'Los contactos interesados esperan horas, a veces días',
        'Las respuestas de fuera de la oficina provocan seguimientos incómodos',
        'Las peticiones de baja se pasan por alto y se vuelve a escribir',
        'Los rebotes dañan tu dominio sin que lo notes',
      ],
    },
    after: {
      title: 'Respuestas con Nova',
      points: [
        'Cada respuesta se lee y se clasifica al llegar',
        'Los interesados reciben horarios en el mismo hilo',
        'Las bajas se bloquean al instante',
        'Las respuestas delicadas pasan a una persona',
      ],
    },
  },
  benefitsTitle: 'La acción correcta para cada respuesta',
  benefits: [
    {
      eyebrow: 'Interesado',
      title: 'Las respuestas interesadas reciben un horario',
      text: 'Cuando un contacto dice que sí, Nova responde en el mismo hilo con huecos libres reales del calendario de tu vendedor y agenda el que elija.',
      bullets: [
        'Respondido en el mismo hilo',
        'Horarios según disponibilidad real',
        'Agendado con enlace de Google Meet',
      ],
      link: {
        label: 'Más sobre el agendamiento automático',
      },
    },
    {
      eyebrow: 'Delicado',
      title: 'Algunas respuestas necesitan a una persona',
      text: 'Las amenazas legales, las peticiones de llamada y las preguntas de precio fuera de tu guion no se contestan automáticamente. Van a tu cola de traspasos.',
      bullets: [
        'Amenazas legales pausadas y señaladas',
        '“Llámame” se asigna a un vendedor',
        'Precios fuera del guion, escalados',
      ],
      link: {
        label: 'Más sobre el traspaso a una persona',
      },
    },
    {
      eyebrow: 'Bajas',
      title: '“Elimíname” significa eliminado',
      text: 'Una baja escrita en una respuesta se trata igual que un clic para darse de baja. La dirección va a tu lista de exclusión y nunca vuelve a recibir correos.',
      bullets: [
        'Texto de baja detectado',
        'Añadido a la lista de exclusión',
        'Rebotes gestionados el mismo día',
      ],
      link: {
        label: 'Más sobre cumplimiento y exclusión',
      },
    },
  ],
  table: {
    eyebrow: 'Tipos de respuesta',
    title: 'Nueve tipos de respuesta, una acción para cada uno',
    description: 'Cada respuesta se clasifica en uno de estos tipos. Puedes reclasificar cualquier respuesta si Nova se equivoca.',
    columns: [
      'Tipo de respuesta',
      'Ejemplo',
      'Qué hace Nova',
    ],
    rows: [
      [
        {
          text: 'Interesado',
        },
        '“Suena útil, ¿hablamos?”',
        'Propone horarios y agenda la reunión',
      ],
      [
        {
          text: 'Objeción',
        },
        '“Ya usamos una herramienta para esto.”',
        'Responde a la objeción, dentro de tu guion',
      ],
      [
        {
          text: 'Ahora no',
        },
        '“Quizá el próximo trimestre.”',
        'Pospone el contacto y lo retoma más tarde',
      ],
      [
        {
          text: 'Fuera de la oficina',
        },
        '“Vuelvo el día 14.”',
        'Pausa y retoma después de la fecha de regreso',
      ],
      [
        {
          text: 'Baja',
        },
        '“Por favor, elimíname.”',
        'Bloquea la dirección de inmediato',
      ],
      [
        {
          text: 'Amenaza legal',
        },
        '“Voy a denunciar esto.”',
        'Detiene el hilo y lo pasa a una persona',
      ],
      [
        {
          text: 'Llámame',
        },
        '“Mejor llámame.”',
        'Pasa el contacto a un vendedor',
      ],
      [
        {
          text: 'Reenviado',
        },
        '“Añado a mi colega Sam.”',
        'Continúa la conversación con el nuevo contacto',
      ],
      [
        {
          text: 'Rebote',
        },
        'Aviso de fallo de entrega',
        'Bloquea la dirección y la cuenta para el freno automático',
      ],
    ],
  },
  steps: {
    title: 'Qué pasa cuando llega una respuesta',
    items: [
      {
        title: 'Leer',
        text: 'La respuesta se vincula a su contacto y su hilo.',
      },
      {
        title: 'Clasificar',
        text: 'Nova elige uno de los nueve tipos de respuesta.',
      },
      {
        title: 'Actuar',
        text: 'Agendar, responder, posponer, bloquear o traspasar.',
      },
      {
        title: 'Registrar',
        text: 'La acción aparece en el registro de actividad del agente.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Y si Nova clasifica mal una respuesta?',
      answer: 'Puedes reclasificar cualquier respuesta, y a partir de ahí se ejecuta la acción del nuevo tipo.',
    },
    {
      question: '¿Nova responde a las objeciones por su cuenta?',
      answer: 'En los niveles de autonomía más altos, sí, dentro de tu guion. En el Nivel 1, cada respuesta espera tu aprobación.',
    },
    {
      question: '¿Se cancelan los seguimientos cuando alguien responde?',
      answer: 'Sí. Cualquier respuesta detiene los pasos restantes de la secuencia de ese contacto.',
    },
    {
      question: '¿Los rebotes afectan a mis envíos?',
      answer: 'Las direcciones que rebotan se bloquean, y la tasa de rebotes alimenta el freno automático que pausa el envío si sube demasiado.',
    },
  ],
  cta: {
    title: 'No dejes que las respuestas interesadas se enfríen',
    description: 'Envía una respuesta de prueba durante la demo y mira cómo la gestiona Nova.',
  },
}
