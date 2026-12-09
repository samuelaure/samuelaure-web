/**
 * Configuración del blog. Este archivo lo usan tanto la web (navegador y
 * prerender) como el plugin de Vite que lee `content/blog/`, así que no debe
 * importar nada del navegador.
 */

/** Dominio canónico (el mismo que ya usan las etiquetas og:url de la home). */
export const SITE_URL = 'https://www.samuelaure.com';
export const SITE_NAME = 'Samuel Aure';
export const AUTHOR = {
  name: 'Samuel Aure',
  jobTitle: 'Arquitecto Empresarial',
  url: SITE_URL,
  linkedin: 'https://www.linkedin.com/in/samuelaure',
};

/** Imagen OG por defecto (la de la home) para páginas sin imagen propia. */
export const DEFAULT_OG_IMAGE = '/samuel_aure_arquitecto_empresarial.png';

/** Series válidas para el campo `series` del frontmatter. */
export const SERIES = [
  'Clientes y captación',
  'IA en el despacho',
  'Seguridad digital',
  'Operaciones e ingresos',
  'Tesis',
] as const;
export type Series = (typeof SERIES)[number];

/** Artículos por página en el listado. */
export const POSTS_PER_PAGE = 10;

/**
 * Idiomas. Hoy solo se publica en español; para abrir inglés o italiano basta
 * con escribir artículos con `lang: en` / `lang: it` (las rutas, el RSS y los
 * textos de la interfaz ya existen).
 */
export const LANGS = ['es', 'en', 'it'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

export const BLOG_BASE: Record<Lang, string> = {
  es: '/blog',
  en: '/en/blog',
  it: '/it/blog',
};

/** Segmento de URL de la paginación: /blog/pagina/2/ */
export const PAGE_SEGMENT: Record<Lang, string> = {
  es: 'pagina',
  en: 'page',
  it: 'pagina',
};

/** Slugs que chocarían con rutas del propio blog. */
export const RESERVED_SLUGS = ['pagina', 'page', 'rss.xml', 'rss'];

/** Llamada a la acción por defecto al final de cada artículo. */
export const DEFAULT_CTA: Record<
  Lang,
  { text: string; label: string; url: string }
> = {
  es: {
    text: '¿Quieres que revisemos cómo llegan los clientes a tu despacho?',
    label: 'Escríbeme por LinkedIn',
    url: AUTHOR.linkedin,
  },
  en: {
    text: 'Want to review together how clients find your firm?',
    label: 'Message me on LinkedIn',
    url: AUTHOR.linkedin,
  },
  it: {
    text: 'Vuoi che rivediamo insieme come arrivano i clienti al tuo studio?',
    label: 'Scrivimi su LinkedIn',
    url: AUTHOR.linkedin,
  },
};

/** Textos que el plugin de Markdown inserta dentro del HTML del artículo. */
export const MARKDOWN_LABELS: Record<
  Lang,
  { sources: string; backToRef: string; ownData: string }
> = {
  es: {
    sources: 'Fuentes',
    backToRef: 'Volver a la referencia',
    ownData: 'Dato propio',
  },
  en: {
    sources: 'Sources',
    backToRef: 'Back to reference',
    ownData: 'Original data',
  },
  it: {
    sources: 'Fonti',
    backToRef: 'Torna al riferimento',
    ownData: 'Dato proprio',
  },
};
