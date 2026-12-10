import {
  AUTHOR,
  BLOG_BASE,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  type Lang,
} from './config';
import { STRINGS } from './i18n';
import {
  activeLangs,
  blogIndexPath,
  getPage,
  getPosts,
  ogImageFor,
  postPath,
  rssPath,
  totalPages,
  type Post,
} from './posts';
import type { HeadData } from './types';
import { CV } from '../constants/cv';
import { NAU } from '../constants/nau';

export function absoluteUrl(pathOrUrl: string): string {
  return /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${SITE_URL}${pathOrUrl}`;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const escapeAttr = escapeXml;

/* <head> por página -------------------------------------------------------- */

export function indexHead(lang: Lang, page: number): HeadData {
  const t = STRINGS[lang];
  const pages = totalPages(lang);
  const title =
    page > 1
      ? `${t.title} · ${t.pageTitle(page)} | ${SITE_NAME}`
      : `${t.title} | ${SITE_NAME}`;
  return {
    title,
    description: t.metaDescription,
    path: blogIndexPath(lang, page),
    image: DEFAULT_OG_IMAGE,
    imageAlt: `${SITE_NAME} · ${AUTHOR.jobTitle}`,
    type: 'website',
    lang,
    prevPath: page > 1 ? blogIndexPath(lang, page - 1) : undefined,
    nextPath: page < pages ? blogIndexPath(lang, page + 1) : undefined,
    rssPath: rssPath(lang),
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: `${t.title} · ${SITE_NAME}`,
      description: t.metaDescription,
      url: absoluteUrl(blogIndexPath(lang)),
      inLanguage: lang,
      author: { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.url },
      blogPost: getPage(lang, page).map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        url: absoluteUrl(postPath(p)),
        datePublished: p.date,
      })),
    },
  };
}

export function postHead(post: Post): HeadData {
  const image = ogImageFor(post);
  const modified = post.updated ?? post.date;
  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.description,
    path: postPath(post),
    image,
    imageAlt: post.cover ? (post.coverAlt ?? post.title) : post.title,
    type: 'article',
    lang: post.lang,
    noindex: post.draft,
    rssPath: rssPath(post.lang),
    article: {
      publishedTime: post.date,
      modifiedTime: modified,
      section: post.series,
      tags: post.tags,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      image: [absoluteUrl(image)],
      datePublished: post.date,
      dateModified: modified,
      inLanguage: post.lang,
      articleSection: post.series,
      keywords: post.tags.join(', ') || undefined,
      wordCount: post.wordCount,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': absoluteUrl(postPath(post)),
      },
      author: {
        '@type': 'Person',
        name: AUTHOR.name,
        jobTitle: AUTHOR.jobTitle,
        url: AUTHOR.url,
        sameAs: [AUTHOR.linkedin],
      },
      publisher: {
        '@type': 'Person',
        name: AUTHOR.name,
        url: AUTHOR.url,
      },
    },
  };
}

/** <head> de /cv/ (perfil técnico para reclutadores). */
export function nauHead(): HeadData {
  return {
    title: NAU.meta.title,
    description: NAU.meta.description,
    path: NAU.path,
    image: DEFAULT_OG_IMAGE,
    imageAlt: `${NAU.name} · ${NAU.eyebrow}`,
    type: 'website',
    lang: 'es',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: NAU.name,
      url: absoluteUrl(NAU.path),
      description: NAU.meta.description,
      email: `mailto:${NAU.contact.email}`,
      founder: { '@type': 'Person', name: CV.name, url: SITE_URL },
    },
  };
}

export function cvHead(): HeadData {
  return {
    title: CV.meta.title,
    description: CV.meta.description,
    path: CV.path,
    image: DEFAULT_OG_IMAGE,
    imageAlt: `${CV.name} · ${CV.headline}`,
    type: 'profile',
    lang: 'es',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: absoluteUrl(CV.path),
      mainEntity: {
        '@type': 'Person',
        name: CV.name,
        jobTitle: CV.headline,
        email: `mailto:${CV.contact.email}`,
        url: SITE_URL,
        sameAs: [CV.contact.github, CV.contact.linkedin],
        knowsLanguage: ['es', 'en', 'it'],
      },
    },
  };
}

/** Etiquetas de <head> como HTML (las inserta el prerender). */
export function renderHeadTags(head: HeadData): string {
  const url = absoluteUrl(head.path);
  const image = absoluteUrl(head.image);
  const tags: string[] = [
    `<title>${escapeXml(head.title)}</title>`,
    `<meta name="description" content="${escapeAttr(head.description)}" />`,
    `<link rel="canonical" href="${escapeAttr(url)}" />`,
  ];
  if (head.noindex)
    tags.push('<meta name="robots" content="noindex, nofollow" />');
  if (head.prevPath) {
    tags.push(
      `<link rel="prev" href="${escapeAttr(absoluteUrl(head.prevPath))}" />`
    );
  }
  if (head.nextPath) {
    tags.push(
      `<link rel="next" href="${escapeAttr(absoluteUrl(head.nextPath))}" />`
    );
  }
  if (head.rssPath) {
    tags.push(
      `<link rel="alternate" type="application/rss+xml" title="${escapeAttr(
        `${SITE_NAME} · ${STRINGS[head.lang].title}`
      )}" href="${escapeAttr(absoluteUrl(head.rssPath))}" />`
    );
  }
  const og: Array<[string, string]> = [
    ['og:type', head.type],
    ['og:site_name', SITE_NAME],
    ['og:locale', STRINGS[head.lang].locale.replace('-', '_')],
    ['og:title', head.title],
    ['og:description', head.description],
    ['og:url', url],
    ['og:image', image],
    ['og:image:alt', head.imageAlt],
  ];
  if (!/^https?:/.test(head.image) && head.image.startsWith('/og/')) {
    og.push(['og:image:width', '1200'], ['og:image:height', '630']);
  }
  if (head.article) {
    og.push(
      ['article:published_time', head.article.publishedTime],
      ['article:modified_time', head.article.modifiedTime],
      ['article:author', AUTHOR.linkedin],
      ['article:section', head.article.section],
      ...head.article.tags.map((tag): [string, string] => ['article:tag', tag])
    );
  }
  for (const [property, content] of og) {
    tags.push(
      `<meta property="${property}" content="${escapeAttr(content)}" />`
    );
  }
  const twitter: Array<[string, string]> = [
    ['twitter:card', 'summary_large_image'],
    ['twitter:title', head.title],
    ['twitter:description', head.description],
    ['twitter:image', image],
    ['twitter:image:alt', head.imageAlt],
  ];
  for (const [name, content] of twitter) {
    tags.push(`<meta name="${name}" content="${escapeAttr(content)}" />`);
  }
  if (head.jsonLd) {
    // "<" escapado para que el JSON no pueda cerrar la etiqueta <script>.
    const json = JSON.stringify(head.jsonLd).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join('\n  ');
}

/* Páginas a prerenderizar, sitemap y RSS --------------------------------- */

export interface PrerenderPage {
  path: string;
  head: HeadData;
}

export function prerenderPages(): PrerenderPage[] {
  const pages: PrerenderPage[] = [
    { path: CV.path, head: cvHead() },
    { path: NAU.path, head: nauHead() },
  ];
  for (const lang of activeLangs()) {
    for (let page = 1; page <= totalPages(lang); page++) {
      pages.push({
        path: blogIndexPath(lang, page),
        head: indexHead(lang, page),
      });
    }
    for (const post of getPosts(lang)) {
      pages.push({ path: postPath(post), head: postHead(post) });
    }
  }
  return pages;
}

/** Rutas de la web que no son del blog y deben estar en el sitemap. */
export const STATIC_SITEMAP_PATHS = ['/', '/conectar', CV.path, NAU.path];

export function buildSitemap(): string {
  // Las páginas fijas no llevan lastmod: no hay forma fiable de saber cuándo cambiaron.
  const entries: Array<{ loc: string; lastmod?: string }> =
    STATIC_SITEMAP_PATHS.map((p) => ({ loc: absoluteUrl(p) }));
  for (const lang of activeLangs()) {
    const posts = getPosts(lang).filter((p) => !p.draft);
    const newest = posts[0];
    for (let page = 1; page <= totalPages(lang); page++) {
      entries.push({
        loc: absoluteUrl(blogIndexPath(lang, page)),
        lastmod:
          page === 1 && newest ? (newest.updated ?? newest.date) : undefined,
      });
    }
    for (const post of posts) {
      entries.push({
        loc: absoluteUrl(postPath(post)),
        lastmod: post.updated ?? post.date,
      });
    }
  }
  const body = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${escapeXml(e.loc)}</loc>${
          e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ''
        }\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

function rfc822(date: string): string {
  return new Date(`${date}T08:00:00Z`).toUTCString();
}

export function buildRss(lang: Lang): string {
  const t = STRINGS[lang];
  const posts = getPosts(lang).filter((p) => !p.draft);
  const items = posts
    .map((p) => {
      const url = absoluteUrl(postPath(p));
      return [
        '    <item>',
        `      <title>${escapeXml(p.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${rfc822(p.date)}</pubDate>`,
        `      <description>${escapeXml(p.description)}</description>`,
        `      <category>${escapeXml(p.series)}</category>`,
        ...p.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`),
        '    </item>',
      ].join('\n');
    })
    .join('\n');
  const lastBuild = posts[0]
    ? rfc822(posts[0].updated ?? posts[0].date)
    : undefined;
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(`${SITE_NAME} · ${t.title}`)}</title>`,
    `    <link>${escapeXml(absoluteUrl(`${BLOG_BASE[lang]}/`))}</link>`,
    `    <description>${escapeXml(t.metaDescription)}</description>`,
    `    <language>${lang}</language>`,
    `    <atom:link href="${escapeXml(absoluteUrl(rssPath(lang)))}" rel="self" type="application/rss+xml" />`,
    ...(lastBuild ? [`    <lastBuildDate>${lastBuild}</lastBuildDate>`] : []),
    items,
    '  </channel>',
    '</rss>',
    '',
  ]
    .filter((line) => line !== '')
    .join('\n')
    .concat('\n');
}
