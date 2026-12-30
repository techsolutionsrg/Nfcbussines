import { useEffect } from 'react';
import { SITE_NAME, SITE_URL } from '../../config/site';

interface SeoProps {
  title: string;
  description: string;
  /** Caminho relativo à raiz do site, com barra inicial. Ex.: "/produtos". */
  path: string;
  type?: 'website' | 'product' | 'article';
  image?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | ReadonlyArray<Record<string, unknown>>;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function buildCanonical(path: string): string {
  if (!path || path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Gerencia title, description, Open Graph, canonical e JSON-LD por rota.
 * O index.html já traz os padrões da home para SEO estático.
 */
export function Seo({
  title,
  description,
  path,
  type = 'website',
  image = `${SITE_URL}/og-cover.jpg`,
  noindex = false,
  jsonLd,
}: SeoProps) {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const canonical = buildCanonical(path);
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:type', type === 'product' ? 'product' : type);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:site_name', SITE_NAME);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);

    upsertCanonical(canonical);

    const existingScript = document.getElementById('page-jsonld');
    if (jsonLdString) {
      const script = existingScript ?? document.createElement('script');
      script.id = 'page-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = jsonLdString;
      if (!existingScript) document.head.appendChild(script);
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, type, image, noindex, jsonLdString]);

  return null;
}
