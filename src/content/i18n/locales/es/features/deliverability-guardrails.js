// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Protección de la entregabilidad del correo, integrada | 247Meetings',
    description: 'Un freno automático para toda la organización según la tasa de rebotes y quejas, pausa automática de buzones, revisión de DNS y listas negras, y listas de exclusión protegen tu dominio.',
  },
  hero: {
    description: 'Nova envía desde tu dominio real, así que está hecho para protegerlo. Las protecciones vigilan cada buzón y detienen el envío automáticamente antes de que un mal día se convierta en una mala reputación.',
  },
  problem: {
    title: 'Una mala semana puede deshacer un año de reputación',
    description: 'La mayoría de los equipos descubre un problema de entregabilidad cuando dejan de llegar respuestas. Para entonces, el daño ya está hecho.',
    before: {
      title: 'La entregabilidad hoy',
      points: [
        'Picos de rebotes detectados días después',
        'Un registro DNS roto pasa desapercibido',
        'Los buzones nuevos envían a todo volumen',
        'Nadie se hace cargo del problema cuando ocurre',
      ],
    },
    after: {
      title: 'Con protecciones integradas',
      points: [
        'El envío se pausa cuando las tasas superan tus límites',
        'Revisión de SPF, DKIM, DMARC y registros de seguimiento',
        'Los buzones nuevos se calientan poco a poco',
        'Cada problema abre un incidente',
      ],
    },
  },
  benefitsTitle: 'Protección que funciona sola',
  benefits: [
    {
      eyebrow: 'Calentamiento',
      title: 'Los buzones nuevos empiezan despacio',
      text: 'Cada buzón sigue una curva de calentamiento con un límite diario que crece durante semanas. Los buzones con problemas se pausan solos.',
      bullets: [
        'Curvas de calentamiento por buzón',
        'Límites diarios',
        'Pausa automática del buzón',
      ],
      link: {
        label: 'Más sobre el calentamiento de buzones',
      },
    },
    {
      eyebrow: 'Freno automático',
      title: 'Un freno de emergencia para toda tu organización',
      text: 'Define límites para las tasas de rebotes y quejas. Si se superan, el envío se detiene en toda la organización, se abre un incidente y se avisa a tu equipo.',
      bullets: [
        'Límite de tasa de rebotes',
        'Límite de tasa de quejas',
        'Incidente abierto automáticamente',
      ],
      link: {
        label: 'Más sobre incidentes y freno automático',
      },
    },
    {
      eyebrow: 'Higiene',
      title: 'Nunca escribas dos veces a la persona equivocada',
      text: 'Las bajas, las cancelaciones de suscripción y los rebotes duros van a una lista de exclusión que respeta cada campaña. Bloquea dominios completos con *@domain.',
      bullets: [
        'Exclusión de correos y dominios',
        'Detección de bajas en las respuestas',
        'Se aplica a todas las campañas',
      ],
      link: {
        label: 'Más sobre cumplimiento y exclusión',
      },
    },
  ],
  steps: {
    title: 'Cómo se protege tu dominio',
    items: [
      {
        title: 'Revisar',
        text: 'Se revisan los registros DNS y las listas negras.',
      },
      {
        title: 'Calentar',
        text: 'Los buzones nuevos aumentan el volumen poco a poco.',
      },
      {
        title: 'Vigilar',
        text: 'Se siguen las tasas de rebotes y quejas.',
      },
      {
        title: 'Frenar',
        text: 'El envío se pausa si se superan los límites.',
      },
      {
        title: 'Recuperar',
        text: 'Un incidente guía la solución y luego se reanuda el envío.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Garantizan llegar a la bandeja de entrada?',
      answer: 'Nadie puede garantizarlo honestamente. Lo que hacemos es mantener volúmenes razonables, revisar tu configuración y detener el envío rápido cuando algo no va bien.',
    },
    {
      question: '¿Qué registros DNS se revisan?',
      answer: 'SPF, DKIM y DMARC de tu dominio de envío, más el CNAME de tu dominio de seguimiento personalizado.',
    },
    {
      question: '¿Qué pasa cuando se activa el freno automático?',
      answer: 'El envío se pausa en toda tu organización y se abre un incidente con una cronología. Una vez resuelta la causa, un administrador libera el freno.',
    },
    {
      question: '¿Puedo definir mis propios límites?',
      answer: 'Sí. Los umbrales de rebotes y quejas son ajustes que tú controlas.',
    },
  ],
  cta: {
    title: 'Protege tu dominio desde el primer día',
    description: 'Revisaremos tu configuración de DNS en vivo durante la demo.',
  },
}
