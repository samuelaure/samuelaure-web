import { describe, expect, it } from 'vitest';
import { BlogContentError, parsePost, renderMarkdown } from './blog-markdown';

const front = (extra = '') => `---
title: 'Título de prueba'
date: 2026-12-14
description: 'Descripción'
series: IA en el despacho
tags: [ia]
${extra}
---
`;

describe('frontmatter', () => {
  it('normaliza fecha, slug por defecto, idioma y CTA', () => {
    const { meta } = parsePost(front() + 'Hola mundo.', 'x.md', 'mi-archivo');
    expect(meta.date).toBe('2026-12-14');
    expect(meta.slug).toBe('mi-archivo');
    expect(meta.lang).toBe('es');
    expect(meta.draft).toBe(false);
    expect(meta.cta?.url).toBe('https://www.linkedin.com/in/samuelaure');
    expect(meta.readingTime).toBe(1);
  });

  it('permite desactivar o personalizar la CTA', () => {
    expect(parsePost(front('cta: false'), 'x.md', 'a').meta.cta).toBeNull();
    const custom = parsePost(
      front("cta:\n  label: 'Agenda una llamada'"),
      'x.md',
      'a'
    );
    expect(custom.meta.cta?.label).toBe('Agenda una llamada');
    expect(custom.meta.cta?.text).toContain('despacho');
  });

  it('rechaza serie desconocida, slug inválido y fecha mal escrita', () => {
    const bad = `---
title: 'x'
description: 'y'
slug: 'Con Tildes á'
date: 14/12/2026
series: Marketing
---
`;
    expect(() => parsePost(bad, 'malo.md', 'malo')).toThrow(BlogContentError);
    try {
      parsePost(bad, 'malo.md', 'malo');
    } catch (e) {
      const msg = (e as Error).message;
      expect(msg).toContain('series');
      expect(msg).toContain('slug');
      expect(msg).toContain('date');
    }
  });
});

describe('markdown', () => {
  const opts = { lang: 'es' as const, nRespuestas: 37, file: 't.md' };

  it('convierte :::dato en caja con n', () => {
    const html = renderMarkdown(':::dato\nEl **62 %** dice que sí.\n:::', opts);
    expect(html).toContain('<aside class="post-data">');
    expect(html).toContain('Dato propio (n = 37)');
    const own = renderMarkdown(':::dato{n=12}\nTexto\n:::', opts);
    expect(own).toContain('(n = 12)');
  });

  it('convierte :::cita en figure con autor y fuente', () => {
    const html = renderMarkdown(
      ':::cita{autor="Ana" fuente="Encuesta" url="https://example.com"}\nFrase.\n:::',
      opts
    );
    expect(html).toContain('<figure class="post-quote"><blockquote>');
    expect(html).toContain(
      '<figcaption>— <a href="https://example.com">Ana, Encuesta</a></figcaption>'
    );
  });

  it('envuelve tablas y numera las fuentes al final', () => {
    const html = renderMarkdown(
      '| a | b |\n|---|---|\n| 1 | 2 |\n\nTexto[^1].\n\n[^1]: Fuente.',
      opts
    );
    expect(html).toContain('<div class="table-wrap" tabindex="0"><table>');
    expect(html).toContain(
      '<h2 class="post-sources__title" id="footnote-label">Fuentes</h2>'
    );
    expect(html).toMatch(/<ol>\s*<li id="user-content-fn-1">/);
  });

  it('no pierde texto con dos puntos ni permite HTML crudo', () => {
    const html = renderMarkdown(
      'Nota:importante a las 10:30.\n\n<script>alert(1)</script>',
      opts
    );
    expect(html).toContain('Nota:importante a las 10:30.');
    expect(html).not.toContain('<script>');
  });

  it('falla con bloques desconocidos', () => {
    expect(() => renderMarkdown(':::citta\nx\n:::', opts)).toThrow(
      /desconocido/
    );
  });

  it('añade ids únicos a los títulos', () => {
    const html = renderMarkdown('## Qué hacer\n\n## Qué hacer', opts);
    expect(html).toContain('<h2 id="que-hacer">');
    expect(html).toContain('<h2 id="que-hacer-2">');
  });
});
