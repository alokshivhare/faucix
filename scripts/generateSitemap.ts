/**
 * FAUCIX Bathware - Sitemap Generator Script
 * 
 * Generates public/sitemap.xml using the canonical production domain (https://faucix.com).
 * Includes all public indexable routes identified in src/App.tsx:
 *   - Static Public Pages (Home, Products, Collections, Guides, About, Why FAUCIX, Catalogue, Dealer Enquiry, Contact, Legal)
 *   - Category Landings (/products?category={categorySlug})
 *   - Dynamic Product Detail Pages (/products/{productSlug})
 *   - Dynamic Bathware Technical Guides (/guides/{guideSlug})
 * 
 * Strictly excludes:
 *   - /admin and /admin/* (Private portal)
 *   - /404 (Error page)
 *   - Internal preview or staging URLs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../src/data/bathwareData.js';
import { BATHWARE_GUIDES } from '../src/data/guidesData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://faucix.com';
const TODAY = new Date().toISOString().split('T')[0];

interface SitemapUrl {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: string;
}

// Private paths that must NEVER appear in the public sitemap
const FORBIDDEN_PATHS = ['/admin', '/404'];

function isPrivateOrExcluded(pathname: string): boolean {
  return FORBIDDEN_PATHS.some((forbidden) => pathname === forbidden || pathname.startsWith(`${forbidden}/`));
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateSitemapXml(): string {
  const urls: SitemapUrl[] = [];

  // 1. Static Public Pages from src/App.tsx
  const staticRoutes: { path: string; changefreq: SitemapUrl['changefreq']; priority: string }[] = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/products', changefreq: 'weekly', priority: '0.9' },
    { path: '/collections', changefreq: 'monthly', priority: '0.8' },
    { path: '/guides', changefreq: 'weekly', priority: '0.8' },
    { path: '/about', changefreq: 'monthly', priority: '0.7' },
    { path: '/why-faucix', changefreq: 'monthly', priority: '0.7' },
    { path: '/catalogue', changefreq: 'monthly', priority: '0.8' },
    { path: '/dealer-enquiry', changefreq: 'monthly', priority: '0.9' },
    { path: '/contact', changefreq: 'monthly', priority: '0.8' },
    { path: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
    { path: '/terms', changefreq: 'yearly', priority: '0.3' },
  ];

  for (const route of staticRoutes) {
    if (!isPrivateOrExcluded(route.path)) {
      const loc = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
      urls.push({
        loc,
        lastmod: TODAY,
        changefreq: route.changefreq,
        priority: route.priority,
      });
    }
  }

  // 2. Product Category Filtered Landings
  for (const cat of PRODUCT_CATEGORIES) {
    const rawPath = `/products?category=${cat.slug}`;
    if (!isPrivateOrExcluded(rawPath)) {
      urls.push({
        loc: `${SITE_URL}${rawPath}`,
        lastmod: TODAY,
        changefreq: 'weekly',
        priority: '0.8',
      });
    }
  }

  // 3. Technical & Educational Bathware Guides (/guides/:slug)
  for (const guide of BATHWARE_GUIDES) {
    const rawPath = `/guides/${guide.slug}`;
    if (!isPrivateOrExcluded(rawPath)) {
      urls.push({
        loc: `${SITE_URL}${rawPath}`,
        lastmod: guide.publishDate || TODAY,
        changefreq: 'monthly',
        priority: '0.7',
      });
    }
  }

  // 4. Dynamic Product Detail Pages (/products/:slug)
  for (const product of PRODUCTS) {
    const rawPath = `/products/${product.slug}`;
    if (!isPrivateOrExcluded(rawPath)) {
      urls.push({
        loc: `${SITE_URL}${rawPath}`,
        lastmod: TODAY,
        changefreq: 'weekly',
        priority: '0.8',
      });
    }
  }

  // Generate XML
  const xmlEntries = urls
    .map(
      (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries}
</urlset>
`;
}

// Execute and write file
export function writeSitemapFile(): void {
  const outputXml = generateSitemapXml();
  const outputPath = path.resolve(__dirname, '../public/sitemap.xml');

  fs.writeFileSync(outputPath, outputXml, 'utf-8');
  console.log(`✅ Successfully generated public/sitemap.xml with canonical origin: ${SITE_URL}`);
  console.log(`📁 File written to: ${outputPath}`);
  console.log(`📊 Total Indexable Public URLs: ${PRODUCTS.length + BATHWARE_GUIDES.length + PRODUCT_CATEGORIES.length + 11}`);
  console.log(`🔒 Excluded routes: /admin, /admin/*, /404`);
}

writeSitemapFile();
