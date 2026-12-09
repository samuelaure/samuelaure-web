import type { Lang } from './config';

interface BlogStrings {
  /** Locale para Intl.DateTimeFormat */
  locale: string;
  navLabel: string;
  title: string;
  heading: string;
  intro: string;
  metaDescription: string;
  readingTime: (minutes: number) => string;
  edition: (edition: number | string) => string;
  survey: (n: number) => string;
  pageTitle: (page: number) => string;
  pagination: string;
  previous: string;
  next: string;
  pageOf: (page: number, total: number) => string;
  empty: string;
  backToBlog: string;
  notFoundTitle: string;
  notFoundText: string;
  draft: string;
  rss: string;
  updated: (date: string) => string;
}

export const STRINGS: Record<Lang, BlogStrings> = {
  es: {
    locale: 'es-ES',
    navLabel: 'Blog',
    title: 'Blog',
    heading: 'Blog',
    intro:
      'Investigación propia y análisis sobre cómo los despachos profesionales consiguen clientes, adoptan IA, protegen su información y ordenan sus operaciones.',
    metaDescription:
      'Artículos de Samuel Aure sobre arquitectura empresarial, tecnología e IA para despachos profesionales, con datos de encuestas propias.',
    readingTime: (m) => `${m} min de lectura`,
    edition: (e) => `Edición ${e}`,
    survey: (n) => `Encuesta propia · n = ${n}`,
    pageTitle: (p) => `Página ${p}`,
    pagination: 'Paginación del blog',
    previous: 'Más recientes',
    next: 'Anteriores',
    pageOf: (p, t) => `Página ${p} de ${t}`,
    empty: 'Muy pronto, el primer artículo.',
    backToBlog: 'Volver al blog',
    notFoundTitle: 'Artículo no encontrado',
    notFoundText:
      'Puede que la dirección haya cambiado o que aún no esté publicado.',
    draft: 'Borrador · no se publica',
    rss: 'RSS',
    updated: (d) => `Actualizado el ${d}`,
  },
  en: {
    locale: 'en-GB',
    navLabel: 'Blog',
    title: 'Blog',
    heading: 'Blog',
    intro:
      'Original research and analysis on how professional firms win clients, adopt AI, protect their information and run their operations.',
    metaDescription:
      'Articles by Samuel Aure on enterprise architecture, technology and AI for professional firms, with original survey data.',
    readingTime: (m) => `${m} min read`,
    edition: (e) => `Issue ${e}`,
    survey: (n) => `Original survey · n = ${n}`,
    pageTitle: (p) => `Page ${p}`,
    pagination: 'Blog pagination',
    previous: 'Newer',
    next: 'Older',
    pageOf: (p, t) => `Page ${p} of ${t}`,
    empty: 'The first article is coming soon.',
    backToBlog: 'Back to the blog',
    notFoundTitle: 'Article not found',
    notFoundText: 'The address may have changed or it is not published yet.',
    draft: 'Draft · not published',
    rss: 'RSS',
    updated: (d) => `Updated on ${d}`,
  },
  it: {
    locale: 'it-IT',
    navLabel: 'Blog',
    title: 'Blog',
    heading: 'Blog',
    intro:
      'Ricerca originale e analisi su come gli studi professionali trovano clienti, adottano l’IA, proteggono le informazioni e organizzano le operazioni.',
    metaDescription:
      'Articoli di Samuel Aure su architettura aziendale, tecnologia e IA per studi professionali, con dati da sondaggi propri.',
    readingTime: (m) => `${m} min di lettura`,
    edition: (e) => `Edizione ${e}`,
    survey: (n) => `Sondaggio proprio · n = ${n}`,
    pageTitle: (p) => `Pagina ${p}`,
    pagination: 'Paginazione del blog',
    previous: 'Più recenti',
    next: 'Precedenti',
    pageOf: (p, t) => `Pagina ${p} di ${t}`,
    empty: 'Il primo articolo arriverà presto.',
    backToBlog: 'Torna al blog',
    notFoundTitle: 'Articolo non trovato',
    notFoundText:
      'L’indirizzo potrebbe essere cambiato o non è ancora pubblicato.',
    draft: 'Bozza · non pubblicata',
    rss: 'RSS',
    updated: (d) => `Aggiornato il ${d}`,
  },
};

/** "2026-12-14" → "14 de diciembre de 2026" (sin desfases de zona horaria). */
export function formatDate(date: string, lang: Lang): string {
  return new Intl.DateTimeFormat(STRINGS[lang].locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}
