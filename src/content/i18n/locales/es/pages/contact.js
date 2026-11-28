// DRAFT translation by Claude — needs native-speaker review before launch.
export const contactPage = {
  meta: {
    title: 'Contacto | 247Meetings',
    description: '¿Preguntas sobre 247Meetings, seguridad, alianzas o prensa? Envíanos un mensaje.',
  },
  breadcrumb: 'Contacto',
  title: 'Habla con nosotros',
  description: '¿Preguntas sobre el producto, la seguridad o alianzas? Envía un mensaje y te responderá una persona.',
  shortcuts: [
    {
      title: '¿Quieres ver el producto?',
      text: 'Mejor reserva una demo de 30 minutos.',
      link: 'Reservar una demo',
    },
    {
      title: '¿Revisión de seguridad?',
      text: 'Empieza por nuestro resumen de seguridad.',
      link: 'Leer sobre seguridad',
    },
    {
      title: '¿Ya eres cliente?',
      text: 'Las guías de configuración están en la documentación.',
      link: 'Abrir la documentación',
    },
  ],
  form: {
    name: 'Nombre',
    email: 'Correo electrónico',
    topic: 'Tema',
    topics: [
      'Pregunta comercial',
      'Soporte del producto',
      'Alianzas',
      'Seguridad y cumplimiento',
      'Prensa',
      'Otra cosa',
    ],
    message: 'Mensaje',
    privacyNote: 'Solo usamos tus datos para responderte. Consulta nuestra',
    privacy: 'política de privacidad',
    submit: 'Enviar mensaje',
    sending: 'Enviando…',
    error: 'No pudimos enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo.',
  },
}
