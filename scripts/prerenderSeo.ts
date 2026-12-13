/**
 * FAUCIX Bathware - Build-time SEO prerender (Vite plugin)
 *
 * The site is a client-rendered React SPA, so without this step every URL
 * returns the same bare index.html. This plugin runs after `vite build` and
 * writes one static HTML file per public route (e.g. dist/about.html,
 * dist/products/<slug>.html) containing:
 *   - the route's own <title>, meta description, canonical URL, OpenGraph/Twitter tags
 *   - Schema.org JSON-LD (Organization, WebSite, Product, Article, BreadcrumbList)
 *   - crawlable fallback content (H1, summary, internal links) inside #root,
 *     which React replaces as soon as the app boots
 *
 * Search engines and link-preview bots therefore see correct, unique metadata
 * and real content on every page, even before (or without) running JavaScript.
 */

import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../src/data/bathwareData';
import { BATHWARE_GUIDES } from '../src/data/guidesData';

const SITE_URL = 'https://faucix.com';
const BRAND = 'FAUCIX Bathware';
const DEFAULT_IMAGE = `${SITE_URL}/assets/catalogue_pages/page_13_cisterns_1.png`;
const LOGO = `${SITE_URL}/assets/aistudio/Faucix1_b5f36a42.png`;

interface RouteSeo {
  path: string;
  title: string;
  description: string;
  h1: string;
  body?: string[];
  bullets?: string[];
  image?: string;
  ogType?: 'website' | 'article' | 'product';
  schema?: Record<string, unknown>[];
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const abs = (p?: string) => (!p ? DEFAULT_IMAGE : p.startsWith('http') ? p : `${SITE_URL}${p}`);
const canonical = (p: string) => (p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`);

const organizationSchema = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: BRAND,
  legalName: 'Faucix Bathware Pvt. Ltd.',
  url: `${SITE_URL}/`,
  logo: LOGO,
  email: 'info@faucix.com',
  telephone: '+91-9630899231',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'B-896, Behind Hotel Subh Mangal Grand, Anand Nagar',
    addressLocality: 'Gwalior',
    addressRegion: 'Madhya Pradesh',
    postalCode: '474012',
    addressCountry: 'IN',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91-9630899231',
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi'],
    },
  ],
};

const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: BRAND,
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-IN',
};

const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: canonical(it.path),
  })),
});

const MAIN_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Bathware Products' },
  ...PRODUCT_CATEGORIES.map((c) => ({ href: `/products?category=${c.slug}`, label: c.name })),
  { href: '/collections', label: 'Collections' },
  { href: '/guides', label: 'Buying Guides' },
  { href: '/catalogue', label: 'Product Catalogue' },
  { href: '/why-faucix', label: 'Why FAUCIX' },
  { href: '/about', label: 'About Us' },
  { href: '/dealer-enquiry', label: 'Dealer Enquiry' },
  { href: '/contact', label: 'Contact' },
];

function buildRoutes(): RouteSeo[] {
  const staticRoutes: RouteSeo[] = [
    {
      path: '/',
      title: 'FAUCIX Bathware | Premium Flushing Cisterns & Bathroom Fittings',
      description:
        'Official website of FAUCIX Bathware. Discover reliable flushing cisterns, PTMT taps & showers, toilet seat covers, connection pipes, and B2B dealer opportunities in India.',
      h1: 'FAUCIX Bathware – Flushing Cisterns, PTMT Taps & Bathroom Fittings',
      body: [
        'FAUCIX Bathware is an Indian B2B bathware brand supplying high-performance flushing cisterns, PTMT taps and faucets, toilet seat covers, heat-resistant connection pipes, and plumbing hardware to dealers, distributors and contractors across India.',
      ],
      bullets: PRODUCT_CATEGORIES.map((c) => `${c.name}: ${c.shortDescription}`),
      schema: [organizationSchema, websiteSchema],
    },
    {
      path: '/products',
      title: 'Bathware Products & Sanitary Fittings Directory | FAUCIX Bathware',
      description:
        'Browse the complete FAUCIX product directory: commercial-grade flushing cisterns, PTMT taps and showers, toilet seat covers, connection pipes, and sanitary hardware.',
      h1: 'FAUCIX Bathware Product Directory',
      bullets: PRODUCTS.map((p) => `${p.name} (Code: ${p.code}) – ${p.category}`),
      schema: [
        breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ]),
        {
          '@type': 'ItemList',
          itemListElement: PRODUCTS.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: canonical(`/products/${p.slug}`),
            name: p.name,
          })),
        },
      ],
    },
    {
      path: '/collections',
      title: 'Bathware Collections (Royal, Metro+, Golden+, PTMT) | FAUCIX',
      description:
        'Explore FAUCIX Bathware design collections: Royal Cistern Series, Metro+ & Golden+ Faucets, and PTMT engineering polymer lines for B2B dealers and developers.',
      h1: 'FAUCIX Bathware Collections',
    },
    {
      path: '/why-faucix',
      title: 'Why Choose FAUCIX Bathware | B2B Quality & Trade Support',
      description:
        'Discover the FAUCIX advantage: rigorous OEM quality standards, 70°C heat-resistant connection pipes, robust carton packaging, and dealer-first trade policies.',
      h1: 'Why Choose FAUCIX Bathware',
    },
    {
      path: '/catalogue',
      title: 'Official Bathware Product Catalogue 2026 (PDF) | FAUCIX',
      description:
        'Download or view the official 2026 FAUCIX Bathware product catalogue. Specifications, carton quantities, and technical details for flushing cisterns and taps.',
      h1: 'FAUCIX Bathware Product Catalogue 2026',
    },
    {
      path: '/dealer-enquiry',
      title: 'Bathware Dealership & Wholesale Distributor Enquiries | FAUCIX',
      description:
        'Partner with FAUCIX Bathware. Competitive distributor margins, structured carton packaging, reliable supply, and marketing support for sanitary retailers in India.',
      h1: 'Become a FAUCIX Bathware Dealer or Distributor',
    },
    {
      path: '/contact',
      title: 'Contact FAUCIX Bathware | Sales Desk & Gwalior Office',
      description:
        'Contact FAUCIX Bathware sales desk and head office in Gwalior. Phone: +91 96308 99231, Email: info@faucix.com. Dealer enquiries and product support.',
      h1: 'Contact FAUCIX Bathware',
      body: [
        'Sales: +91 96308 99231 · Email: info@faucix.com',
        'B-896, Behind Hotel Subh Mangal Grand, Anand Nagar, Gwalior, Madhya Pradesh 474012, India',
      ],
      schema: [organizationSchema],
    },
    {
      path: '/about',
      title: 'About FAUCIX Bathware | Indian B2B Bathware Brand & Values',
      description:
        'Learn about FAUCIX Bathware — an Indian B2B sanitary brand delivering commercial flushing cisterns, faucets, and plumbing fittings through disciplined OEM sourcing.',
      h1: 'About FAUCIX Bathware',
      schema: [organizationSchema],
    },
    {
      path: '/guides',
      title: 'B2B Bathware Technical & Buying Guides | FAUCIX Bathware',
      description:
        'Engineering and selection guides for sanitary dealers, contractors, and plumbers. Learn how to choose PTMT taps, cistern types, seat covers, and connection pipes.',
      h1: 'Bathware Technical & Buying Guides',
      bullets: BATHWARE_GUIDES.map((g) => g.title),
    },
    {
      path: '/privacy-policy',
      title: 'Privacy Policy | FAUCIX Bathware',
      description:
        'Official privacy policy of FAUCIX Bathware. Learn how we handle dealer applications, trade enquiries, and client data confidentiality.',
      h1: 'Privacy Policy',
    },
    {
      path: '/terms',
      title: 'Terms and Conditions | FAUCIX Bathware',
      description:
        'Official terms of trade and website usage for FAUCIX Bathware dealers, distributors, and buyers.',
      h1: 'Terms and Conditions',
    },
  ];

  const productRoutes: RouteSeo[] = PRODUCTS.map((p) => ({
    path: `/products/${p.slug}`,
    title: `${p.name} (Code: ${p.code}) | FAUCIX Bathware`,
    description: `${p.name} (Code: ${p.code}) by FAUCIX Bathware. ${
      p.description ? p.description.slice(0, 140) : 'Engineered sanitary solution'
    }. B2B dealer supply across India.`,
    h1: `${p.name} (Code: ${p.code})`,
    body: [p.description].filter(Boolean),
    bullets: p.keyFeatures,
    image: p.image,
    ogType: 'product',
    schema: [
      {
        '@type': 'Product',
        name: p.name,
        image: p.image ? abs(p.image) : undefined,
        description: p.description,
        sku: p.code,
        mpn: p.code,
        brand: { '@type': 'Brand', name: 'FAUCIX' },
        category: p.category,
        ...(p.specifications?.Material ? { material: p.specifications.Material } : {}),
        ...(p.modelFamily ? { model: p.modelFamily } : {}),
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: p.category, path: `/products?category=${p.categorySlug}` },
        { name: p.name, path: `/products/${p.slug}` },
      ]),
    ],
  }));

  const guideRoutes: RouteSeo[] = BATHWARE_GUIDES.map((g) => ({
    path: `/guides/${g.slug}`,
    title: `${g.title} | FAUCIX Technical Guides`,
    description: g.metaDescription,
    h1: g.title,
    body: [g.subtitle],
    bullets: g.tableOfContents.map((t) => t.title),
    image: g.heroImage,
    ogType: 'article',
    schema: [
      {
        '@type': 'Article',
        headline: g.title,
        description: g.metaDescription,
        image: abs(g.heroImage),
        mainEntityOfPage: canonical(`/guides/${g.slug}`),
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en-IN',
      },
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: g.title, path: `/guides/${g.slug}` },
      ]),
    ],
  }));

  return [...staticRoutes, ...productRoutes, ...guideRoutes];
}

function renderHead(r: RouteSeo): string {
  const url = canonical(r.path);
  const image = abs(r.image);
  const title = esc(r.title);
  const desc = esc(r.description);
  const robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const lines = [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${r.ogType ?? 'website'}" />`,
    `<meta property="og:site_name" content="${BRAND}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
  ];
  if (r.schema?.length) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': r.schema }).replace(/</g, '\\u003c');
    lines.push(`<script type="application/ld+json" id="faucix-seo-schema">${json}</script>`);
  }
  return lines.join('\n    ');
}

function renderBody(r: RouteSeo): string {
  const parts = [`<h1>${esc(r.h1)}</h1>`, `<p>${esc(r.description)}</p>`];
  for (const b of r.body ?? []) parts.push(`<p>${esc(b)}</p>`);
  if (r.bullets?.length) parts.push(`<ul>${r.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`);
  parts.push(
    `<nav aria-label="Site"><ul>${MAIN_LINKS.map(
      (l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`,
    ).join('')}</ul></nav>`,
  );
  return `<main class="max-w-3xl mx-auto px-4 py-10">${parts.join('')}</main>`;
}

export function prerenderSeo(): Plugin {
  let outDir = 'dist';
  return {
    name: 'faucix-prerender-seo',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const templatePath = path.join(outDir, 'index.html');
      if (!fs.existsSync(templatePath)) return;
      const template = fs.readFileSync(templatePath, 'utf8');
      const seoBlock = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
      if (!seoBlock.test(template)) {
        throw new Error('[prerender-seo] index.html is missing the <!-- seo:start --> / <!-- seo:end --> markers');
      }

      const routes = buildRoutes();
      for (const r of routes) {
        const html = template
          .replace(seoBlock, renderHead(r))
          .replace('<div id="root"></div>', `<div id="root">${renderBody(r)}</div>`);
        // "/" -> index.html, "/about" -> about.html, "/products/x" -> products/x.html
        // Netlify's pretty URLs serve /about from about.html without a redirect.
        const file = r.path === '/' ? 'index.html' : `${r.path.slice(1)}.html`;
        const dest = path.join(outDir, file);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, html);
      }

      // Untouched SPA shell for client-only routes (admin, unknown URLs).
      fs.writeFileSync(
        path.join(outDir, 'app-shell.html'),
        template.replace(
          seoBlock,
          `<title>${BRAND}</title>\n    <meta name="robots" content="noindex, follow" />`,
        ),
      );

      console.log(`[prerender-seo] wrote ${routes.length} prerendered pages`);
    },
  };
}
