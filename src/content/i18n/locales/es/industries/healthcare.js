// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold email para proveedores sanitarios, sin datos de pacientes | 247Meetings',
    description:
      'Outbound B2B para empresas que venden a organizaciones sanitarias: ningún dato de pacientes en la prospección, cada correo revisable y reuniones agendadas automáticamente.',
  },
  hero: {
    eyebrow: 'Para sanidad',
    title: 'Outbound a organizaciones sanitarias, hecho con cuidado',
    description:
      'Vender a clínicas, hospitales y proveedores de cuidados significa compradores ocupados y normas estrictas. Nova escribe correos B2B respetuosos a responsables operativos, nunca utiliza información de pacientes y te permite revisar cada mensaje.',
    pains: ['Compradores sepultados por prioridades clínicas', 'Normas estrictas sobre datos y afirmaciones', 'Filtros de acceso y aprobaciones largas'],
  },
  personas: {
    title: 'Dos compradores a los que podría dirigirse un proveedor sanitario',
    description: 'Personas de ejemplo para una empresa que vende software de citas a clínicas. Solo roles empresariales, nunca pacientes.',
    items: [
      {
        title: 'Responsable de centro',
        company: 'Grupo de clínicas ambulatorias con varias sedes',
        pain: 'Citas perdidas y horas del personal perdidas en gestionar citas por teléfono.',
        tone: 'Respetuoso y breve. Les interrumpen todo el día.',
        angle: 'Menos ausencias y menos tiempo al teléfono, en términos operativos.',
      },
      {
        title: 'Director de Operaciones',
        company: 'Proveedor de cuidados regional, entre 5 y 20 centros',
        pain: 'Procesos inconsistentes entre sedes y poca visibilidad.',
        tone: 'Medido y factual. Evita afirmaciones clínicas.',
        angle: 'Un único proceso coherente en todas las sedes.',
      },
    ],
  },
  thread: {
    title: 'Un hilo de ejemplo para sanidad',
    description: 'Escrito por Nova para la persona Responsable de centro. No se utiliza información de pacientes. Los nombres son ficticios.',
    subject: 'Menos citas perdidas en todas tus clínicas',
    email: {
      from: 'Nina en Tendrix',
      to: 'James O., responsable de centro',
      body: [
        'Hola James,',
        'Los grupos de clínicas con varias sedes suelen perder horas cada semana reprogramando por teléfono. Tendrix permite a los pacientes confirmar o cambiar sus citas por sí mismos, y ofrece a tu equipo una visión única de todas las sedes.',
        '¿Te resultaría útil una presentación de 20 minutos?',
        'Nina',
      ],
    },
    reply: { from: 'James O.', body: 'Sí, reprogramar es un quebradero de cabeza constante. Las primeras horas de la mañana me van mejor.' },
    nova: {
      from: 'Nina en Tendrix',
      body: ['Gracias, James. Estos son algunos horarios de primera hora (tu zona horaria):'],
      slots: ['Mar 08:00', 'Mié 08:30', 'Vie 08:00'],
      close: 'Elige uno y te envío una invitación de Google Meet.',
    },
    outcome: 'Clasificado como Interesado · reunión reservada el mié 08:30 con Nina · enlace de Google Meet enviado',
    notes: [
      { title: 'Sin datos de pacientes', text: 'El correo habla de operaciones, nunca de personas concretas ni de información de salud.' },
      { title: 'Sin afirmaciones clínicas', text: 'Describe la gestión de citas, no resultados de salud.' },
      { title: 'Atiende las preferencias', text: 'James pidió primera hora, así que Nova propuso horarios temprano.' },
      { title: 'Revisable', text: 'Los equipos sanitarios suelen trabajar en el Nivel 1 para que cada correo se apruebe.' },
    ],
  },
  plays: {
    title: 'Tres jugadas que funcionan en sanidad',
    items: [
      { title: 'Dirígete a roles operativos', text: 'Escribe a responsables de centro y de operaciones, no a clínicos en mitad de su turno.' },
      { title: 'Revisa antes de enviar', text: 'Usa las aprobaciones del Nivel 1 para que tu equipo revise cada mensaje.' },
      { title: 'Respeta los tiempos', text: 'Pospón las respuestas tipo “después de nuestra inspección” y vuelve cuando las cosas se calmen.' },
    ],
  },
  compliance: {
    title: 'Notas de cumplimiento para la prospección sanitaria',
    points: [
      'Nunca incluyas información de salud protegida (PHI) ni datos de pacientes en la prospección ni en las listas de leads.',
      'Escribe a contactos profesionales solo en su función profesional; no envíes correos a pacientes.',
      'Evita afirmaciones clínicas o de resultados salvo que tu equipo regulatorio las haya aprobado.',
      'Normas como HIPAA en Estados Unidos se aplican a los datos de pacientes; mantenlos fuera de tus herramientas de ventas por completo.',
    ],
    note: 'Información general, no asesoramiento legal ni regulatorio.',
  },
  faqs: [
    { question: '¿Puede acabar información de pacientes en los correos?', answer: 'Solo si está en tu lista de leads o en tu persona, así que mantenla fuera. Importa solo contactos profesionales y usa la revisión del Nivel 1 para comprobar cada correo.' },
    { question: '¿Podemos revisar cada correo antes de que se envíe?', answer: 'Sí. El Nivel de autonomía 1 retiene cada correo hasta su aprobación.' },
    { question: '¿Puede Nova evitar afirmaciones médicas?', answer: 'Sí. Añade “sin afirmaciones clínicas ni de resultados” a los temas a evitar de la persona.' },
  ],
  cta: { title: 'Prospección cuidadosa para el mercado sanitario', description: 'Mira en una demo de 30 minutos el flujo de revisión y las salvaguardas.' },
}
