// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Cold email para empresas fintech | 247Meetings',
    description:
      'Outbound para fintech: correos cuidadosos y sin afirmaciones arriesgadas para responsables financieros, revisión antes del envío y reuniones agendadas directamente en los calendarios de tu equipo comercial.',
  },
  hero: {
    eyebrow: 'Para fintech',
    title: 'Outbound para fintech, con afirmaciones que puedes respaldar',
    description:
      'Los compradores financieros son escépticos y las afirmaciones reguladas requieren cuidado. Nova escribe correos claros a responsables financieros, y los niveles de aprobación permiten a tu equipo revisar cada palabra antes del envío.',
    pains: ['Cada afirmación necesita revisión de cumplimiento', 'Los CFO ignoran el marketing exagerado', 'Ciclos de compra largos con varias personas'],
  },
  personas: {
    title: 'Dos compradores a los que podría dirigirse una empresa fintech',
    description: 'Personas de ejemplo para una empresa que vende software de operaciones financieras.',
    items: [
      {
        title: 'Director financiero',
        company: 'Fintech o scale-up, entre 50 y 500 empleados',
        pain: 'Un cierre de mes lento y aprobaciones que se persiguen por correo.',
        tone: 'Directo y centrado en las cifras. Sin exageraciones ni humo.',
        angle: 'Días ahorrados al cierre de mes, explicados con concreción.',
      },
      {
        title: 'Controller financiero',
        company: 'Empresa mediana que se prepara para una auditoría',
        pain: 'La preparación de la auditoría depende de hojas de cálculo y de la memoria.',
        tone: 'Preciso y cuidadoso. La exactitud importa más que el entusiasmo.',
        angle: 'Un registro de auditoría limpio para cada aprobación.',
      },
    ],
  },
  thread: {
    title: 'Un hilo de ejemplo para fintech',
    description: 'Escrito por Nova para la persona Director financiero y aprobado en el Nivel de autonomía 1. Los nombres son ficticios.',
    subject: 'Cierre de mes en una fintech de 200 personas',
    email: {
      from: 'Sam en Closeflow',
      to: 'Dana R., directora financiera',
      body: [
        'Hola Dana,',
        'La mayoría de equipos financieros de tu tamaño siguen persiguiendo aprobaciones por correo en la última semana del mes. Closeflow reúne todas las firmas en una sola cola con un registro de auditoría completo.',
        '¿Merece la pena echarle un vistazo de 20 minutos la semana que viene?',
        'Sam',
      ],
    },
    reply: { from: 'Dana R.', body: 'Parece relevante. ¿Podemos hablar la semana que viene? Nuestro controller también debería unirse.' },
    nova: {
      from: 'Sam en Closeflow',
      body: ['Encantado, Dana. Estos horarios le van bien a Sam la semana que viene (tu zona horaria), y puedes añadir a tu controller a la invitación:'],
      slots: ['Mar 10:00', 'Mié 14:30', 'Jue 11:00'],
      close: 'Elige uno y te envío una invitación de Google Meet.',
    },
    outcome: 'Clasificado como Interesado · reunión reservada el mar 10:00 con Sam · enlace de Google Meet enviado',
    notes: [
      { title: 'Sin promesas', text: 'Describe lo que hace el producto, sin ahorros ni rentabilidades garantizados.' },
      { title: 'Revisado primero', text: 'En el Nivel 1, el equipo aprobó el correo antes de enviarlo.' },
      { title: 'Gestiona el grupo de compra', text: 'Nova facilitó añadir al controller a la invitación.' },
      { title: 'Lenguaje claro', text: 'Los responsables financieros confían en los datos concretos, no en los adjetivos.' },
    ],
  },
  plays: {
    title: 'Tres jugadas que funcionan en fintech',
    items: [
      { title: 'Revisa todo al principio', text: 'Lanza las campañas nuevas en el Nivel 1 para que cumplimiento pueda aprobar cada correo.' },
      { title: 'Temas a evitar, por escrito', text: 'Incluye en la persona las afirmaciones y frases prohibidas, para que Nova nunca las use.' },
      { title: 'Varios interlocutores', text: 'Llega al responsable financiero y al controller con personas y campañas separadas.' },
    ],
  },
  compliance: {
    title: 'Notas de cumplimiento para la prospección fintech',
    points: [
      'Evita promesas sobre rentabilidad, ahorros o resultados regulatorios; describe lo que hace el producto.',
      'Algunos países tienen normas de promoción financiera que se aplican a los mensajes de marketing. Consulta con tu equipo de cumplimiento.',
      'No des a entender que un regulador aprueba o respalda el producto.',
      'Usa el Nivel de autonomía 1 para que cada correo pueda revisarse antes de enviarse.',
    ],
    note: 'Información general, no asesoramiento legal ni regulatorio.',
  },
  faqs: [
    { question: '¿Puede nuestro equipo de cumplimiento aprobar cada correo?', answer: 'Sí. En el Nivel de autonomía 1, cada correo espera en la cola de aprobación, y los motivos de rechazo mejoran los borradores posteriores.' },
    { question: '¿Podemos impedir que Nova use ciertas palabras?', answer: 'Sí. Enumera en cada persona los temas y frases que hay que evitar, y Nova los respeta.' },
    { question: '¿Nuestros datos se mantienen separados?', answer: 'Sí. Tu espacio de trabajo, tus buzones y tus leads pertenecen solo a tu organización. Consulta nuestra página de seguridad para más detalles.' },
  ],
  cta: { title: 'Outbound que tu equipo de cumplimiento puede aprobar', description: 'Mira en una demo el flujo de aprobación para una prospección regulada.' },
}
