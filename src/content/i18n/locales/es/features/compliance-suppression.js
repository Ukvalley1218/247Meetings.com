// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cumplimiento del email en frío y listas de supresión | 247Meetings',
    description: 'Las bajas, los desuscritos y los rebotes se suprimen automáticamente, con bloqueos de dominio con *@dominio, cabeceras List-Unsubscribe y una dirección en el pie.',
  },
  hero: {
    description: 'Cuando alguien dice basta, nunca vuelve a recibir nada de ti. Las bajas, los desuscritos y los rebotes se suprimen automáticamente, y cada correo incluye los datos de baja que esperan los proveedores de correo.',
  },
  problem: {
    title: 'Ignorar una baja cuesta más que un lead',
    description: 'Escribir a alguien que te pidió que parases daña la confianza, provoca quejas y puede incumplir la ley.',
    before: {
      title: 'Bajas a mano',
      points: [
        'Respuestas «quítame» enterradas en la bandeja de entrada',
        'Las listas de supresión son distintas entre herramientas',
        'Competidores y clientes recibieron un correo por error',
        'Faltan los enlaces de baja en algunos correos',
      ],
    },
    after: {
      title: 'Con 247Meetings',
      points: [
        'Las respuestas de baja se detectan y suprimen',
        'Una sola lista de supresión para todas las campañas',
        'Dominios completos bloqueados con *@dominio',
        'Enlace y cabecera de baja en cada correo',
      ],
    },
  },
  benefitsTitle: 'Cumplimiento gestionado por ti',
  benefits: [
    {
      eyebrow: 'Detectar',
      title: 'Bajas en palabras sencillas',
      text: 'Casi nadie hace clic en darse de baja. Responde «sácame de tu lista». Nova lee esas respuestas y suprime la dirección de inmediato.',
      bullets: [
        'Respuestas de baja detectadas',
        'Clics de baja registrados',
        'Rebotes permanentes suprimidos',
      ],
      link: {
        label: 'Más sobre el manejo de respuestas',
      },
    },
    {
      eyebrow: 'Bloquear',
      title: 'Suprime personas o empresas enteras',
      text: 'Añade direcciones concretas o bloquea un dominio completo, como *@tucliente.com. Las importaciones y las campañas omiten todo lo que esté en la lista.',
      bullets: [
        'Supresión a nivel de dirección',
        'Supresión a nivel de dominio con *@dominio',
        'Aplicada a importaciones y campañas',
      ],
      link: {
        label: 'Más sobre importación de leads',
      },
    },
    {
      eyebrow: 'Cada correo',
      title: 'Datos de baja incluidos',
      text: 'Cada correo incluye un enlace de baja, una cabecera List-Unsubscribe para darse de baja con un clic desde la bandeja de entrada, y la dirección postal de tu empresa en el pie.',
      bullets: [
        'Enlace de baja',
        'Cabecera List-Unsubscribe',
        'Dirección postal en el pie',
      ],
      link: {
        label: 'Más sobre seguimiento',
      },
    },
  ],
  steps: {
    title: 'Qué pasa cuando alguien se da de baja',
    items: [
      {
        title: 'Dice basta',
        text: 'Por respuesta, enlace de baja o botón de la bandeja.',
      },
      {
        title: 'Detectado',
        text: 'Nova reconoce la solicitud.',
      },
      {
        title: 'Suprimido',
        text: 'La dirección se añade a tu lista de supresión.',
      },
      {
        title: 'Respetado',
        text: 'Ninguna campaña vuelve a escribirle.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Hace 247Meetings que mi email en frío cumpla la ley?',
      answer: 'Gestiona la parte técnica: bajas, cabeceras de desuscripción y datos del pie. Las leyes que se aplican dependen de dónde estáis tú y tus leads, así que consúltalo con tu asesor jurídico.',
    },
    {
      question: '¿Puedo importar una lista de supresión existente?',
      answer: 'Sí. Añade direcciones y dominios a tu lista de supresión y se aplicarán a todas las campañas.',
    },
    {
      question: '¿Puedo bloquear una empresa entera?',
      answer: 'Sí. Usa *@dominio para suprimir todas las direcciones de un dominio, por ejemplo tus clientes actuales o competidores.',
    },
    {
      question: '¿La supresión se comparte entre campañas?',
      answer: 'Sí. Hay una sola lista de supresión para tu organización, y todas las campañas la respetan.',
    },
  ],
  cta: {
    title: 'Respeta cada «no», automáticamente',
    description: 'Mira cómo funcionan la supresión y las bajas en la demo.',
  },
}
