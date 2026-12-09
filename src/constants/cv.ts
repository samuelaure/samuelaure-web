/**
 * Contenido de /cv/. Sacado de los CV en PDF vigentes (public/cv/): no añadas
 * aquí cifras o logros que no estén en esos documentos.
 */
export const CV = {
  path: '/cv/',
  name: 'Samuel Aure',
  headline: 'Ingeniero de software backend y full stack',
  stackLine: 'NestJS · Node.js · TypeScript · IA generativa',
  meta: {
    title: 'Samuel Aure · Ingeniero de software backend y full stack | CV',
    description:
      'Ingeniero de software con más de 6 años llevando sistemas a producción: NestJS, Node.js, TypeScript, PostgreSQL, Docker y CI/CD en AWS, GCP y Hetzner. CV en español, inglés e italiano.',
  },
  summary: [
    'Más de 6 años llevando software a producción. Trabajo principalmente con NestJS, Node.js y TypeScript: APIs, servicios, colas (BullMQ/Redis) y PostgreSQL, desplegados con Docker y CI/CD (GitHub Actions) en AWS, GCP o servidores propios (Hetzner + Traefik).',
    'Cuando el proyecto lo pide, también entrego frontend en Angular o React e integro IA generativa: RAG, embeddings con pgvector, llamadas a herramientas y salidas estructuradas. Uso agentes de IA a diario en mi flujo de desarrollo, con revisión humana y tests como red de seguridad.',
  ],
  availability:
    'Abierto a un puesto backend o full stack, en remoto (España, Europa o internacional) o en la zona de Alicante.',

  downloads: {
    title: 'Descargar CV (PDF)',
    profiles: [
      {
        name: 'Backend',
        detail: 'NestJS · Node.js · TypeScript',
        files: [
          {
            lang: 'ES',
            label: 'Español',
            href: '/cv/Samuel_Aure_CV_Backend_ES.pdf',
          },
          {
            lang: 'EN',
            label: 'English',
            href: '/cv/Samuel_Aure_CV_Backend_EN.pdf',
          },
          {
            lang: 'IT',
            label: 'Italiano',
            href: '/cv/Samuel_Aure_CV_Backend_IT.pdf',
          },
        ],
      },
      {
        name: 'Full Stack + IA',
        detail: 'Angular · React · LLM y RAG',
        files: [
          {
            lang: 'ES',
            label: 'Español',
            href: '/cv/Samuel_Aure_CV_FullStack_IA_ES.pdf',
          },
          {
            lang: 'EN',
            label: 'English',
            href: '/cv/Samuel_Aure_CV_FullStack_IA_EN.pdf',
          },
          {
            lang: 'IT',
            label: 'Italiano',
            href: '/cv/Samuel_Aure_CV_FullStack_IA_IT.pdf',
          },
        ],
      },
    ],
  },

  experience: [
    {
      role: 'Ingeniero de Software y Fundador',
      company: 'naŭ',
      period: 'jun. 2023 – actualidad',
      place: 'Remoto (Europa)',
      points: [
        'Mi agencia de ingeniería: diseño, construyo y mantengo software a medida y sistemas con IA para empresas y despachos profesionales, hoy con foco en despachos de abogados. Entre los clientes, BAUHAUS Deutschland.',
        'Backend en NestJS/Node.js/TypeScript sobre PostgreSQL y Redis (BullMQ), con autenticación e integraciones externas, y CI/CD selectivo en GitHub Actions que solo construye y despliega lo que cambia en cada merge.',
        'Integración de LLM en aplicaciones: RAG con fragmentación de documentos, embeddings e indexación en pgvector, búsqueda por similitud, llamadas a herramientas y salidas estructuradas.',
      ],
      stack:
        'TypeScript · NestJS · Node.js · PostgreSQL · Redis · BullMQ · Next.js · Docker · Traefik · Hetzner · GitHub Actions',
    },
    {
      role: 'Ingeniero de Software',
      company: 'BAUHAUS (cliente de naŭ)',
      period: 'ago. 2023 – ene. 2024',
      place: 'Remoto (Alemania)',
      points: [
        'Migración de un sistema heredado en Symfony a arquitectura serverless en GCP con NestJS, y del portal frontend de Typo3 a Angular (con i18n).',
        'Contenedores con Docker e integración y despliegue continuos (CI/CD).',
      ],
      stack:
        'TypeScript · NestJS · Angular · GCP · PostgreSQL · Symfony · Docker',
    },
    {
      role: 'Ingeniero de Software Backend',
      company: 'Kinderheldin',
      period: 'abr. 2022 – may. 2023',
      place: 'Remoto (Alemania)',
      points: [
        'Backend (NestJS/Node.js/PostgreSQL/AWS) de una plataforma de clases en directo: automaticé planificación, programación, reprogramación, cancelaciones y notificaciones, que antes hacían a mano 2 o 3 personas.',
        'Integración con la API de Zoom para crear salas virtuales automáticamente.',
      ],
      stack:
        'TypeScript · NestJS · PostgreSQL · AWS · Express.js · Prisma · React',
    },
    {
      role: 'Desarrollador Full Stack y Director de Proyectos',
      company: 'MacroData Digital',
      period: 'sep. 2019 – abr. 2022',
      place: 'Remoto (Chile)',
      points: [
        'Liderazgo técnico para unas 18 pymes: sistemas a medida, eCommerce y sitios corporativos, coordinando equipos y proyectos.',
        'Backend y web con Node.js/Express y PHP (Laravel, Symfony) sobre PostgreSQL y MySQL.',
      ],
      stack:
        'TypeScript · Express.js · PHP · Laravel · Symfony · PostgreSQL · MySQL',
    },
  ],

  skills: [
    {
      group: 'Backend',
      items:
        'NestJS, Node.js, TypeScript, APIs REST, autenticación, arquitecturas distribuidas, pruebas automatizadas (Jest, TDD)',
    },
    {
      group: 'IA generativa',
      items:
        'LLM, RAG, embeddings, pgvector, búsqueda por similitud, llamadas a herramientas, salidas estructuradas',
    },
    { group: 'Datos y colas', items: 'PostgreSQL, Redis, BullMQ, MySQL' },
    { group: 'Frontend', items: 'Angular (v18+), React, Next.js' },
    {
      group: 'Cloud y DevOps',
      items: 'AWS, GCP, Hetzner, Docker, Traefik, CI/CD (GitHub Actions), Git',
    },
    {
      group: 'Formación',
      items: 'Ciencias de la Computación y Kubernetes (en curso)',
    },
  ],

  languages: [
    { name: 'Español', level: 'nativo' },
    { name: 'Inglés', level: 'nivel nativo' },
    { name: 'Italiano', level: 'profesional' },
  ],

  contact: {
    email: 'samuelaure@gmail.com',
    github: 'https://github.com/samuelaure',
    linkedin: 'https://www.linkedin.com/in/samuelaure',
  },
};
