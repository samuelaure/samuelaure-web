import type { Lang, Series } from './config';

export interface PostCta {
  text: string;
  label: string;
  url: string;
}

/** Metadatos de un artículo, ya validados por el plugin `blog-content`. */
export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  /** AAAA-MM-DD */
  date: string;
  /** AAAA-MM-DD, opcional */
  updated?: string;
  series: Series;
  edition?: number | string;
  /** Número de respuestas de la encuesta propia, si el artículo la usa. */
  nRespuestas?: number;
  tags: string[];
  cover?: string;
  coverAlt?: string;
  draft: boolean;
  lang: Lang;
  /** `null` cuando el frontmatter pone `cta: false`. */
  cta: PostCta | null;
  readingTime: number;
  wordCount: number;
}

/** Datos de <head> de una página (los usa el prerender y el navegador). */
export interface HeadData {
  title: string;
  description: string;
  /** Ruta absoluta desde la raíz, p. ej. /blog/mi-articulo/ */
  path: string;
  /** Ruta o URL de la imagen OG */
  image: string;
  imageAlt: string;
  type: 'website' | 'article' | 'profile';
  lang: Lang;
  noindex?: boolean;
  prevPath?: string;
  nextPath?: string;
  rssPath?: string;
  article?: {
    publishedTime: string;
    modifiedTime: string;
    section: string;
    tags: string[];
  };
  jsonLd?: Record<string, unknown>;
}
