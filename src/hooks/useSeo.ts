import { useEffect } from 'react';
import type { HeadData } from '../blog/types';
import { absoluteUrl } from '../blog/seo';
import { DEFAULT_LANG } from '../blog/config';
import { CONTENT } from '../constants/content';

/** Valores de la home (index.html), a los que se vuelve al salir del blog. */
const DEFAULT_TITLE = `${CONTENT.name} | ${CONTENT.tagline}`;
const DEFAULT_DESCRIPTION = CONTENT.hero.lead;

function setMeta(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

function setCanonical(href: string | null) {
  let el = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!href) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Mantiene título, descripción, canonical, robots e idioma al navegar dentro
 * de la SPA. El HTML prerenderizado ya trae todas las etiquetas (OG,
 * JSON-LD…); esto solo evita que, al navegar sin recargar, se quede el
 * <head> de la página anterior.
 */
export function useSeo(head: HeadData | undefined) {
  const title = head?.title;
  const description = head?.description;
  const path = head?.path;
  const lang = head?.lang;
  const noindex = head?.noindex ?? false;

  useEffect(() => {
    if (!title || !description || !path || !lang) return;
    const html = document.documentElement;
    document.title = title;
    html.lang = lang;
    setMeta('description', description);
    setCanonical(absoluteUrl(path));
    if (noindex) setMeta('robots', 'noindex, nofollow');

    return () => {
      document.title = DEFAULT_TITLE;
      html.lang = DEFAULT_LANG;
      setMeta('description', DEFAULT_DESCRIPTION);
      setCanonical(null);
      document.head.querySelector('meta[name="robots"]')?.remove();
    };
  }, [title, description, path, lang, noindex]);
}
