export const CONTENT = {
    name: 'Samuel Aure',
    tagline: 'Arquitecto Empresarial',
    calendarUrl: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1p4YYCo_TqFGYdd8ErLihTi3Oxv24bhUaEwOTeID-dGiOiIgGklxr4Xa3sETAWpBOKkg3XYM2L?gv=true',
    linkedinUrl: 'https://www.linkedin.com/in/samuelaure',

    // Debe coincidir con <title> y <meta name="description"> de index.html
    // (lo comprueba src/constants/content.test.ts).
    meta: {
        title: 'Samuel Aure | Arquitecto Empresarial para despachos profesionales',
        description: 'Investigo cómo funcionan por dentro los despachos profesionales, empezando por los de abogados, y diseño el sistema para que capten, atiendan y cobren sin depender de una sola persona.'
    },

    // Llamada principal: participar en la investigación (LinkedIn).
    // Llamada secundaria: la llamada de 20 minutos de siempre (calendarUrl).
    ctaPrimary: {
        label: 'Participa en la investigación',
        note: 'Es una sola pregunta por LinkedIn. Responderla lleva 1 minuto.'
    },
    ctaSecondary: {
        label: 'Diagnóstico del sistema de captación',
        note: 'Una llamada de 20 minutos, sin compromiso.'
    },

    hero: {
        eyebrow: 'Arquitecto Empresarial · Despachos profesionales',
        headline: 'Investigo cómo funcionan por dentro los despachos profesionales.',
        lead: 'Empezando por los de abogados: cómo consiguen clientes, cuántas consultas se convierten en encargos y dónde pierden tiempo y dinero. Con esos datos diseño el sistema para que tu despacho capte, atienda y cobre sin depender de una sola persona.'
    },

    info: {
        problem: {
            title: 'La mayoría de los despachos no tienen un problema de esfuerzo.',
            highlight: 'Tienen un problema de estructura.',
            description: 'Las consultas llegan por teléfono, por email, por WhatsApp y por recomendación, y pocas veces alguien sabe cuántas terminan en encargo. Las herramientas se fueron sumando una a una, el seguimiento depende de la memoria de quien atendió y los cobros se revisan cuando hay tiempo. Cada pieza funciona por separado, pero nadie las diseñó para trabajar juntas, y el despacho termina dependiendo de que sus socios estén en todo.'
        },
        research: {
            title: 'La investigación',
            intro: 'Antes de proponer nada, pregunto. Hago encuestas breves a abogados y socios de despachos reales sobre:',
            questions: [
                'De dónde llegan sus clientes y cuántas consultas se convierten en encargos.',
                'Cómo usan la tecnología y la IA en el día a día.',
                'Qué procesos les cuestan más tiempo y dinero.'
            ],
            outputs: [
                {
                    title: 'Artículos con datos propios',
                    text: 'Cada artículo combina las respuestas con fuentes del sector e indica siempre cuántos despachos respondieron (n = X).'
                },
                {
                    title: 'Una tesis mensual',
                    text: 'La arquitectura de un despacho rentable, con recomendaciones concretas sobre captación, atención de consultas, seguimiento, cobros y seguridad digital.'
                }
            ],
            link: 'Leer los artículos'
        },
        method: {
            title: 'Mi método',
            points: [
                'Primero miro cómo llegan las consultas, quién las atiende y qué pasa después, con datos y no con suposiciones.',
                'Diseño el sistema completo (captación, atención, seguimiento y cobros), gestiono la implementación y me quedo hasta verlo funcionando.',
                'El resultado: un despacho más sólido y autónomo a medida que crece, no uno con más herramientas.'
            ]
        },
        services: {
            title: 'Qué resuelvo en un despacho',
            items: [
                'Captación y seguimiento de consultas',
                'Atención automatizada de consultas',
                'Control de ingresos y cobros',
                'Seguridad digital del despacho',
                'Salir de plataformas caras o que atan',
                'Uso práctico de la IA'
            ]
        },
        proof: {
            title: 'Trabajos recientes',
            cases: [
                'Auditoría de seguridad digital de un fundador que terminó siendo la base de la gobernanza de su familia.',
                'Migración de un despacho a infraestructura propia, sin perder un solo registro y con la cuota mensual reducida drásticamente.',
                'Una psicóloga que pasó a atención remota sin bajar sus honorarios, con reservas y cobros automatizados.'
            ]
        }
    },

    cta: {
        title: 'El siguiente paso',
        description: 'Si diriges un despacho, la forma más sencilla de empezar es participar en la investigación. Si ya sabes que tu captación necesita orden, revisemos juntos cómo llegan y se atienden hoy tus consultas.',
        closing: 'Un despacho bien construido no necesita que estés en todo.'
    },

    engineer: {
        title: '¿Buscas un ingeniero de software?',
        text: 'También trabajo como ingeniero backend y full stack (NestJS, Node.js, TypeScript). Abierto a empleo remoto o en la zona de Alicante.',
        link: 'Ver CV',
        url: '/cv/',
        nauLink: 'Conoce naŭ, mi consultora',
        nauUrl: '/nau/'
    },

    contact: {
        button: 'Conectemos',
        conectarUrl: '/conectar'
    }
};
