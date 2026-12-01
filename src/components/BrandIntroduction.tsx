import React from 'react';
import { Link } from '../context/RouterContext';
import { BRAND_CONFIG } from '../data/bathwareData';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function BrandIntroduction() {
  const commitments = [
    'Engineered polymer materials offering longevity and corrosion resistance in Indian water conditions',
    'Practical, plumber-friendly installation standards with universal thread dimensions',
    'Strict product quality audits and batch inspection across all OEM partner facilities',
    'Dedicated support for bathware retailers, sanitary showrooms, and regional stockists',
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#FAFAFA] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Showcase */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-xs bg-white aspect-4/3 sm:aspect-16/10 lg:aspect-4/3">
              <img
                src={BRAND_CONFIG.assets.metroPoster}
                alt="FAUCIX Metro+ Faucet Quality Detail"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/75 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-xs uppercase tracking-wider text-[#F0FDFA] font-bold">
                  B2B Trade Commitment
                </span>
                <p className="text-sm font-medium text-white/95 mt-1">
                  Products built for everyday reliability and smooth water delivery.
                </p>
              </div>
            </div>
          </div>

          {/* Copy and CTA */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] mb-2">
              ABOUT FAUCIX
            </span>

            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight mb-5 text-balance">
              Built on Trust. Designed for Everyday Living.
            </h2>

            <p className="text-base text-[#64748B] leading-relaxed mb-4">
              FAUCIX Bathware is a specialized Indian bathware, sanitary products, and bathroom fittings brand dedicated to delivering dependable water solutions for modern homes and commercial projects.
            </p>

            <p className="text-base text-[#64748B] leading-relaxed mb-6">
              Operating through a disciplined OEM sourcing model, we partner with specialized production facilities to curate bath fittings that combine practical functionality with contemporary aesthetics. We work closely with dealers, distributors, and plumbing trade professionals to deliver consistent quality, prompt supply, and commercial value.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8">
              {commitments.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-[#1E293B]">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F172A] bg-white hover:bg-[#FAFAFA] border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-lg transition-all shadow-2xs"
            >
              <span>Discover Our Story</span>
              <ArrowRight className="w-4 h-4 text-[#0D9488]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
