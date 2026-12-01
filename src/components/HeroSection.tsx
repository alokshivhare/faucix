import React from 'react';
import { Link } from '../context/RouterContext';
import { BRAND_CONFIG } from '../data/bathwareData';
import { ArrowRight, ShieldCheck, Box, Award, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative bg-white overflow-hidden border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Typography & Intent */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Small Brand Descriptor */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                FAUCIX BATHWARE
              </span>
              <span className="text-[#E2E8F0]" aria-hidden="true">·</span>
              <span className="text-xs font-medium text-[#64748B]">
                B2B Sanitary & Plumbing Solutions
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0F172A] leading-[1.12] mb-6 text-balance">
              Designed for Performance.{' '}
              <span className="text-[#0F172A]">Crafted for Elegance.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl mb-8">
              Discover premium flushing and sanitary solutions designed for everyday reliability,
              practical functionality, and contemporary bathrooms.
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] active:scale-[0.99] rounded-lg transition-all shadow-xs"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 text-white/80" />
              </Link>

              <Link
                href="/dealer-enquiry"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#0F172A] bg-[#FAFAFA] hover:bg-white active:scale-[0.99] border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-lg transition-all shadow-2xs"
              >
                <span>Become a Dealer</span>
              </Link>
            </div>

            {/* Unboxed Trust Signals */}
            <div className="pt-6 border-t border-[#E2E8F0] w-full grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-[#64748B]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" />
                <span className="font-medium text-[#1E293B]">Tested for Daily Durability</span>
              </div>
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-[#0D9488] shrink-0" />
                <span className="font-medium text-[#1E293B]">Organized Carton Packs</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <Sparkles className="w-4 h-4 text-[#0D9488] shrink-0" />
                <span className="font-medium text-[#1E293B]">Dealer Trade Focused</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Impact Bathware Showcase Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm bg-[#FAFAFA] aspect-4/5 sm:aspect-square lg:aspect-4/5 group">
              <img
                src={BRAND_CONFIG.assets.cisternPoster}
                alt="FAUCIX Flushing Cistern, Seat Covers, and Bathroom Solutions"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
              />

              {/* Minimal caption tag */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xs p-4 rounded-xl border border-[#E2E8F0] shadow-xs">
                <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]">
                  <span>FAUCIX Flushing & Sanitary Range</span>
                  <span className="text-[#0D9488]">Cleaner · Smarter</span>
                </div>
                <p className="text-[11px] text-[#64748B] mt-1">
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
