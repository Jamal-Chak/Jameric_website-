import { useEffect } from 'react';
import { business } from '../../data/business';

export default function PageMeta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = title;
    const setMeta = (name: string, content: string, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(property ? 'property' : 'name', name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };
    setMeta('description', description);
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:type', 'website', true);
    setMeta('og:image', '/images/hero/generator-hero.jpg', true);

    const origin = (import.meta as ImportMeta & { env: Record<string, string | undefined> }).env.VITE_SITE_ORIGIN?.replace(/\/$/, '') || window.location.origin;
    const canonicalUrl = origin + window.location.pathname;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let structured = document.querySelector('script[data-jameric-schema="LocalBusiness"]');
    if (!structured) {
      structured = document.createElement('script');
      structured.setAttribute('type', 'application/ld+json');
      structured.setAttribute('data-jameric-schema', 'LocalBusiness');
      document.head.appendChild(structured);
    }
    structured.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: business.name,
      telephone: business.phoneDisplay,
      email: business.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '147 President Street',
        addressLocality: 'Germiston',
        postalCode: '1401',
        addressCountry: 'ZA',
      },
      url: origin,
    });
  }, [title, description]);
  return null;
}
