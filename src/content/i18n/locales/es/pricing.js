// DRAFT translation by Claude — needs native-speaker review before launch.
export const pricingIntro = {
  title: 'Precios simples que crecen con las reuniones, no con los usuarios',
  description: 'Todos los planes incluyen el ciclo completo: redacción, seguimientos, gestión de respuestas y agendamiento.',
  annualNote: 'Ahorra cerca de un 20 % con la facturación anual',
}

export const plans = [
  {
    pitch: 'Para fundadores que prueban la prospección.',
    cta: { label: 'Empezar gratis' },
    features: ['1 buzón de envío', 'Redacción y seguimientos con IA', 'Clasificación de respuestas', 'Agendamiento automático en Google Calendar', 'Protecciones de entregabilidad'],
  },
  {
    pitch: 'Para equipos de ventas pequeños.',
    cta: { label: 'Empezar gratis' },
    features: ['Hasta 5 buzones de envío', 'Todo lo de Starter', 'Reparto de agenda entre vendedores', 'Los cuatro niveles de autonomía', 'Roles de equipo e invitaciones'],
  },
  {
    pitch: 'Para equipos de SDR y agencias.',
    cta: { label: 'Empezar gratis' },
    features: ['Hasta 15 buzones de envío', 'Todo lo de Growth', 'Varios espacios de trabajo', 'Informes anuales', 'Soporte prioritario'],
  },
  {
    pitch: 'Para equipos grandes con revisiones de seguridad.',
    cta: { label: 'Contactar con ventas' },
    features: ['Volumen de buzones a medida', 'Todo lo de Scale', '2FA obligatorio y roles personalizados', 'Apoyo en revisiones de seguridad', 'Onboarding dedicado'],
  },
]

export const featureMatrix = [
  {
    group: 'Envío',
    rows: [
      { label: 'Buzones de envío', values: ['1', 'Hasta 5', 'Hasta 15', 'A medida'] },
      { label: 'Redacción de correos con IA' },
      { label: 'Secuencias de seguimiento' },
      { label: 'Ventanas de envío en hora local' },
    ],
  },
  {
    group: 'Respuestas y agendamiento',
    rows: [
      { label: 'Clasificación de respuestas (9 tipos)' },
      { label: 'Agendamiento automático con enlace de Meet' },
      { label: 'Reparto de agenda' },
      { label: 'Seguimiento de ausencias' },
    ],
  },
  {
    group: 'Control y seguridad',
    rows: [
      { label: 'Niveles de autonomía', values: ['Niveles 1–2', 'Niveles 1–4', 'Niveles 1–4', 'Niveles 1–4'] },
      { label: 'Freno automático y revisión de DNS' },
      { label: 'Roles de equipo e invitaciones' },
      { label: '2FA obligatorio' },
    ],
  },
]

export const pricingPage = {
  meta: {
    title: 'Precios | 247Meetings',
    description: 'Planes que crecen con los buzones de envío, no con los usuarios. Todos incluyen redacción, seguimientos, gestión de respuestas y agendamiento.',
  },
  breadcrumb: 'Precios',
  plansHeading: 'Planes',
  slider: {
    question: '¿Cuántos buzones de envío necesitas?',
    bestFit: 'Mejor opción:',
    customSuffix: ', con volumen de buzones a medida',
    ariaOne: '{count} buzón: plan {plan}',
    ariaMany: '{count} buzones: plan {plan}',
  },
  billing: { label: 'Periodo de facturación', monthly: 'Mensual', annual: 'Anual' },
  includedTitle: 'Incluido en todos los planes',
  included: ['Redacción y seguimientos', 'Cada respuesta gestionada', 'Reuniones agendadas', 'Protecciones de entregabilidad'],
  card: {
    recommended: 'Recomendado',
    perMonth: '/ mes',
    custom: 'A medida',
    billedYearly: ', facturado anualmente',
    fitsOne: 'Ideal para tu {count} buzón',
    fitsMany: 'Ideal para tus {count} buzones',
    perMailbox: '≈ ${price} por buzón / mes',
  },
  matrix: {
    eyebrow: 'Compara planes',
    title: 'Todo lo que incluye cada plan',
    swipe: 'Desliza la tabla hacia el lado para ver todos los planes →',
    caption: 'Comparación de funciones entre planes',
    feature: 'Función',
    included: 'Incluido',
    notIncluded: 'No incluido',
  },
  enterprise: {
    title: 'Empresas y agencias',
    text: 'Volumen de buzones a medida, 2FA obligatorio, roles personalizados y ayuda con tu revisión de seguridad.',
    cta: 'Contactar con ventas',
  },
  roi: {
    title: 'Calcula tu retorno',
    text: 'Compara el coste por reunión con el de contratar un SDR usando tus propios números.',
    cta: 'Abrir la calculadora de ROI',
  },
  faqTitle: 'Preguntas sobre precios',
}
