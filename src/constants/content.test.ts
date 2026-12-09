import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CONTENT } from './content';
import { CV } from './cv';

const root = resolve(__dirname, '../..');
const indexHtml = readFileSync(resolve(root, 'index.html'), 'utf8');

const decode = (s: string) => s.replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const attr = (re: RegExp) => decode(indexHtml.match(re)?.[1] ?? '');

describe('index.html', () => {
  it('title, description y og coinciden con CONTENT.meta', () => {
    expect(attr(/<title>([^<]*)<\/title>/)).toBe(CONTENT.meta.title);
    expect(attr(/<meta\s+name="description"\s+content="([^"]*)"/)).toBe(
      CONTENT.meta.description
    );
    expect(attr(/property="og:title" content="([^"]*)"/)).toBe(
      CONTENT.meta.title
    );
    expect(attr(/property="og:description"\s+content="([^"]*)"/)).toBe(
      CONTENT.meta.description
    );
    expect(attr(/name="twitter:title" content="([^"]*)"/)).toBe(
      CONTENT.meta.title
    );
    expect(attr(/name="twitter:description"\s+content="([^"]*)"/)).toBe(
      CONTENT.meta.description
    );
  });
});

describe('CV', () => {
  it('cada PDF enlazado existe en public/', () => {
    const files = CV.downloads.profiles.flatMap((p) => p.files);
    expect(files).toHaveLength(6);
    for (const f of files) {
      expect(existsSync(resolve(root, 'public', f.href.slice(1))), f.href).toBe(
        true
      );
    }
  });

  it('no publica número de teléfono', () => {
    expect(JSON.stringify(CV)).not.toMatch(/\+?\d[\d ]{8,}\d/);
  });
});
