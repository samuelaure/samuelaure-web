/**
 * Convierte un artículo Markdown (con frontmatter) en metadatos validados + HTML.
 *
 * Markdown admitido: CommonMark + GFM (tablas, notas al pie, tachado) y estos
 * bloques propios (sintaxis de directivas `:::`):
 *
 *   :::cita{autor="Nombre" fuente="Medio, 2026" url="https://…"}
 *   Texto de la cita.
 *   :::
 *
 *   :::dato{n=37}
 *   El 62 % de los despachos encuestados…
 *   :::
 *
 * Las notas al pie (`[^1]`) se renderizan como la lista numerada «Fuentes» al
 * final del artículo.
 */
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkDirective from 'remark-directive';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import { visit, SKIP } from 'unist-util-visit';
import type { Node, Parent } from 'unist';
import {
  DEFAULT_CTA,
  DEFAULT_LANG,
  LANGS,
  MARKDOWN_LABELS,
  RESERVED_SLUGS,
  SERIES,
  type Lang,
  type Series,
} from '../src/blog/config';
import type { PostCta, PostMeta } from '../src/blog/types';

/* ------------------------------------------------------------------------ */
/* Frontmatter                                                              */
/* ------------------------------------------------------------------------ */

export class BlogContentError extends Error {
  constructor(file: string, problems: string[]) {
    super(
      `\n[blog] ${file} tiene errores en el frontmatter:\n` +
        problems.map((p) => `  - ${p}`).join('\n')
    );
    this.name = 'BlogContentError';
  }
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function toDateString(value: unknown): string | undefined {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === 'string' && DATE_RE.test(value.trim())) {
    return value.trim();
  }
  return undefined;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export type ParsedFrontmatter = Omit<PostMeta, 'readingTime' | 'wordCount'>;

export function parseFrontmatter(
  data: Record<string, unknown>,
  file: string,
  fallbackSlug: string
): ParsedFrontmatter {
  const problems: string[] = [];

  const title = typeof data.title === 'string' ? data.title.trim() : '';
  if (!title) problems.push('`title` es obligatorio.');

  const description =
    typeof data.description === 'string' ? data.description.trim() : '';
  if (!description) problems.push('`description` es obligatorio.');

  const slug =
    typeof data.slug === 'string' && data.slug.trim()
      ? data.slug.trim()
      : fallbackSlug;
  if (!SLUG_RE.test(slug)) {
    problems.push(
      `\`slug\` "${slug}" solo puede tener minúsculas, números y guiones (sin tildes ni espacios).`
    );
  }
  if (RESERVED_SLUGS.includes(slug)) {
    problems.push(`\`slug\` "${slug}" está reservado.`);
  }

  const date = toDateString(data.date);
  if (!date) problems.push('`date` es obligatorio con formato AAAA-MM-DD.');

  let updated: string | undefined;
  if (data.updated !== undefined) {
    updated = toDateString(data.updated);
    if (!updated) problems.push('`updated` debe tener formato AAAA-MM-DD.');
  }

  const series = data.series as Series;
  if (!SERIES.includes(series)) {
    problems.push(
      `\`series\` debe ser una de: ${SERIES.map((s) => `"${s}"`).join(', ')}.`
    );
  }

  let edition: number | string | undefined;
  if (data.edition !== undefined && data.edition !== null) {
    if (typeof data.edition === 'number' || typeof data.edition === 'string') {
      edition = data.edition;
    } else {
      problems.push('`edition` debe ser un número o un texto.');
    }
  }

  let nRespuestas: number | undefined;
  if (data.n_respuestas !== undefined && data.n_respuestas !== null) {
    const n = Number(data.n_respuestas);
    if (Number.isInteger(n) && n > 0) nRespuestas = n;
    else problems.push('`n_respuestas` debe ser un número entero positivo.');
  }

  let tags: string[] = [];
  if (data.tags !== undefined && data.tags !== null) {
    if (
      Array.isArray(data.tags) &&
      data.tags.every((t) => typeof t === 'string')
    ) {
      tags = (data.tags as string[]).map((t) => t.trim()).filter(Boolean);
    } else {
      problems.push(
        '`tags` debe ser una lista de textos, p. ej. [ia, despachos].'
      );
    }
  }

  const cover =
    typeof data.cover === 'string' && data.cover.trim()
      ? data.cover.trim()
      : undefined;
  if (cover && !cover.startsWith('/') && !/^https?:\/\//.test(cover)) {
    problems.push(
      '`cover` debe empezar por "/" (archivo dentro de public/) o ser una URL https.'
    );
  }
  const coverAlt =
    typeof data.cover_alt === 'string' ? data.cover_alt.trim() : undefined;

  const lang = (data.lang ?? DEFAULT_LANG) as Lang;
  if (!LANGS.includes(lang)) {
    problems.push(`\`lang\` debe ser uno de: ${LANGS.join(', ')}.`);
  }

  if (data.draft !== undefined && typeof data.draft !== 'boolean') {
    problems.push('`draft` debe ser true o false.');
  }
  const draft = data.draft === true;

  const defaults = DEFAULT_CTA[LANGS.includes(lang) ? lang : DEFAULT_LANG];
  let cta: PostCta | null = { ...defaults };
  if (data.cta === false) {
    cta = null;
  } else if (isRecord(data.cta)) {
    for (const key of ['text', 'label', 'url'] as const) {
      const v = data.cta[key];
      if (v === undefined) continue;
      if (typeof v !== 'string' || !v.trim()) {
        problems.push(`\`cta.${key}\` debe ser un texto.`);
      } else {
        cta[key] = v.trim();
      }
    }
  } else if (data.cta !== undefined && data.cta !== null) {
    problems.push('`cta` debe ser `false` o un objeto con text, label y url.');
  }

  if (problems.length) throw new BlogContentError(file, problems);

  return {
    slug,
    title,
    description,
    date: date as string,
    updated,
    series,
    edition,
    nRespuestas,
    tags,
    cover,
    coverAlt,
    draft,
    lang,
    cta,
  };
}

/* ------------------------------------------------------------------------ */
/* Markdown → HTML                                                          */
/* ------------------------------------------------------------------------ */

interface MdNode extends Node {
  name?: string;
  value?: string;
  attributes?: Record<string, string | null | undefined> | null;
  children?: MdNode[];
  data?: Record<string, unknown> & {
    hName?: string;
    hProperties?: Record<string, unknown>;
    directiveLabel?: boolean;
  };
}

interface HNode extends Node {
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HNode[];
  value?: string;
}

function text(value: string): MdNode {
  return { type: 'text', value };
}

function el(
  hName: string,
  className: string | null,
  children: MdNode[],
  extra: Record<string, unknown> = {}
): MdNode {
  return {
    type: 'paragraph',
    data: {
      hName,
      hProperties: className ? { className: [className], ...extra } : extra,
    },
    children,
  };
}

interface DirectiveOptions {
  lang: Lang;
  nRespuestas?: number;
  file: string;
}

/** Transforma :::cita y :::dato en HTML semántico. */
function remarkBlogDirectives(options: DirectiveOptions) {
  const labels = MARKDOWN_LABELS[options.lang];
  return (tree: Node) => {
    visit(tree, (node: Node, index, parent) => {
      const n = node as MdNode;
      const p = parent as Parent | undefined;

      if (n.type === 'containerDirective') {
        const attrs = n.attributes ?? {};
        const children = n.children ?? [];

        if (n.name === 'cita') {
          const caption: MdNode[] = [];
          const who = [attrs.autor, attrs.fuente].filter(Boolean).join(', ');
          if (who) {
            caption.push(text('— '));
            if (attrs.url) {
              caption.push({
                type: 'link',
                url: attrs.url,
                children: [text(who)],
              } as MdNode);
            } else {
              caption.push(text(who));
            }
          }
          n.data = {
            hName: 'figure',
            hProperties: { className: ['post-quote'] },
          };
          n.children = [
            { type: 'blockquote', children } as MdNode,
            ...(caption.length ? [el('figcaption', null, caption)] : []),
          ];
          return;
        }

        if (n.name === 'dato') {
          const raw =
            attrs.n ?? (options.nRespuestas ? String(options.nRespuestas) : '');
          const label = raw ? `${labels.ownData} (n = ${raw})` : labels.ownData;
          n.data = {
            hName: 'aside',
            hProperties: { className: ['post-data'] },
          };
          n.children = [
            el('p', 'post-data__label', [text(label)]),
            ...children,
          ];
          return;
        }

        throw new Error(
          `[blog] ${options.file}: bloque ":::${n.name}" desconocido. Usa :::cita o :::dato.`
        );
      }

      // Directivas de texto/hoja desconocidas (p. ej. "Nota:importante") se
      // devuelven como texto normal para no perder contenido.
      if (
        (n.type === 'textDirective' || n.type === 'leafDirective') &&
        p &&
        typeof index === 'number'
      ) {
        const prefix = n.type === 'leafDirective' ? '::' : ':';
        const replacement: MdNode[] = [text(prefix + (n.name ?? ''))];
        if (n.children?.length) {
          replacement.push(text('['), ...n.children, text(']'));
        }
        const wrapped =
          n.type === 'leafDirective'
            ? [{ type: 'paragraph', children: replacement } as MdNode]
            : replacement;
        p.children.splice(index, 1, ...wrapped);
        return [SKIP, index + wrapped.length];
      }
    });
  };
}

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function hastText(node: HNode): string {
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(hastText).join('');
}

/** Ids en los títulos, tablas desplazables e imágenes diferidas. */
function rehypeBlogEnhancements() {
  return (tree: Node) => {
    const used = new Set<string>();
    visit(tree, 'element', (node: Node, index, parent) => {
      const n = node as HNode;
      const p = parent as Parent | undefined;
      n.properties = n.properties ?? {};

      if (n.tagName === 'h2' || n.tagName === 'h3') {
        if (!n.properties.id) {
          const base = slugify(hastText(n)) || 'seccion';
          let id = base;
          for (let i = 2; used.has(id); i++) id = `${base}-${i}`;
          used.add(id);
          n.properties.id = id;
        }
      }

      if (n.tagName === 'img') {
        n.properties.loading = 'lazy';
        n.properties.decoding = 'async';
      }

      if (n.tagName === 'table' && p && typeof index === 'number') {
        const wrapper: HNode = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-wrap'], tabIndex: 0 },
          children: [n],
        };
        p.children[index] = wrapper;
        return [SKIP, index + 1];
      }
    });
  };
}

export function renderMarkdown(
  markdown: string,
  options: DirectiveOptions
): string {
  const labels = MARKDOWN_LABELS[options.lang];
  const file = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkDirective)
    .use(remarkBlogDirectives, options)
    .use(remarkRehype, {
      footnoteLabel: labels.sources,
      footnoteLabelTagName: 'h2',
      footnoteLabelProperties: { className: ['post-sources__title'] },
      footnoteBackLabel: labels.backToRef,
    })
    .use(rehypeBlogEnhancements)
    .use(rehypeStringify)
    .processSync(markdown);
  return String(file);
}

export function countWords(html: string): number {
  const plain = html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
  return plain.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

/** Minutos de lectura (≈200 palabras por minuto para textos densos). */
export function readingTimeFor(words: number): number {
  return Math.max(1, Math.round(words / 200));
}

export interface ParsedPost {
  meta: PostMeta;
  html: string;
}

export function parsePost(
  source: string,
  file: string,
  fallbackSlug: string
): ParsedPost {
  const { data, content } = matter(source);
  const front = parseFrontmatter(data, file, fallbackSlug);
  const html = renderMarkdown(content, {
    lang: front.lang,
    nRespuestas: front.nRespuestas,
    file,
  });
  const wordCount = countWords(html);
  return {
    meta: { ...front, wordCount, readingTime: readingTimeFor(wordCount) },
    html,
  };
}
