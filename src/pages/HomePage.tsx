import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { BrandIntroduction } from '../components/BrandIntroduction';
import { CollectionsSection } from '../components/CollectionsSection';
import { WhyFaucixSection } from '../components/WhyFaucixSection';
import { CatalogueCTA } from '../components/CatalogueCTA';
import { DealerEnquiryCTA } from '../components/DealerEnquiryCTA';
import { SEOHead } from '../components/SEOHead';
import { SITE_URL, BRAND_SEO } from '../utils/seoConfig';

export function HomePage() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BRAND_SEO.name,
    legalName: BRAND_SEO.legalName,
    url: `${SITE_URL}/`,
    logo: BRAND_SEO.logoUrl,
    description: BRAND_SEO.siteDescription,
    email: BRAND_SEO.officialEmail,
    telephone: BRAND_SEO.salesPhone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BRAND_SEO.address.streetAddress,
      addressLocality: BRAND_SEO.address.addressLocality,
      addressRegion: BRAND_SEO.address.addressRegion,
      postalCode: BRAND_SEO.address.postalCode,
      addressCountry: BRAND_SEO.address.addressCountry,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BRAND_SEO.salesPhone,
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: BRAND_SEO.supportPhone,
        contactType: 'customer support',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: BRAND_SEO.name,
    description: BRAND_SEO.siteDescription,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/products?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <div className="flex flex-col w-full">
      <SEOHead
        title="FAUCIX Bathware | Premium Flushing Cisterns & Bathroom Fittings"
        description="Official website of FAUCIX Bathware. Discover reliable flushing cisterns, PTMT taps & showers, toilet seat covers, connection pipes, and B2B dealer opportunities in India."
        canonicalPath="/"
        structuredData={[organizationSchema, websiteSchema]}
      />
      {/* 1. Hero Banner: Brand Positioning & Primary CTAs */}
      <HeroSection />

      {/* 2. About FAUCIX: Core Identity, OEM Quality Model & Trade Focus */}
      <BrandIntroduction />

      {/* 3. The SINGLE place on Homepage featuring Collections and leading directly to the Product Directory */}
      <CollectionsSection />

      {/* 4. Why FAUCIX: B2B Advantages, Durability Standards & Trade Terms */}
      <WhyFaucixSection />

      {/* 5. Catalogue CTA: Official 2026 PDF Download & WhatsApp Delivery */}
      <CatalogueCTA />

      {/* 6. Trade Partner CTA: Dealer & Distributor Network Enrollment */}
      <DealerEnquiryCTA />
    </div>
  );
}
