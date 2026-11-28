// DRAFT translation by Claude — needs native-speaker review before launch.
export default {
  meta: {
    title: 'Pipeline y control para directores comerciales | 247Meetings',
    description: 'Un flujo más estable de reuniones agendadas, con niveles de autonomía que deciden cuánto hace la IA por su cuenta y un panel de cada acción que realiza.',
  },
  hero: {
    eyebrow: 'Para directores comerciales',
    description: 'Necesitas reuniones en el calendario cada semana, y necesitas saber cómo llegaron ahí. Nova ejecuta el outbound de la misma forma cada día, y los niveles de autonomía te permiten decidir exactamente cuánto hace sin que una persona lo revise.',
    pains: [
      'El pipeline oscila de una semana a otra',
      'Ninguna visibilidad de lo que enviaron realmente los comerciales',
      'Preocupación por la IA en el dominio de la empresa',
    ],
  },
  beforeAfter: {
    title: 'Una consistencia que puedes gestionar',
    description: 'El outbound se vuelve irregular cuando depende de quién tuvo una semana ocupada. Un sistema hace el mismo trabajo cada día.',
    before: {
      title: 'El outbound hoy',
      points: [
        'La actividad depende de la semana de cada comercial',
        'La disciplina en los seguimientos varía según la persona',
        'Los informes se quedan en aperturas y clics',
        'Las herramientas de IA son todo o nada',
      ],
    },
    after: {
      title: 'Outbound con Nova',
      points: [
        'La misma cadencia, cada día, para cada lead',
        'Seguimientos siempre enviados, siempre detenidos al recibir respuesta',
        'Reuniones agendadas como cifra principal',
        'Cuatro niveles de autonomía que controlas tú',
      ],
    },
  },
  workflows: {
    title: 'Cuatro flujos de trabajo en los que confían los directores comerciales',
    description: 'Qué activa cada uno, qué hace Nova y qué se queda contigo.',
    items: [
      {
        title: 'Implanta la IA a tu ritmo',
        text: 'Empieza revisando cada email y cede más a medida que lleguen los resultados.',
        steps: [
          {
            who: 'trigger',
            text: 'Una nueva campaña se lanza en el nivel 1',
          },
          {
            who: 'nova',
            text: 'Redacta cada email para revisión',
          },
          {
            who: 'you',
            text: 'Sube el nivel cuando los borradores sean constantemente correctos',
          },
        ],
      },
      {
        title: 'Reparte las reuniones con justicia',
        text: 'Las reuniones llegan al comercial adecuado, sin que nadie se sature.',
        steps: [
          {
            who: 'trigger',
            text: 'Un lead acepta una hora',
          },
          {
            who: 'nova',
            text: 'Enruta según tus reglas y límites semanales',
          },
          {
            who: 'you',
            text: 'Ajusta los pesos cuando cambie el equipo',
          },
        ],
      },
      {
        title: 'Revisa la semana en minutos',
        text: 'Un panel para envíos, respuestas y reuniones, por campaña y por comercial.',
        steps: [
          {
            who: 'trigger',
            text: 'Tu revisión semanal del pipeline',
          },
          {
            who: 'nova',
            text: 'Tiene cada acción registrada en el feed de actividad',
          },
          {
            who: 'you',
            text: 'Compara campañas por reuniones agendadas',
          },
        ],
      },
      {
        title: 'Protege la marca',
        text: 'Las medidas de protección detienen los problemas antes de que lleguen a los clientes o al dominio.',
        steps: [
          {
            who: 'trigger',
            text: 'Una amenaza legal o un pico de rebotes',
          },
          {
            who: 'nova',
            text: 'Pasa el hilo a una persona o aplica el freno automático',
          },
          {
            who: 'you',
            text: 'Revisa el incidente y decide los siguientes pasos',
          },
        ],
      },
    ],
  },
  recommended: [
    'autonomy-levels',
    'analytics',
    'calendar-routing',
  ],
  quote: {
    text: 'Lo que me convenció fue el control. Empezamos revisando cada email, y ahora veo exactamente lo que hizo Nova cada día y lo que agendó.',
    name: 'Maya Chen',
    role: 'Directora comercial, Northfield Analytics',
  },
  faqs: [
    {
      question: '¿Podéis garantizar un número de reuniones?',
      answer: 'No, y nadie puede hacerlo con honestidad. Los resultados dependen de tu oferta, tu lista y tu mercado. Lo que Nova garantiza es la consistencia: cada seguimiento enviado y cada respuesta gestionada.',
    },
    {
      question: '¿Cómo mantengo el control sobre lo que dice la IA?',
      answer: 'Con los niveles de autonomía, las personas que definen el tono y los temas que hay que evitar, y la cola de aprobación. Las respuestas delicadas siempre pasan a una persona.',
    },
    {
      question: '¿Quién puede cambiar el nivel de autonomía?',
      answer: 'Solo las personas cuyo rol lo permite, normalmente propietarios y administradores.',
    },
    {
      question: '¿Se informa al CRM?',
      answer: 'Puedes conectar HubSpot, Salesforce o Pipedrive hoy. Enviar reuniones y actividad al CRM llegará pronto.',
    },
  ],
  cta: {
    title: 'Más pipeline, con los controles que necesitas',
    description: 'Mira el panel y los niveles de autonomía en una demo de 30 minutos.',
  },
}
