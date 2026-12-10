/**
 * Entrada de renderizado en servidor, solo para el build: la usa
 * scripts/prerender.mjs para generar el HTML estático del blog.
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import {
  ALL_POSTS,
  activeLangs,
  generatedOgPath,
  preloadForPath,
  rssPath,
} from './blog/posts';
import {
  buildRss,
  buildSitemap,
  prerenderPages,
  renderHeadTags,
} from './blog/seo';
import { STRINGS } from './blog/i18n';

export async function render(url: string): Promise<string> {
  await preloadForPath(url);
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
}

/** Imágenes OG que hay que generar (artículos sin `cover`). */
export function ogImages() {
  return ALL_POSTS.filter((p) => !p.cover).map((p) => ({
    path: generatedOgPath(p),
    title: p.title,
    eyebrow: [
      p.series,
      p.edition !== undefined ? STRINGS[p.lang].edition(p.edition) : null,
    ]
      .filter(Boolean)
      .join(' · '),
  }));
}

export function feeds() {
  return activeLangs().map((lang) => ({
    path: rssPath(lang),
    xml: buildRss(lang),
  }));
}

export { buildSitemap, prerenderPages, renderHeadTags };
