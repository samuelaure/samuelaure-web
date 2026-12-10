/**
 * Contenido de /nau/, la web de naŭ (antes en 9nau.com, dominio vencido).
 * Textos sacados de src/constants/cv.ts y content.ts: no añadas aquí cifras
 * o logros que no estén respaldados en esos documentos.
 */
export const NAU = {
  path: '/nau/',
  name: 'naŭ',
  eyebrow: 'Consultora de ingeniería de software',
  headline: 'Software a medida, automatización e IA aplicada a negocios.',
  lead: 'naŭ es mi consultora de ingeniería: diseño, construyo y mantengo software a medida y sistemas con IA para empresas y despachos profesionales. La dirijo yo, Samuel Aure, como ingeniero de software y fundador.',
  meta: {
    title: 'naŭ · Consultora de ingeniería de software | Samuel Aure',
    description:
      'naŭ diseña, construye y mantiene software a medida y sistemas con IA para empresas y despachos profesionales: backend NestJS/Node.js/TypeScript, automatización e IA aplicada.',
  },
  services: {
    title: 'Servicios',
    items: [
      {
        title: 'Backend y APIs',
        text: 'NestJS, Node.js y TypeScript sobre PostgreSQL y Redis (BullMQ), con autenticación e integraciones externas, desplegado con Docker y CI/CD en AWS, GCP o servidores propios.',
      },
      {
        title: 'Automatización de procesos',
        text: 'Captación y seguimiento de consultas, atención automatizada, reservas y cobros: lo que hoy se hace a mano, convertido en un sistema que funciona solo.',
      },
      {
        title: 'IA aplicada a negocios',
        text: 'Integración de LLM en aplicaciones: RAG con fragmentación de documentos, embeddings e indexación en pgvector, búsqueda por similitud, llamadas a herramientas y salidas estructuradas.',
      },
      {
        title: 'Migraciones y modernización',
        text: 'Salir de sistemas heredados o de plataformas caras o que atan, hacia infraestructura propia y arquitecturas mantenibles.',
      },
    ],
  },
  caseStudy: {
    title: 'Caso: BAUHAUS Deutschland',
    period: 'ago. 2023 – ene. 2024 · Remoto (Alemania)',
    points: [
      'Migración de un sistema heredado en Symfony a arquitectura serverless en GCP con NestJS.',
      'Migración del portal frontend de Typo3 a Angular (con i18n).',
      'Contenedores con Docker e integración y despliegue continuos (CI/CD).',
    ],
    stack:
      'TypeScript · NestJS · Angular · GCP · PostgreSQL · Symfony · Docker',
  },
  process: {
    title: 'Cómo trabajamos juntos',
    steps: [
      'Primero miro cómo funciona hoy tu negocio: procesos, herramientas y datos, sin suposiciones.',
      'Diseño la solución completa y acordamos alcance, prioridades y entregas.',
      'Construyo, despliego y me quedo hasta verlo funcionando; después, mantenimiento y mejoras.',
    ],
  },
  contact: {
    title: 'Contacto',
    text: 'Cuéntame qué necesitas y te respondo personalmente.',
    email: 'samuelaure@gmail.com',
  },
};
