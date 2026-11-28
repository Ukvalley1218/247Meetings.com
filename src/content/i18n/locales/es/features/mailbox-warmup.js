// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Calentamiento de buzones y programas de aumento gradual | 247Meetings',
    description: 'Las curvas de aumento suben el límite diario de cada buzón con el tiempo, con estados de salud y pausa automática, para proteger tu reputación de remitente.',
  },
  hero: {
    description: 'Un buzón nuevo que envía cientos de correos el primer día parece spam. Nova sube el límite de cada buzón siguiendo una curva, vigila su salud y lo pausa si algo sale mal.',
  },
  problem: {
    title: 'La reputación de envío se gana poco a poco',
    description: 'Los proveedores de correo confían en los buzones que aumentan su volumen de forma gradual y reciben interacciones por el camino.',
    before: {
      title: 'Sin aumento gradual',
      points: [
        'Volumen completo desde el primer día',
        'Un mismo límite para todos los buzones, nuevos o antiguos',
        'Los problemas se detectan después del daño',
        'La salud de los buzones se controla en una hoja de cálculo',
      ],
    },
    after: {
      title: 'Con programas de aumento gradual',
      points: [
        'Límites diarios que crecen según una curva',
        'Un límite por buzón',
        'Buzones pausados automáticamente cuando se comportan mal',
        'Estados de salud visibles de un vistazo',
      ],
    },
  },
  benefitsTitle: 'Aumenta el volumen sin aumentar el riesgo',
  benefits: [
    {
      eyebrow: 'Curvas',
      title: 'Plantillas de aumento gradual',
      text: 'Elige una curva de aumento para cada buzón. Su límite diario sube paso a paso durante las semanas, y las campañas nunca envían por encima de él.',
      bullets: [
        'Plantillas de aumento gradual',
        'Límite diario por buzón',
        'Las campañas respetan el límite',
      ],
    },
    {
      eyebrow: 'Salud',
      title: 'Conoce el estado de cada buzón',
      text: 'Cada buzón muestra si está aumentando, sano o pausado. Las comprobaciones de DNS y de listas negras se hacen sobre el dominio de envío que hay detrás.',
      bullets: [
        'Estados de aumento, sano y pausado',
        'Comprobaciones de DNS',
        'Comprobaciones de listas negras',
      ],
      link: {
        label: 'Más sobre las medidas de protección de entregabilidad',
      },
    },
    {
      eyebrow: 'Pausa automática',
      title: 'Pausado antes de que empeore',
      text: 'Si la tasa de rebotes o de quejas de un buzón se dispara, se pausa automáticamente y se abre un incidente, mientras tus otros buzones siguen enviando.',
      bullets: [
        'Pausa automática por buzón',
        'Incidente con cronología',
        'Otros buzones sin cambios',
      ],
      link: {
        label: 'Más sobre incidentes y freno automático',
      },
    },
  ],
  steps: {
    title: 'Un buzón nuevo, semana a semana',
    items: [
      {
        title: 'Conectar',
        text: 'Elegir una curva',
      },
      {
        title: 'Aumentar',
        text: 'Volumen completo',
      },
      {
        title: 'Añade el buzón desde tu Google Workspace.',
        text: 'Elige una plantilla de aumento gradual.',
      },
      {
        title: 'El límite diario sube paso a paso.',
        text: 'El buzón alcanza su volumen objetivo.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Es esto una red de calentamiento que intercambia correos entre usuarios?',
      answer: 'No. Nova aumenta gradualmente tu volumen real de envío. No intercambia correos falsos con otros buzones.',
    },
    {
      question: '¿Cuánto dura un aumento gradual?',
      answer: 'Depende de la curva que elijas. Suelen ser varias semanas antes de que un buzón nuevo envíe a volumen completo.',
    },
    {
      question: '¿Puede enviar un buzón mientras está en aumento?',
      answer: 'Sí, hasta su límite diario. Las campañas pueden usarlo desde el primer día con el volumen más bajo.',
    },
    {
      question: '¿Qué debo hacer antes de conectar un dominio nuevo?',
      answer: 'Configura los registros SPF, DKIM y DMARC. Nuestro comprobador gratuito de entregabilidad muestra lo que falta.',
    },
  ],
  cta: {
    title: 'Aumenta bien desde el principio',
    description: 'Mira un programa de aumento para tus buzones en la demo.',
  },
}
