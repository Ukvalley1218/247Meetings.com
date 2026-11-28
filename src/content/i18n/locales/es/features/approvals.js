// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cola de aprobación de emails para prospección con IA | 247Meetings',
    description: 'Revisa los emails escritos por la IA antes de que se envíen. Aprueba, edita o rechaza con un clic, aprueba en lote y enseña a Nova con cada rechazo.',
  },
  hero: {
    description: 'Mientras generas confianza en Nova, los borradores esperan en una sola cola. Aprueba, edita o rechaza cada uno con un clic, o aprueba una persona entera de golpe. Cada motivo de rechazo mejora el siguiente borrador.',
  },
  problem: {
    title: 'Confiar en la IA con tu dominio exige pruebas',
    description: 'Entregar la prospección a una IA desde el primer día es un salto. Revisar borradores uno a uno en un documento compartido no es un proceso.',
    before: {
      title: 'Revisar borradores hoy',
      points: [
        'Borradores en documentos, hojas de cálculo e hilos de chat',
        'Comentarios que se dan una vez y se pierden',
        'Ningún registro de quién aprobó qué',
        'Todo o nada: totalmente manual o totalmente automático',
      ],
    },
    after: {
      title: 'Con la cola de aprobación',
      points: [
        'Todos los borradores pendientes en un solo lugar',
        'Los motivos de rechazo alimentan los borradores siguientes',
        'Cada aprobación registrada',
        'Revisas menos a medida que sube tu nivel de autonomía',
      ],
    },
  },
  benefitsTitle: 'Revisa rápido, y luego revisa menos',
  benefits: [
    {
      eyebrow: 'Editar',
      title: 'Corrige un borrador y luego apruébalo',
      text: 'Cambia una palabra o un párrafo entero antes de aprobar. La versión editada es la que se envía, en el mismo hilo.',
      bullets: [
        'Edición en línea',
        'Aprueba la versión editada',
        'Hilo y asunto intactos',
      ],
      link: {
        label: 'Más sobre redacción de emails con IA',
      },
    },
    {
      eyebrow: 'Enseñar',
      title: 'Los rechazos son retroalimentación',
      text: 'Rechaza un borrador con un motivo, como «demasiado insistente» o «producto equivocado». Nova usa esos motivos al escribir los siguientes borradores.',
      bullets: [
        'Rechazar con un motivo',
        'Los motivos dan forma a los borradores posteriores',
        'Menos rechazos con el tiempo',
      ],
    },
    {
      eyebrow: 'Escalar',
      title: 'Aprueba en lote, o no aprueba nada',
      text: 'Aprueba en lote una persona entera cuando los borradores tengan buen aspecto. Cuando estés listo, sube el nivel de autonomía para que necesiten menos de tu revisión.',
      bullets: [
        'Aprobación en lote por persona',
        'El nivel 1 revisa todo',
        'El nivel 2 revisa solo los primeros emails',
      ],
      link: {
        label: 'Más sobre niveles de autonomía',
      },
    },
  ],
  steps: {
    title: 'Cómo funcionan las aprobaciones',
    items: [
      {
        title: 'Nova redacta',
        text: 'Los borradores que necesitan revisión entran en la cola.',
      },
      {
        title: 'Tú revisas',
        text: 'Aprueba, edita o rechaza con un motivo.',
      },
      {
        title: 'Nova envía',
        text: 'Los emails aprobados se envían en el horario laboral del lead.',
      },
      {
        title: 'Nova aprende',
        text: 'Las ediciones y los motivos mejoran los borradores futuros.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Qué emails pasan por la cola de aprobación?',
      answer: 'Depende de tu nivel de autonomía. El nivel 1 pone en cola todos los emails, el nivel 2 solo los primeros, el nivel 3 solo los borradores fuera de las plantillas aprobadas, y el nivel 4 ninguno.',
    },
    {
      question: '¿Qué pasa con un borrador rechazado?',
      answer: 'No se envía. Nova escribe uno nuevo usando tu motivo de rechazo.',
    },
    {
      question: '¿Pueden aprobar borradores varias personas?',
      answer: 'Sí. Cualquiera cuyo rol permita aprobar puede trabajar la cola.',
    },
    {
      question: '¿Recibiré recordatorios de borradores pendientes?',
      answer: 'Los recordatorios de aprobación y las alertas de SLA están en la hoja de ruta. Por ahora, los borradores pendientes se muestran en la cola.',
    },
  ],
  cta: {
    title: 'Mantén el control mientras Nova aprende',
    description: 'Mira la cola de aprobación en acción en una demo de 30 minutos.',
  },
}
