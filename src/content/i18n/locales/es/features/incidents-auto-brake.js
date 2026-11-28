// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Alertas de envío y freno automático | 247Meetings',
    description: 'Cuando las tasas de rebotes o quejas superan tus límites, el envío se detiene y se abre un incidente con una cronología. Reconócelo, corrígelo y ciérralo.',
  },
  hero: {
    description: 'Los problemas de envío no deberían esperar a que alguien los note. Cuando se supera un límite, Nova detiene el envío, abre un incidente con una cronología y avisa a tu equipo.',
  },
  problem: {
    title: 'Los fallos silenciosos son los más caros',
    description: 'Un pico de rebotes el lunes que nadie ve hasta el viernes puede costar semanas de reputación.',
    before: {
      title: 'Problemas hoy',
      points: [
        'Los picos se descubren días después en un informe',
        'El envío sigue mientras las cosas empeoran',
        'No queda registro de lo que pasó ni de quién lo arregló',
        'El mismo problema vuelve al mes siguiente',
      ],
    },
    after: {
      title: 'Con incidentes y freno automático',
      points: [
        'Límites comprobados de forma continua',
        'El envío se detiene en cuanto se superan',
        'Una cronología de lo sucedido y de quién actuó',
        'Reconocer y cerrar, con un registro conservado',
      ],
    },
  },
  benefitsTitle: 'Primero detener, luego corregir',
  benefits: [
    {
      eyebrow: 'Vigilancia',
      title: 'Límites que defines, revisados todo el tiempo',
      text: 'Las tasas de rebotes y de quejas se controlan frente a los umbrales que elijas. Las comprobaciones de DNS y de listas negras se ejecutan en paralelo.',
      bullets: [
        'Umbral de tasa de rebotes',
        'Umbral de tasa de quejas',
        'Comprobaciones de DNS y listas negras',
      ],
      link: {
        label: 'Más sobre las medidas de protección de entregabilidad',
      },
    },
    {
      eyebrow: 'Freno',
      title: 'Un buzón o toda la organización',
      text: 'Un buzón que se comporta mal se pausa por sí solo. Si las tasas superan el límite de toda la organización, el freno automático detiene todo el envío hasta que un administrador lo libere.',
      bullets: [
        'Pausa automática del buzón',
        'Freno automático de la organización',
        'Liberación por administrador',
      ],
      link: {
        label: 'Más sobre el calentamiento de buzones',
      },
    },
    {
      eyebrow: 'Resolver',
      title: 'Un registro claro de cada incidente',
      text: 'Cada incidente tiene una cronología: qué lo activó, qué se pausó, quién lo reconoció y cómo se resolvió.',
      bullets: [
        'Cronología del incidente',
        'Reconocer y cerrar',
        'Visible en el feed de actividad',
      ],
    },
  ],
  steps: {
    title: 'La vida de un incidente',
    items: [
      {
        title: 'Activación',
        text: 'Una tasa supera tu límite.',
      },
      {
        title: 'Pausa',
        text: 'El buzón o la organización deja de enviar.',
      },
      {
        title: 'Apertura',
        text: 'Se crea un incidente y se avisa al equipo.',
      },
      {
        title: 'Reconocimiento',
        text: 'Alguien asume la responsabilidad.',
      },
      {
        title: 'Cierre',
        text: 'Se corrige la causa y el envío se reanuda.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Qué activa un incidente?',
      answer: 'Superar tus umbrales de rebotes o quejas, pausar un buzón y los problemas detectados por las comprobaciones de DNS o de listas negras.',
    },
    {
      question: '¿Quién puede liberar el freno automático?',
      answer: 'Los administradores. El freno permanece activo hasta que alguien con ese permiso lo libere.',
    },
    {
      question: '¿Un incidente en un buzón detiene todo?',
      answer: 'No. Un buzón se pausa por sí solo. Solo los límites de toda la organización detienen todo el envío.',
    },
    {
      question: '¿Puedo ver incidentes pasados?',
      answer: 'Sí. Los incidentes resueltos conservan su cronología, así que puedes detectar patrones.',
    },
  ],
  cta: {
    title: 'Detecta los problemas antes de que te cuesten',
    description: 'Mira cómo funcionan los incidentes y el freno automático en una demo.',
  },
}
