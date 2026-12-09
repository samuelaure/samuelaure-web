/**
 * Plugin de Vite que convierte `content/blog/*.md` en módulos JS:
 *
 *   import { meta } from '/content/blog/x.md?meta'  → metadatos (listado)
 *   import { html } from '/content/blog/x.md?body'  → HTML del artículo
 *
 * Así el listado no carga el texto de todos los artículos, y cada artículo
 * es un trozo (chunk) aparte.
 *
 * En `vite build` los borradores (`draft: true`) se vacían: ni su texto ni
 * su título llegan a `dist/`. Para revisarlos en local: `npm run dev`, o
 * `BLOG_DRAFTS=1 npm run build && npm run preview`.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Plugin } from 'vite';
import { parsePost } from './blog-markdown';

const QUERY_RE = /\.md\?(meta|body)$/;

export function blogContent(): Plugin {
  let hideDrafts = false;
  let root = process.cwd();

  return {
    name: 'blog-content',
    enforce: 'pre',
    configResolved(config) {
      root = config.root;
      hideDrafts = config.command === 'build' && !process.env.BLOG_DRAFTS;
    },
    async load(id) {
      const match = QUERY_RE.exec(id);
      if (!match) return null;
      const file = id.slice(0, id.indexOf('?'));
      const kind = match[1];
      const source = await readFile(file, 'utf8');
      const relative = path.relative(root, file);
      const { meta, html } = parsePost(
        source,
        relative,
        path.basename(file, '.md')
      );

      if (meta.draft && hideDrafts) {
        return kind === 'meta'
          ? 'export const meta = null;'
          : 'export const html = "";';
      }
      return kind === 'meta'
        ? `export const meta = ${JSON.stringify(meta)};`
        : `export const html = ${JSON.stringify(html)};`;
    },
  };
}
