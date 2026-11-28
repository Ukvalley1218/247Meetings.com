// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Seguimiento de emails en tu propio dominio personalizado | 247Meetings',
    description: 'Registra aperturas, clics y bajas a través de un dominio de seguimiento que tú controlas, con seguimiento de aperturas y clics que puedes desactivar por campaña.',
  },
  hero: {
    description: 'Mira aperturas, clics y bajas sin compartir un dominio de seguimiento con desconocidos. El seguimiento funciona en un subdominio tuyo, y tú eliges qué registrar en cada campaña.',
  },
  problem: {
    title: 'Los dominios de seguimiento compartidos comparten su reputación',
    description: 'Muchas herramientas envían los enlaces de seguimiento de todos los clientes por el mismo dominio. Si alguien lo abusa, tus emails lo pagan.',
    before: {
      title: 'Seguimiento habitual',
      points: [
        'Enlaces reescritos a un dominio compartido',
        'Seguimiento siempre activo, lo quieras o no',
        'Las tasas de apertura tratadas como el objetivo',
        'Las bajas contadas en una herramienta aparte',
      ],
    },
    after: {
      title: 'Seguimiento con 247Meetings',
      points: [
        'Enlaces y píxeles en tu propio subdominio',
        'Seguimiento de aperturas y clics activable por campaña',
        'Las respuestas y las reuniones tratadas como el objetivo',
        'Las bajas contadas junto a aperturas y clics',
      ],
    },
  },
  benefitsTitle: 'Mide lo que importa, a tu manera',
  benefits: [
    {
      eyebrow: 'Tu dominio',
      title: 'Un subdominio de seguimiento que tú controlas',
      text: 'Apunta un CNAME como track.tuempresa.com a 247Meetings. Nova comprueba el registro por ti, junto con tu SPF, DKIM y DMARC.',
      bullets: [
        'CNAME de seguimiento personalizado',
        'Comprobado con tus registros DNS',
        'Sin dominio de seguimiento compartido',
      ],
      link: {
        label: 'Más sobre medidas de protección de entregabilidad',
      },
    },
    {
      eyebrow: 'Señales',
      title: 'Aperturas, clics y bajas',
      text: 'Un píxel de apertura y una redirección de enlaces registran la interacción por campaña. Úsalos como pistas, y juzga las campañas por respuestas y reuniones.',
      bullets: [
        'Píxel de apertura',
        'Redirección de clics',
        'Seguimiento de bajas',
      ],
      link: {
        label: 'Más sobre analítica',
      },
    },
    {
      eyebrow: 'Privacidad',
      title: 'Desactiva el seguimiento',
      text: 'Algunos equipos prefieren no registrar las aperturas. Activa o desactiva el seguimiento de aperturas y clics en cada campaña. Los enlaces de baja siguen activos en cualquier caso.',
      bullets: [
        'Interruptores por campaña',
        'Menos elementos de seguimiento cuando está desactivado',
        'Baja siempre activa',
      ],
      link: {
        label: 'Más sobre cumplimiento y supresión',
      },
    },
  ],
  steps: {
    title: 'Configurar el seguimiento',
    items: [
      {
        title: 'Añade un CNAME',
        text: 'Crea track.tuempresa.com en tu DNS.',
      },
      {
        title: 'Verifica',
        text: 'Nova comprueba el registro.',
      },
      {
        title: 'Elige',
        text: 'Activa o desactiva el seguimiento de aperturas y clics por campaña.',
      },
      {
        title: 'Mide',
        text: 'Consulta los resultados en el panel.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Son fiables las tasas de apertura?',
      answer: 'No del todo. Algunos buzones cargan las imágenes automáticamente y otros las bloquean. Tómalas como una señal aproximada y céntrate en respuestas y reuniones.',
    },
    {
      question: '¿Necesito un dominio de seguimiento personalizado?',
      answer: 'Es muy recomendable si registras aperturas o clics, para que tus emails nunca compartan dominio de seguimiento con nadie más.',
    },
    {
      question: '¿Puedo enviar sin ningún seguimiento?',
      answer: 'Sí. Desactiva el seguimiento de aperturas y clics de una campaña. El enlace de baja se mantiene.',
    },
    {
      question: '¿Afecta el seguimiento a la entregabilidad?',
      answer: 'Los enlaces y píxeles reescritos pueden afectarla, sobre todo en dominios compartidos. Usar tu propio dominio, o desactivar el seguimiento, reduce ese riesgo.',
    },
  ],
  cta: {
    title: 'Haz seguimiento a tu manera',
    description: 'Configura tu dominio de seguimiento con nosotros en la demo.',
  },
}
