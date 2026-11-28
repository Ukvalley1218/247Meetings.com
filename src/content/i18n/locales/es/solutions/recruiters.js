// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Prospección con IA para reclutadores | 247Meetings',
    description: 'Contacta con candidatos y responsables de contratación con emails personales, haz seguimiento automáticamente y agenda llamadas de cribado e introducción directamente en tu calendario.',
  },
  hero: {
    eyebrow: 'Para reclutadores',
    description: 'El reclutamiento se basa en dos tipos de contacto: candidatos para los puestos que cubres y clientes que podrían contratar. Nova escribe a ambos con el tono adecuado, hace seguimiento y agenda las llamadas en tu calendario.',
    pains: [
      'Demasiados puestos, muy pocas horas',
      'Candidatos que responden y luego desaparecen',
      'El desarrollo de negocio siempre va el último',
    ],
  },
  beforeAfter: {
    title: 'Cubrir puestos y captar clientes a la vez',
    description: 'Cuando la oficina está llena, el desarrollo de negocio se detiene. Con Nova, ambos se ejecutan cada día.',
    before: {
      title: 'La prospección de reclutamiento hoy',
      points: [
        'Mensajes a candidatos copiados y retocados a mano',
        'Seguimientos olvidados al llegar nuevos puestos',
        'Llamadas de cribado programadas en varios emails',
        'Contacto con clientes apretado en las tardes de los viernes',
      ],
    },
    after: {
      title: 'Prospección de reclutamiento con Nova',
      points: [
        'Emails personales por candidato y por persona de cliente',
        'Seguimientos enviados hasta que respondan',
        'Llamadas de cribado reservadas directamente en tu calendario',
        'Campañas para clientes funcionando junto a las de candidatos',
      ],
    },
  },
  workflows: {
    title: 'Cuatro flujos de trabajo que los reclutadores delegan en Nova',
    description: 'Qué activa cada uno, qué hace Nova y qué se queda contigo.',
    items: [
      {
        title: 'Contacto con candidatos por puesto',
        text: 'Crea una persona por puesto, y Nova escribe a cada candidato sobre lo que hace.',
        steps: [
          {
            who: 'trigger',
            text: 'Importas candidatos para un puesto nuevo',
          },
          {
            who: 'nova',
            text: 'Escribe un primer email personal sobre el puesto',
          },
          {
            who: 'you',
            text: 'Aprueba los primeros emails al principio',
          },
        ],
      },
      {
        title: 'Agenda llamadas de cribado',
        text: 'Los candidatos interesados reciben horarios para hablar en el mismo hilo.',
        steps: [
          {
            who: 'trigger',
            text: 'Un candidato responde con interés',
          },
          {
            who: 'nova',
            text: 'Ofrece huecos y agenda una llamada de Google Meet',
          },
          {
            who: 'you',
            text: 'Realiza la llamada de cribado',
          },
        ],
      },
      {
        title: 'Mantén en marcha el desarrollo de negocio',
        text: 'Una campaña aparte llega a los responsables de contratación de las empresas objetivo.',
        steps: [
          {
            who: 'trigger',
            text: 'Una campaña para clientes está activa',
          },
          {
            who: 'nova',
            text: 'Envía, hace seguimiento y responde a las respuestas',
          },
          {
            who: 'you',
            text: 'Atiende las llamadas de presentación que agenda',
          },
        ],
      },
      {
        title: 'Respeta cada «no me interesa»',
        text: 'A los candidatos que dicen que no no se les vuelve a escribir nunca.',
        steps: [
          {
            who: 'trigger',
            text: 'Un candidato se da de baja',
          },
          {
            who: 'nova',
            text: 'Lo suprime de todas las campañas',
          },
          {
            who: 'you',
            text: 'Nada que registrar a mano',
          },
        ],
      },
    ],
  },
  recommended: [
    'icp-personas',
    'auto-booking',
    'compliance-suppression',
  ],
  quote: {
    text: 'Nova me agenda las llamadas de cribado mientras estoy en entrevistas, y nuestra campaña para clientes por fin se ejecuta cada semana en lugar de cuando encuentro tiempo.',
    name: 'Aisha Mensah',
    role: 'Socia, Fernhill & Co',
  },
  faqs: [
    {
      question: '¿Puedo hacer prospección a candidatos y a clientes a la vez?',
      answer: 'Sí. Usa personas y campañas separadas para candidatos y para clientes. Cada una se escribe con su propio tono.',
    },
    {
      question: '¿Está permitido enviar emails en frío a candidatos?',
      answer: 'Las normas dependen de dónde estáis tú y tus candidatos. 247Meetings gestiona las bajas, los enlaces de desuscripción y la supresión, pero consulta las normas locales con tu asesor jurídico.',
    },
    {
      question: '¿Puedo importar candidatos desde mi ATS?',
      answer: 'Exporta un CSV desde tu ATS y usa el asistente de importación. Verifica las direcciones y aplica tu lista de supresión.',
    },
    {
      question: '¿Qué pasa si un candidato quiere una llamada telefónica?',
      answer: 'Las peticiones de llamada se te pasan en lugar de recibir una respuesta automática.',
    },
  ],
  cta: {
    title: 'Dedica tu tiempo a las colocaciones, no a los seguimientos',
    description: 'Mira las campañas de candidatos y de clientes lado a lado en una demo.',
  },
}
