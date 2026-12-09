import { describe, expect, it } from 'vitest';
import { collectPosts, postForPath, blogIndexPath, postPath } from './posts';
import {
  buildRss,
  buildSitemap,
  escapeXml,
  prerenderPages,
  renderHeadTags,
  postHead,
} from './seo';
import type { PostMeta } from './types';

const base: PostMeta = {
  slug: 'a',
  title: 'A',
  description: 'd',
  date: '2026-12-01',
  series: 'Tesis',
  tags: [],
  draft: false,
  lang: 'es',
  cta: null,
  readingTime: 1,
  wordCount: 10,
};

describe('posts', () => {
  it('ordena del más reciente al más antiguo y omite borradores vaciados', () => {
    const posts = collectPosts({
      '/content/blog/a.md': base,
      '/content/blog/b.md': { ...base, slug: 'b', date: '2026-12-10' },
      '/content/blog/c.md': null,
    });
    expect(posts.map((p) => p.slug)).toEqual(['b', 'a']);
  });

  it('detecta slugs repetidos', () => {
    expect(() =>
      collectPosts({ '/content/blog/a.md': base, '/content/blog/b.md': base })
    ).toThrow(/repetido/);
  });

  it('genera rutas con barra final', () => {
    expect(blogIndexPath('es')).toBe('/blog/');
    expect(blogIndexPath('es', 2)).toBe('/blog/pagina/2/');
    expect(blogIndexPath('en', 3)).toBe('/en/blog/page/3/');
    expect(postPath({ lang: 'it', slug: 'x' })).toBe('/it/blog/x/');
  });
});

describe('seo con el contenido real', () => {
  it('el artículo de ejemplo es un borrador y no entra en sitemap ni RSS', () => {
    const post = postForPath('/blog/ejemplo-articulo-de-investigacion/');
    expect(post?.draft).toBe(true);
    expect(buildSitemap()).not.toContain('ejemplo-articulo');
    expect(buildRss('es')).not.toContain('ejemplo-articulo');
    expect(postHead(post!).noindex).toBe(true);
  });

  it('prerenderiza /cv/ y el listado del blog', () => {
    const paths = prerenderPages().map((p) => p.path);
    expect(paths).toContain('/cv/');
    expect(paths).toContain('/blog/');
  });

  it('incluye /cv/ en el sitemap', () => {
    expect(buildSitemap()).toContain(
      '<loc>https://www.samuelaure.com/cv/</loc>'
    );
  });

  it('genera etiquetas de head completas y escapadas', () => {
    const post = postForPath('/blog/ejemplo-articulo-de-investigacion/')!;
    const tags = renderHeadTags({ ...postHead(post), title: 'A "B" <C>' });
    expect(tags).toContain('<title>A &quot;B&quot; &lt;C&gt;</title>');
    expect(tags).toContain(
      '<link rel="canonical" href="https://www.samuelaure.com/blog/ejemplo-articulo-de-investigacion/" />'
    );
    expect(tags).toContain(
      'og:image" content="https://www.samuelaure.com/og/es/ejemplo-articulo-de-investigacion.png"'
    );
    expect(tags).toContain('"@type":"Article"');
    expect(tags).toContain('name="twitter:card" content="summary_large_image"');
  });

  it('escapa XML', () => {
    expect(escapeXml(`<a & 'b'>`)).toBe('&lt;a &amp; &apos;b&apos;&gt;');
  });
});
