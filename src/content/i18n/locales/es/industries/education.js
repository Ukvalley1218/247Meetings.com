// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold email para edtech y proveedores educativos | 247Meetings',
    description:
      'Outbound para colegios, institutos y universidades: correos respetuosos a responsables educativos, seguimiento según las fechas del curso y reuniones agendadas automáticamente.',
  },
  hero: {
    eyebrow: 'Para educación',
    title: 'Outbound para colegios, institutos y universidades',
    description:
      'Los compradores del ámbito educativo trabajan según las fechas del curso y los ciclos presupuestarios. Nova escribe correos respetuosos a responsables de colegios y universidades, hace seguimiento en el momento adecuado del año y agenda llamadas cuando de verdad pueden atenderlas.',
    pains: ['Ventanas de compra ligadas al curso académico', 'Muchos responsables en cada decisión', 'Personal ocupado con poco tiempo para proveedores'],
  },
  personas: {
    title: 'Dos compradores a los que podría dirigirse un proveedor educativo',
    description: 'Personas de ejemplo para una empresa que vende software de planificación de clases. Solo personal, nunca alumnos.',
    items: [
      {
        title: 'Jefe de Docencia y Aprendizaje',
        company: 'Instituto de secundaria o grupo de centros',
        pain: 'Los docentes pasan las tardes planificando y con tareas administrativas.',
        tone: 'Cercano y respetuoso con el tiempo de los docentes.',
        angle: 'Horas recuperadas cada semana para los docentes.',
      },
      {
        title: 'Director de Aprendizaje Digital',
        company: 'Instituto de formación superior o universidad',
        pain: 'Demasiadas herramientas y poca adopción.',
        tone: 'Medido y orientado a la evidencia.',
        angle: 'Menos herramientas y mejor adopción, con un plan piloto claro.',
      },
    ],
  },
  thread: {
    title: 'Un hilo de ejemplo para educación',
    description: 'Escrito por Nova para la persona Jefe de Docencia y Aprendizaje. Los nombres son ficticios.',
    subject: 'Tiempo de planificación para tus docentes el próximo trimestre',
    email: {
      from: 'Owen en Lessonvine',
      to: 'Grace T., Jefa de Docencia y Aprendizaje',
      body: [
        'Hola Grace,',
        'Muchos centros están buscando cómo devolver tiempo de planificación a sus docentes antes del próximo trimestre. Lessonvine ayuda a los departamentos a compartir y adaptar planes de clase en un solo lugar.',
        '¿Te resultaría útil una llamada breve antes de que acabe el trimestre?',
        'Owen',
      ],
    },
    reply: { from: 'Grace T.', body: 'Sí, pero no hasta que terminen los exámenes. La primera semana de vacaciones me iría bien.' },
    nova: {
      from: 'Owen en Lessonvine',
      body: ['Entendido, Grace. Estos son algunos horarios de la primera semana de vacaciones (tu zona horaria):'],
      slots: ['Lun 10:00', 'Mar 13:30', 'Mié 11:00'],
      close: 'Elige uno y te envío una invitación de Google Meet.',
    },
    outcome: 'Clasificado como Interesado · reunión reservada el mar 13:30 con Owen · enlace de Google Meet enviado',
    notes: [
      { title: 'Encaja con el curso', text: 'Está programado en torno al próximo trimestre, cuando se toman las decisiones.' },
      { title: 'Respeta los exámenes', text: 'Grace pidió después de los exámenes, así que Nova propuso esa semana.' },
      { title: 'Beneficio para el docente', text: 'Tiempo recuperado para los docentes, no funciones de software.' },
      { title: 'Sin datos de alumnos', text: 'En ningún lugar aparece información sobre alumnos concretos.' },
    ],
  },
  plays: {
    title: 'Tres jugadas que funcionan en educación',
    items: [
      { title: 'Planifica según las fechas del curso', text: 'Lanza campañas antes de las ventanas de presupuesto y planificación; pospón las respuestas durante los exámenes.' },
      { title: 'Llega a todo el grupo', text: 'Personas separadas para docencia, informática y finanzas dentro de la misma institución.' },
      { title: 'Ofrece un piloto', text: 'Haz que la primera petición sea un piloto pequeño, más fácil de aprobar.' },
    ],
  },
  compliance: {
    title: 'Notas de cumplimiento para la prospección educativa',
    points: [
      'Escribe al personal solo en sus direcciones de trabajo; nunca contactes a alumnos.',
      'Mantén los datos de alumnos fuera de tus listas de prospección. Leyes como FERPA en Estados Unidos protegen los expedientes de los estudiantes.',
      'Las instituciones públicas pueden tener normas de contratación; no des a entender que una compra puede saltárselas.',
      'Cada correo incluye un enlace para darse de baja y tu dirección postal.',
    ],
    note: 'Información general, no asesoramiento legal.',
  },
  faqs: [
    { question: '¿Pueden las campañas seguir el calendario académico?', answer: 'Sí. Lanza y pausa campañas según las fechas del curso, y las respuestas pospuestas se retoman más adelante.' },
    { question: '¿Podemos contactar a varias personas de un mismo centro?', answer: 'Sí, con personas separadas para cada cargo, para que cada correo encaje con quien lo lee.' },
    { question: '¿Se usa algún dato de alumnos?', answer: 'No. Importa solo contactos del personal y mantén la información de los alumnos fuera de 247Meetings.' },
  ],
  cta: { title: 'Llega a los compradores educativos en el momento adecuado', description: 'Mira a Nova escribir para un proveedor educativo en una demo.' },
}
