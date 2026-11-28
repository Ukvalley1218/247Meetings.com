// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Importa, asigna y verifica leads de email en frío | 247Meetings',
    description: 'Importación de CSV en tres pasos: sube el archivo, asigna las columnas con puntuaciones de confianza y verifica. Solo llegan a tus campañas los leads limpios y no suprimidos.',
  },
  hero: {
    description: 'Sube un CSV, revisa la asignación de columnas que sugiere Nova y observa cómo el embudo de verificación elimina las direcciones erróneas y suprimidas antes de enviar un solo correo.',
  },
  problem: {
    title: 'Las listas malas queman buenos dominios',
    description: 'Cada dirección inválida que rebota cuenta contra tu reputación de envío. Limpiar una lista debe hacerse antes del primer envío, no después.',
    before: {
      title: 'Importar leads a mano',
      points: [
        'Columnas mal asignadas, así que los nombres caen en el campo equivocado',
        'Erratas y direcciones inactivas que se envían directamente',
        'Personas que se dieron de baja reciben otra vez el correo',
        'Nadie sabe cuántas filas eran utilizables',
      ],
    },
    after: {
      title: 'Importar con 247Meetings',
      points: [
        'Asignación sugerida con una puntuación de confianza por columna',
        'Direcciones no válidas o no entregables filtradas',
        'Correos y dominios suprimidos eliminados automáticamente',
        'Un embudo muestra exactamente qué ha pasado',
      ],
    },
  },
  benefitsTitle: 'Leads limpios en tres pasos',
  benefits: [
    {
      eyebrow: 'Asignar',
      title: 'Una asignación de columnas en la que puedes confiar',
      text: 'Nova sugiere cómo se corresponde cada columna de tu archivo con los campos del lead, con una puntuación de confianza. Las coincidencias de baja confianza se marcan para que las revises.',
      bullets: [
        'Asignación sugerida por columna',
        'Puntuaciones de confianza',
        'Coincidencias de baja confianza marcadas',
      ],
    },
    {
      eyebrow: 'Verificar',
      title: 'Un embudo, no una caja negra',
      text: 'Tras la asignación, los leads pasan por la verificación: formato válido, entregabilidad y tu lista de supresión. Ves cuántas filas superan cada etapa.',
      bullets: [
        'Comprobaciones de formato y entregabilidad',
        'Lista de supresión aplicada',
        'Recuentos en cada etapa',
      ],
      link: {
        label: 'Más sobre cumplimiento y supresión',
      },
    },
    {
      eyebrow: 'Usar',
      title: 'Listas listas para las campañas',
      text: 'Los leads importados se guardan como listas de leads a las que puedes dirigirte desde el creador de campañas. Los proveedores de datos de leads, como Apollo y ZoomInfo, están en el catálogo, y la obtención directa llegará pronto.',
      bullets: [
        'Listas de leads reutilizables',
        'Dirigir listas por persona',
        'Obtención desde proveedores próximamente',
      ],
      link: {
        label: 'Más sobre el creador de campañas',
      },
    },
  ],
  steps: {
    title: 'El asistente de importación',
    items: [
      {
        title: 'Subir',
        text: 'Asignar',
      },
      {
        title: 'Verificar',
        text: 'Guardar',
      },
      {
        title: 'Sube una exportación CSV de cualquier herramienta.',
        text: 'Confirma la asignación de columnas sugerida.',
      },
      {
        title: 'Se eliminan las direcciones erróneas y suprimidas.',
        text: 'Usa la lista en cualquier campaña.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Qué formatos de archivo puedo importar?',
      answer: 'Archivos CSV. La mayoría de los CRM y herramientas de datos de leads pueden exportar a CSV.',
    },
    {
      question: '¿Qué pasa con los leads que no superan la verificación?',
      answer: 'Se mantienen fuera de tus campañas. El embudo muestra cuántos se eliminaron en cada etapa.',
    },
    {
      question: '¿Puedo traer leads directamente de Apollo o ZoomInfo?',
      answer: 'Proveedores como Apollo, ZoomInfo, Lusha, Hunter, Clearbit, Cognism y Seamless están en el catálogo. La obtención directa llegará pronto; por ahora, exporta un CSV e impórtalo.',
    },
    {
      question: '¿Se volverá a importar a alguien que se dio de baja?',
      answer: 'No. Las importaciones comprueban tu lista de supresión, incluidos los dominios bloqueados completos, y omiten esos contactos.',
    },
  ],
  cta: {
    title: 'Trae tu lista a la demo',
    description: 'La importaremos contigo y te mostraremos qué supera la verificación.',
  },
}
