/**
 * Genera la imagen Open Graph (1200×630) de un artículo a partir de su título,
 * con la misma paleta y tipografías de la web (Oswald + Inter, fondo crema).
 */
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const require = createRequire(import.meta.url);
const font = (pkg, file) =>
  readFile(require.resolve(`@fontsource/${pkg}/files/${file}`));

let fontsPromise;
function loadFonts() {
  fontsPromise ??= Promise.all([
    font('oswald', 'oswald-latin-700-normal.woff'),
    font('oswald', 'oswald-latin-600-normal.woff'),
    font('inter', 'inter-latin-500-normal.woff'),
  ]).then(([oswald700, oswald600, inter500]) => [
    { name: 'Oswald', data: oswald700, weight: 700, style: 'normal' },
    { name: 'Oswald', data: oswald600, weight: 600, style: 'normal' },
    { name: 'Inter', data: inter500, weight: 500, style: 'normal' },
  ]);
  return fontsPromise;
}

const BG = '#f8f4e8';
const TEXT = '#222222';
const MUTED = '#5b5852';

function titleSize(title) {
  const n = title.length;
  if (n <= 40) return 76;
  if (n <= 70) return 64;
  if (n <= 100) return 54;
  return 46;
}

const h = (type, style, children) => ({ type, props: { style, children } });

export async function renderOgImage({ title, eyebrow }) {
  const tree = h(
    'div',
    {
      width: 1200,
      height: 630,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      background: BG,
      color: TEXT,
      fontFamily: 'Inter',
    },
    [
      h(
        'div',
        {
          display: 'flex',
          fontFamily: 'Oswald',
          fontWeight: 600,
          fontSize: 26,
          letterSpacing: 5,
          textTransform: 'uppercase',
          color: MUTED,
        },
        eyebrow || 'Blog'
      ),
      h(
        'div',
        {
          display: 'flex',
          fontFamily: 'Oswald',
          fontWeight: 700,
          fontSize: titleSize(title),
          lineHeight: 1.12,
          letterSpacing: 1,
          textTransform: 'uppercase',
          maxWidth: 1040,
        },
        title
      ),
      h(
        'div',
        {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: `2px solid ${TEXT}`,
          paddingTop: 28,
          fontSize: 26,
        },
        [
          h(
            'div',
            {
              display: 'flex',
              fontFamily: 'Oswald',
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: 'uppercase',
            },
            'Samuel Aure · Arquitecto Empresarial'
          ),
          h('div', { display: 'flex', color: MUTED }, 'samuelaure.com'),
        ]
      ),
    ]
  );

  const svg = await satori(tree, {
    width: 1200,
    height: 630,
    fonts: await loadFonts(),
  });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } })
    .render()
    .asPng();
}
