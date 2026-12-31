import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { SITE_URL, DEFAULT_OG_IMAGE, pagesSeo, defaultSeo } from '../data/seo';
import type { PageSeo } from '../data/seo';

const setMeta = (attr: 'name' | 'property', key: string, content: string): void => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setCanonical = (href: string): void => {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
};

/** اعمال متادیتای SEO مربوط به مسیر فعلی روی <head> */
const applySeo = (page: PageSeo): void => {
  const url = `${SITE_URL}${page.path}`;
  const image = `${SITE_URL}${page.image ?? DEFAULT_OG_IMAGE.src}`;
  const imageWidth = String(page.imageWidth ?? DEFAULT_OG_IMAGE.width);
  const imageHeight = String(page.imageHeight ?? DEFAULT_OG_IMAGE.height);
  const imageAlt = page.imageAlt ?? DEFAULT_OG_IMAGE.alt;

  document.title = page.title;

  setMeta('name', 'description', page.description);
  if (page.keywords) setMeta('name', 'keywords', page.keywords);
  setMeta('property', 'og:title', page.title);
  setMeta('property', 'og:description', page.description);
  setMeta('property', 'og:type', page.type ?? 'website');
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:image', image);
  setMeta('property', 'og:image:width', imageWidth);
  setMeta('property', 'og:image:height', imageHeight);
  setMeta('property', 'og:image:alt', imageAlt);

  setMeta('name', 'twitter:title', page.title);
  setMeta('name', 'twitter:description', page.description);
  setMeta('name', 'twitter:image', image);
  setMeta('name', 'twitter:image:alt', imageAlt);

  setCanonical(url);
};

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    applySeo(pagesSeo[pathname] ?? defaultSeo);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-body text-primary transition-colors duration-300">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
