/**
 * FAUCIX Bathware - Centralized SEO Configuration & Keyword Mapping
 * Final Production Domain: https://faucix.com
 */

export const SITE_URL = 'https://faucix.com';

export const BRAND_SEO = {
  name: 'FAUCIX Bathware',
  legalName: 'Faucix Bathware Pvt. Ltd.',
  shortName: 'FAUCIX',
  tagline: 'Designed for Performance. Crafted for Elegance.',
  siteDescription:
    'FAUCIX Bathware is an Indian B2B bathware brand supplying high-performance flushing cisterns, PTMT taps and faucets, toilet seat covers, heat-resistant connection pipes, and plumbing hardware.',
  officialEmail: 'info@faucix.com',
  salesPhone: '+91 96308 99231',
  supportPhone: '+91 93010 39572',
  salesPhoneTel: '+919630899231',
  supportPhoneTel: '+919301039572',
  logoUrl: `${SITE_URL}/assets/aistudio/Faucix1_b5f36a42.png`,
  defaultOgImage: `${SITE_URL}/assets/catalogue_pages/page_13_cisterns_1.png`,
  address: {
    streetAddress: 'B-896, Behind Hotel Subh Mangal Grand, Anand Nagar',
    addressLocality: 'Gwalior',
    addressRegion: 'Madhya Pradesh',
    postalCode: '474012',
    addressCountry: 'IN',
  },
};

/**
 * Check if the application is currently running on the final production host.
 */
export function isProductionHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  return host === 'faucix.com' || host === 'www.faucix.com';
}

/**
 * Returns environment-aware robots meta content.
 * 
 * DEVELOPMENT / PREVIEW (Google AI Studio, localhost, etc.):
 *   Always 'noindex, nofollow, noarchive' to prevent premature search indexing
 *   of preview URLs.
 * 
 * PRODUCTION (faucix.com):
 *   Public pages: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
 *   Private / Admin pages: 'noindex, nofollow'
 */
export function getRobotsDirective(isPublicPage: boolean = true): string {
  // If not on production domain, strictly noindex
  if (!isProductionHost()) {
    return 'noindex, nofollow, noarchive';
  }

  // On production domain:
  if (!isPublicPage) {
    return 'noindex, nofollow';
  }

  return 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
}

/**
 * Generate absolute canonical URL strictly starting with https://faucix.com
 */
export function getCanonicalUrl(path: string = ''): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  // Strip trailing slashes except for root
  if (cleanPath.length > 1 && cleanPath.endsWith('/')) {
    return `${SITE_URL}${cleanPath.slice(0, -1)}`;
  }
  return `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;
}

/**
 * B2B Bathware Keyword Map
 * Connects strategic search intents to authentic FAUCIX pages.
 */
export const KEYWORD_MAP = [
  {
    topic: 'Brand & General Bathware',
    targetKeywords: ['FAUCIX Bathware', 'FAUCIX bathroom fittings', 'bathware products'],
    canonicalPath: '/',
    pageTitle: 'FAUCIX Bathware | Premium Flushing Cisterns & Bathroom Fittings',
    metaDescription:
      'Official website of FAUCIX Bathware. Discover reliable flushing cisterns, PTMT taps & showers, toilet seat covers, connection pipes, and B2B dealer opportunities in India.',
  },
  {
    topic: 'Complete Product Directory',
    targetKeywords: ['Bathware products', 'bathroom fittings and accessories'],
    canonicalPath: '/products',
    pageTitle: 'Bathware Products & Sanitary Fittings Directory | FAUCIX Bathware',
    metaDescription:
      'Browse the complete FAUCIX product directory. Over 55+ commercial-grade bathroom fittings, PTMT taps, flushing cisterns, connection pipes, and sanitary hardware.',
  },
  {
    topic: 'Flushing Cisterns Category',
    targetKeywords: ['Flushing cisterns', 'side-handle flushing cisterns', 'top-push flushing cisterns'],
    canonicalPath: '/products?category=flushing-cisterns',
    pageTitle: 'Flushing Cisterns (Side-Handle, Top-Push & Dual-Flush) | FAUCIX',
    metaDescription:
      'Explore FAUCIX flushing cisterns: Royal (8.5L with air freshener), Royal Gold (10L with air freshener), Premium (10L top-push), and Classic dual-flush cisterns for dealers.',
  },
  {
    topic: 'PTMT Taps & Faucets Category',
    targetKeywords: ['PTMT taps', 'PTMT taps and showers', 'PTMT bathroom fittings'],
    canonicalPath: '/products?category=ptmt-taps-and-showers',
    pageTitle: 'PTMT Taps, Faucets & Overhead Showers | FAUCIX Bathware',
    metaDescription:
      'High-grade engineering polymer PTMT taps, bib taps, pillar cocks, and overhead showers built for Indian water conditions and long-term leak-free service.',
  },
  {
    topic: 'Toilet Seat Covers Category',
    targetKeywords: ['Toilet seat covers', 'bathroom toilet seat covers'],
    canonicalPath: '/products?category=toilet-seat-covers',
    pageTitle: 'Toilet Seat Covers (EWC & Anglo-Indian) | FAUCIX Bathware',
    metaDescription:
      'Heavy-duty toilet seat covers for European Water Closets (EWC) and Anglo-Indian sanitary pans with durable hinge mounts and stain-resistant finishes.',
  },
  {
    topic: 'Pipes & Fittings Category',
    targetKeywords: ['Bathroom connection pipes', 'waste pipes', 'plumbing accessories', 'sink couplings'],
    canonicalPath: '/products?category=connection-pipes-and-waste-pipes',
    pageTitle: 'Heat Resistant Connection Pipes (70°C) & Waste Pipes | FAUCIX',
    metaDescription:
      'Braided connection pipes tested up to 70°C for geysers and washbasins, collapsible waste pipes, and stainless steel fasteners for professional plumbers.',
  },
  {
    topic: 'B2B Trade & Dealership Enquiries',
    targetKeywords: [
      'Bathware dealer opportunities',
      'bathware distributor enquiries',
      'wholesale bathware sourcing',
      'bathware products for retailers',
    ],
    canonicalPath: '/dealer-enquiry',
    pageTitle: 'Bathware Dealership & Wholesale Distributor Enquiries | FAUCIX',
    metaDescription:
      'Partner with FAUCIX Bathware. Competitive distributor margins, structured carton packaging, reliable supply, and marketing support for sanitary retailers in India.',
  },
  {
    topic: 'Educational Buying Guides',
    targetKeywords: ['How to choose PTMT taps', 'flushing cistern types', 'connection pipe guide'],
    canonicalPath: '/guides',
    pageTitle: 'B2B Bathware Technical & Buying Guides | FAUCIX Bathware',
    metaDescription:
      'Practical guides for plumbing retailers, contractors, and homeowners. Learn how to select PTMT taps, flushing cisterns, toilet seat covers, and connection pipes.',
  },
];
