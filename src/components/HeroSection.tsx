import React from 'react';
import { Link } from '../context/RouterContext';
import { BRAND_CONFIG } from '../data/bathwareData';
import { ArrowRight, ShieldCheck, Box, Award, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative bg-white overflow-hidden border-b border-[#E5EAEE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & Intent */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Small Brand Descriptor */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1]">
                FAUCIX BATHWARE
              </span>
              <span className="text-[#E5EAEE]" aria-hidden="true">·</span>
              <span className="text-xs font-medium text-[#667085]">
                B2B Sanitary & Plumbing Solutions
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#102A43] leading-[1.12] mb-6 text-balance">
              Designed for Performance.{' '}
              <span className="text-[#102A43]">Crafted for Elegance.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#667085] leading-relaxed max-w-2xl mb-8">
              Discover premium flushing and sanitary solutions designed for everyday reliability,
              practical functionality, and contemporary bathrooms.
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#102A43] hover:bg-[#102A43]/90 active:scale-[0.99] rounded-lg transition-all shadow-xs"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 text-[#00CFC1]" />
              </Link>

              <Link
                href="/dealer-enquiry"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#102A43] bg-[#F4F7F8] hover:bg-[#DDF8F6] active:scale-[0.99] border border-[#E5EAEE] rounded-lg transition-all"
              >
                <span>Become a Dealer</span>
              </Link>
            </div>

            {/* Unboxed Trust Signals */}
            <div className="pt-6 border-t border-[#E5EAEE] w-full grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-[#667085]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00CFC1] shrink-0" />
                <span className="font-medium text-[#263238]">Tested for Daily Durability</span>
              </div>
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-[#00CFC1] shrink-0" />
                <span className="font-medium text-[#263238]">Organized Carton Packs</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <Sparkles className="w-4 h-4 text-[#00CFC1] shrink-0" />
                <span className="font-medium text-[#263238]">Dealer Trade Focused</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Impact Bathware Showcase Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#E5EAEE] shadow-sm bg-[#F4F7F8] aspect-4/5 sm:aspect-square lg:aspect-4/5 group">
              <img
                src={BRAND_CONFIG.assets.cisternPoster}
                alt="FAUCIX Flushing Cistern, Seat Covers, and Bathroom Solutions"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
              />

              {/* Minimal caption tag */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xs p-4 rounded-xl border border-[#E5EAEE] shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold text-[#102A43]">
                  <span>FAUCIX Flushing & Sanitary Range</span>
                  <span className="text-[#00CFC1]">Cleaner · Smarter</span>
                </div>
                <p className="text-[11px] text-[#667085] mt-1">
                  Engineered cisterns, ergonomic EWC seat covers & precision health faucets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
