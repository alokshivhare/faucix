import React, { useEffect } from 'react';
import { SITE_URL, BRAND_SEO, getRobotsDirective, getCanonicalUrl } from '../utils/seoConfig';

export interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  isPublic?: boolean;
  structuredData?: Record<string, any> | Array<Record<string, any>>;
}

/**
 * SEOHead: Synchronously manages document title, meta tags, canonical link,
 * environment-aware robots directives, OpenGraph/Twitter cards, and Schema.org JSON-LD.
 */
export function SEOHead({
  title,
  description,
  canonicalPath = '/',
  ogImage = BRAND_SEO.defaultOgImage,
  ogType = 'website',
  isPublic = true,
  structuredData,
}: SEOHeadProps) {
  useEffect(() => {
    // 1. Update document title
    const fullTitle = title.includes('FAUCIX') ? title : `${title} | ${BRAND_SEO.name}`;
    document.title = fullTitle;

    // Helper: update or create <meta> tag
    const setMetaTag = (attributeName: string, attributeValue: string, content: string) => {
      let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper: update or create <link> tag
    const setLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    // 2. Standard Meta Tags
    setMetaTag('name', 'description', description);
    
    // Robots Directive (Environment-Aware: noindex on dev/preview, index on production faucix.com)
    const robotsDirective = getRobotsDirective(isPublic);
    setMetaTag('name', 'robots', robotsDirective);
    setMetaTag('name', 'googlebot', robotsDirective);

    // 3. Canonical Link (Strictly https://faucix.com/...)
    const canonicalUrl = getCanonicalUrl(canonicalPath);
    setLinkTag('canonical', canonicalUrl);

    // 4. OpenGraph Tags
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:site_name', BRAND_SEO.name);
    setMetaTag('property', 'og:image', ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`);
    setMetaTag('property', 'og:locale', 'en_IN');

    // 5. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`);

    // 6. Structured Data (JSON-LD)
    const scriptId = 'faucix-seo-schema';
    let scriptElement = document.getElementById(scriptId) as HTMLScriptElement | null;
    
    if (structuredData) {
      if (!scriptElement) {
        scriptElement = document.createElement('script');
        scriptElement.id = scriptId;
        scriptElement.type = 'application/ld+json';
        document.head.appendChild(scriptElement);
      }
      const dataToInject = Array.isArray(structuredData)
        ? { '@context': 'https://schema.org', '@graph': structuredData }
        : structuredData;
      scriptElement.text = JSON.stringify(dataToInject, null, 2);
    } else if (scriptElement) {
      scriptElement.remove();
    }

    return () => {
      // Cleanup script on unmount if switching to a page without custom schema
      const existingScript = document.getElementById(scriptId);
      if (existingScript && !structuredData) {
        existingScript.remove();
      }
    };
  }, [title, description, canonicalPath, ogImage, ogType, isPublic, structuredData]);

  return null;
}
