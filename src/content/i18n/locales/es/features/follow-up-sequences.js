// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Correos de seguimiento automáticos que se detienen al recibir respuesta | 247Meetings',
    description: 'Secuencias incluidas y personalizadas con tiempos por paso. Los seguimientos se agrupan bajo el primer correo y se detienen en cuanto alguien responde.',
  },
  hero: {
    description: 'La mayoría de las reuniones salen de un seguimiento, no del primer correo. Nova envía cada paso a tiempo, en el mismo hilo, y se detiene en el segundo en que un contacto responde.',
  },
  problem: {
    title: 'En el seguimiento se gana o se pierde la prospección',
    description: 'El seguimiento manual es lo primero que se cae cuando la semana se complica. Un seguimiento automático que ignora las respuestas es aún peor.',
    before: {
      title: 'El seguimiento hoy',
      points: [
        'Pasos enviados con días de retraso, o saltados',
        'Asuntos nuevos que rompen el hilo',
        'Contactos que ya respondieron reciben el siguiente paso',
        'Cada vendedor lo hace con tiempos distintos',
      ],
    },
    after: {
      title: 'El seguimiento con Nova',
      points: [
        'Cada paso sale a tiempo',
        'El asunto “Re:” exacto mantiene un solo hilo',
        'La secuencia se detiene en cuanto alguien responde',
        'Un mismo estándar de tiempos para todo el equipo',
      ],
    },
  },
  benefitsTitle: 'Seguimientos que saben cuándo parar',
  benefits: [
    {
      eyebrow: 'Secuencias',
      title: 'Incluidas o propias',
      text: 'Parte de un método de secuencia incluido o crea el tuyo con el número de pasos y los días entre ellos. Cada paso se escribe desde cero según su lugar en la conversación.',
      bullets: [
        'Métodos de secuencia incluidos',
        'Pasos y tiempos personalizados',
        'Cada paso conoce los anteriores',
      ],
    },
    {
      eyebrow: 'Se detiene al responder',
      title: 'Una respuesta termina la secuencia',
      text: 'Cuando un contacto responde, los pasos restantes se cancelan y la respuesta pasa a la gestión de respuestas de Nova. Las respuestas de fuera de la oficina también se gestionan, para que no hagas seguimiento a una bandeja vacía.',
      bullets: [
        'Pasos restantes cancelados al responder',
        'Detección de fuera de la oficina',
        'La respuesta se contesta, no se ignora',
      ],
      link: {
        label: 'Más sobre la gestión de respuestas',
      },
    },
    {
      eyebrow: 'Tiempos',
      title: 'Enviado cuando la gente lee el correo',
      text: 'Cada paso sale entre semana entre las 9:00 y las 17:00 en la zona horaria del contacto, con un poco de espacio aleatorio para que los envíos no lleguen en ráfagas robóticas.',
      bullets: [
        'Horario laboral local del contacto',
        'Espacio natural entre envíos',
        'Dentro del límite diario de cada buzón',
      ],
      link: {
        label: 'Más sobre el creador de campañas',
      },
    },
  ],
  steps: {
    title: 'Cómo funciona una secuencia',
    items: [
      {
        title: 'Primer correo',
        text: 'Enviado en el horario laboral del contacto.',
      },
      {
        title: 'Espera',
        text: 'El intervalo que definas, en días.',
      },
      {
        title: 'Seguimiento',
        text: 'Mismo hilo, nuevo enfoque, solo si no hay respuesta.',
      },
      {
        title: 'Detener o terminar',
        text: 'Termina al recibir respuesta o tras el último paso.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Cuántos seguimientos debe tener una secuencia?',
      answer: 'La mayoría de los equipos usa de dos a cuatro seguimientos en dos o tres semanas. Las secuencias incluidas empiezan ahí, y puedes ajustarlas.',
    },
    {
      question: '¿Los seguimientos se quedan en el mismo hilo?',
      answer: 'Sí. Los seguimientos mantienen el asunto original exacto con “Re:”, así que el contacto ve una sola conversación.',
    },
    {
      question: '¿Y si el contacto está fuera de la oficina?',
      answer: 'Las respuestas de fuera de la oficina se reconocen y se gestionan aparte, para retomar el contacto cuando vuelva.',
    },
    {
      question: '¿Distintas campañas pueden usar distintas secuencias?',
      answer: 'Sí. Cada campaña elige su propia secuencia y sus tiempos.',
    },
  ],
  cta: {
    title: 'No vuelvas a olvidar un seguimiento',
    description: 'Mira una secuencia completa en marcha, y cómo se detiene, en la demo.',
  },
}
