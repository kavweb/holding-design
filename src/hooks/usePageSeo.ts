import { useEffect } from 'react';

export type PageSeo = {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

const SITE = 'https://www.giig-invest.ir';
const DEFAULT_IMAGE = `${SITE}/logo.webp`;

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: unknown) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

/** تنظیم title / description / OG / canonical / JSON-LD برای صفحات SPA */
export function usePageSeo(seo: PageSeo) {
  useEffect(() => {
    const url = `${SITE}${seo.canonicalPath || window.location.pathname}`;
    const image = seo.image || DEFAULT_IMAGE;

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    if (seo.keywords) upsertMeta('name', 'keywords', seo.keywords);
    upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1');

    upsertLink('canonical', url);

    upsertMeta('property', 'og:type', seo.type || 'website');
    upsertMeta('property', 'og:locale', 'fa_IR');
    upsertMeta('property', 'og:site_name', 'گروه صنعتی و سرمایه‌گذاری حسن قاسمی');
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:image:alt', seo.title);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', image);

    if (seo.jsonLd) {
      upsertJsonLd('page-jsonld', Array.isArray(seo.jsonLd) ? seo.jsonLd : seo.jsonLd);
    }
  }, [seo.title, seo.description, seo.keywords, seo.canonicalPath, seo.image, seo.type, seo.jsonLd]);
}
