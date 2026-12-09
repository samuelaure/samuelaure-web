import {
  BLOG_BASE,
  LANGS,
  PAGE_SEGMENT,
  POSTS_PER_PAGE,
  type Lang,
} from './config';
import type { PostMeta } from './types';

export interface Post extends PostMeta {
  sourcePath: string;
}

// Metadatos de todos los artículos (ligeros, van en el bundle principal).
const metaModules = import.meta.glob<PostMeta | null>(
  ['/content/blog/*.md', '!/content/blog/README.md'],
  { eager: true, query: '?meta', import: 'meta' }
);

// Cuerpo HTML de cada artículo: un chunk por artículo, se carga bajo demanda.
const bodyLoaders = import.meta.glob<string>(
  ['/content/blog/*.md', '!/content/blog/README.md'],
  { query: '?body', import: 'html' }
);

function comparePosts(a: Post, b: Post): number {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  return a.title.localeCompare(b.title);
}

export function collectPosts(modules: Record<string, PostMeta | null>): Post[] {
  const posts: Post[] = [];
  const seen = new Map<string, string>();
  for (const [sourcePath, meta] of Object.entries(modules)) {
    if (!meta) continue; // borrador excluido del build
    const key = `${meta.lang}/${meta.slug}`;
    const other = seen.get(key);
    if (other) {
      throw new Error(
        `[blog] El slug "${meta.slug}" está repetido en ${other} y ${sourcePath}.`
      );
    }
    seen.set(key, sourcePath);
    posts.push({ ...meta, sourcePath });
  }
  return posts.sort(comparePosts);
}

export const ALL_POSTS: Post[] = collectPosts(metaModules);

export function getPosts(lang: Lang): Post[] {
  return ALL_POSTS.filter((p) => p.lang === lang);
}

/** Idiomas con al menos un artículo (siempre incluye el idioma por defecto). */
export function activeLangs(): Lang[] {
  return LANGS.filter((l) => l === 'es' || getPosts(l).length > 0);
}

export function findPost(
  lang: Lang,
  slug: string | undefined
): Post | undefined {
  if (!slug) return undefined;
  return ALL_POSTS.find((p) => p.lang === lang && p.slug === slug);
}

export function totalPages(lang: Lang): number {
  return Math.max(1, Math.ceil(getPosts(lang).length / POSTS_PER_PAGE));
}

export function getPage(lang: Lang, page: number): Post[] {
  const start = (page - 1) * POSTS_PER_PAGE;
  return getPosts(lang).slice(start, start + POSTS_PER_PAGE);
}

/* Rutas ------------------------------------------------------------------ */

export function blogIndexPath(lang: Lang, page = 1): string {
  const base = BLOG_BASE[lang];
  return page <= 1 ? `${base}/` : `${base}/${PAGE_SEGMENT[lang]}/${page}/`;
}

export function postPath(post: Pick<PostMeta, 'lang' | 'slug'>): string {
  return `${BLOG_BASE[post.lang]}/${post.slug}/`;
}

export function rssPath(lang: Lang): string {
  return `${BLOG_BASE[lang]}/rss.xml`;
}

/** Ruta de la imagen OG generada en el build para un artículo sin portada. */
export function generatedOgPath(post: Pick<PostMeta, 'lang' | 'slug'>): string {
  return `/og/${post.lang}/${post.slug}.png`;
}

export function ogImageFor(post: PostMeta): string {
  return post.cover ?? generatedOgPath(post);
}

/* Cuerpo de los artículos ------------------------------------------------ */

const bodyCache = new Map<string, string>();

export function getCachedBody(post: Post): string | undefined {
  return bodyCache.get(post.sourcePath);
}

export async function loadPostBody(post: Post): Promise<string> {
  const cached = bodyCache.get(post.sourcePath);
  if (cached !== undefined) return cached;
  const loader = bodyLoaders[post.sourcePath];
  const html = loader ? await loader() : '';
  bodyCache.set(post.sourcePath, html);
  return html;
}

/** Artículo al que corresponde una URL, si es la de un artículo. */
export function postForPath(pathname: string): Post | undefined {
  const clean = pathname.replace(/\/+$/, '');
  for (const lang of LANGS) {
    const base = BLOG_BASE[lang];
    if (!clean.startsWith(`${base}/`)) continue;
    const slug = clean.slice(base.length + 1);
    if (slug.includes('/')) continue;
    return findPost(lang, decodeURIComponent(slug));
  }
  return undefined;
}

/**
 * Antes de hidratar (o de prerenderizar) un artículo hay que tener su HTML
 * en memoria, para que el primer render coincida con el HTML estático.
 */
export async function preloadForPath(pathname: string): Promise<void> {
  const post = postForPath(pathname);
  if (post) await loadPostBody(post);
}
