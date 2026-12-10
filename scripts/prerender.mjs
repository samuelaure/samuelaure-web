/**
 * Paso final de `npm run build`: genera HTML estático para el blog, las
 * imágenes OG, el sitemap y el RSS dentro de dist/.
 *
 * El resto de la web (/, /conectar…) sigue siendo la SPA de siempre.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { renderOgImage } from './og-image.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const server = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

// Etiquetas de la home que cada página del blog sustituye por las suyas.
const HEAD_TAG_RE =
  /\s*<(?:title>[\s\S]*?<\/title>|meta\s+(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[\s\S]*?\/?>)/g;

// Todas las rutas del blog terminan en "/": /blog/mi-articulo/ → dist/blog/mi-articulo/index.html
const outputFile = (urlPath) => path.join(dist, urlPath, 'index.html');

async function write(file, data) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, data);
}

const pages = server.prerenderPages();
for (const { path: urlPath, head } of pages) {
  const appHtml = await server.render(urlPath);
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${head.lang}">`)
    .replace(HEAD_TAG_RE, '')
    .replace('</head>', `  ${server.renderHeadTags(head)}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  if (!html.includes(appHtml)) {
    throw new Error(
      `[prerender] No se encontró <div id="root"></div> en index.html`
    );
  }
  await write(outputFile(urlPath), html);
}

const images = server.ogImages();
for (const image of images) {
  await write(path.join(dist, image.path), await renderOgImage(image));
}

for (const feed of server.feeds()) {
  await write(path.join(dist, feed.path), feed.xml);
}

await write(path.join(dist, 'sitemap.xml'), server.buildSitemap());

await rm(ssrDir, { recursive: true, force: true });

console.log(
  `[prerender] ${pages.length} páginas, ${images.length} imágenes OG, sitemap.xml y RSS generados.`
);
