// DRAFT translation by Claude — needs native-speaker review before launch.
export const changelogPage = {
  meta: {
    title: 'Novedades: lo nuevo en 247Meetings',
    description: 'Nuevas funciones, mejoras y correcciones de 247Meetings y Nova, versión por versión.',
  },
  hero: {
    title: 'Novedades',
    description: 'Nuevas funciones, mejoras y correcciones, versión por versión. Suscríbete para enterarte de las grandes.',
  },
  types: {
    new: { label: 'Nuevo' },
    improved: { label: 'Mejorado' },
    fixed: { label: 'Corregido' },
  },
  releases: [
    {
      date: 'Fecha de ejemplo',
      title: 'Modos de enrutamiento de reuniones',
      summary: 'Más control sobre quién recibe cada reunión.',
      changes: [
        { text: 'Modos de enrutamiento ponderado y por disponibilidad más próxima.' },
        { text: 'Límites semanales de reuniones por cerrador.' },
        { text: 'La reserva vuelve a comprobar el calendario justo antes de confirmar.' },
      ],
    },
    {
      date: 'Fecha de ejemplo',
      title: 'Gestión de respuestas más inteligente',
      summary: 'Nova ahora reconoce las respuestas reenviadas y continúa con el nuevo contacto.',
      changes: [
        { text: 'Las respuestas reenviadas continúan la conversación con el nuevo contacto.' },
        { text: 'Las respuestas automáticas de ausencia se reanudan tras la fecha de regreso.' },
        { text: 'Reclasificar una respuesta ejecuta la nueva acción de inmediato.' },
      ],
    },
    {
      date: 'Fecha de ejemplo',
      title: 'Seguridad del equipo',
      summary: 'Más protección para cada inicio de sesión.',
      changes: [
        { text: 'Autenticación de dos factores con apps de autenticación y códigos de respaldo.' },
        { text: 'Matriz de permisos por roles más clara.' },
      ],
    },
    {
      date: 'Fecha de ejemplo',
      title: 'Salvaguardas de entregabilidad',
      summary: 'Protección automática para tu dominio de envío.',
      changes: [
        { text: 'Freno automático de toda la organización ante tasas de rebote y quejas.' },
        { text: 'Incidencias con cronología, reconocimiento y resolución.' },
        { text: 'Las comprobaciones DNS ahora incluyen tu dominio de seguimiento.' },
      ],
    },
  ],
  upcoming: {
    title: 'Próximamente',
    items: ['Sincronización de envío al CRM para HubSpot, Salesforce y Pipedrive', 'Servidor MCP para asistentes de IA (acceso anticipado)', 'Sincronización de cancelaciones de reuniones en el calendario', 'Obtención directa de leads desde proveedores de datos'],
  },
  cta: { title: 'Mira lo último en acción', description: 'Reserva una demo de 30 minutos de la versión actual.' },
  labels: {
    home: 'Inicio',
    changelog: 'Novedades',
  },
}
