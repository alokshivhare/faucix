import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { BrandIntroduction } from '../components/BrandIntroduction';
import { CollectionsSection } from '../components/CollectionsSection';
import { WhyFaucixSection } from '../components/WhyFaucixSection';
import { CatalogueCTA } from '../components/CatalogueCTA';
import { DealerEnquiryCTA } from '../components/DealerEnquiryCTA';

export function HomePage() {
  return (
    <div className="flex flex-col w-full">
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
