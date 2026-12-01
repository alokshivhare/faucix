import React from 'react';
import { Link } from '../context/RouterContext';
import { COLLECTIONS } from '../data/bathwareData';
import { ArrowRight, Check, Layers, Sparkles } from 'lucide-react';

export function CollectionsSection() {
  // Put Cisterns & Sanitary first as per FAUCIX core brand positioning, then other series
  const sortedCollections = [...COLLECTIONS].sort((a, b) => {
    if (a.slug === 'cisterns-sanitary') return -1;
    if (b.slug === 'cisterns-sanitary') return 1;
    return 0;
  });

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-[#E2E8F0]" id="collections">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D9488] mb-2.5">
              <Layers className="w-4 h-4" />
              <span>CURATED PRODUCT FAMILIES</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Explore Our Collections
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-2 leading-relaxed">
              Discover our engineered bathware series — curated by product family and designed for water efficiency, leak-free operation, and commercial distribution.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0F172A] bg-[#FAFAFA] hover:bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-lg transition-all shadow-2xs shrink-0"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 text-[#0F172A]" />
          </Link>
        </div>

        {/* Collections Grid - Responsive 3-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedCollections.map((col) => (
            <div
              key={col.id}
              className="group flex flex-col justify-between bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden hover:border-[#CBD5E1] transition-all duration-300 shadow-2xs hover:shadow-md"
            >
              {/* Image banner with clickable link to product page filtered by this collection */}
              <Link
                href={`/products?collection=${col.slug}`}
                className="relative aspect-16/10 w-full overflow-hidden bg-[#FAFAFA] block cursor-pointer"
              >
                <img
                  src={col.bannerImage}
                  alt={col.name}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/30 to-transparent flex flex-col justify-end p-5 text-white">
                  <span className="text-[11px] font-bold tracking-wider uppercase text-[#F0FDFA] mb-0.5">
                    {col.name}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {col.tagline}
                  </h3>
                </div>

                {/* Quiet badge */}
                <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md text-[10px] font-bold text-[#0F172A] shadow-xs flex items-center gap-1 border border-[#E2E8F0]">
                  <Sparkles className="w-3 h-3 text-[#0D9488]" />
                  <span>Series</span>
                </div>
              </Link>

              {/* Body Content */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed mb-4 line-clamp-3">
                    {col.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-2 mb-6">
                    {col.highlightSpecs.slice(0, 3).map((spec, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-[#1E293B]">
                        <Check className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                        <span className="line-clamp-1">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct CTA leading to Product Page */}
                <div className="pt-4 border-t border-[#E2E8F0]">
                  <Link
                    href={`/products?collection=${col.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 text-xs font-semibold text-[#0F172A] bg-[#FAFAFA] group-hover:bg-[#0F172A] group-hover:text-white border border-[#E2E8F0] group-hover:border-[#0F172A] rounded-xl transition-all duration-200"
                  >
                    <span>View {col.name} Products</span>
                    <ArrowRight className="w-3.5 h-3.5 text-current transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Clean, dedicated bottom banner leading directly to the full Product Directory */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#FAFAFA] border border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-bold text-[#0F172A]">
              Looking for Individual Models & Trade Specifications?
            </h4>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1">
              Explore our full directory of 61+ models with verified MRPs, model codes, master packaging quantities, and technical drawings.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-xl transition-all shadow-xs shrink-0"
          >
            <span>Explore Full Product Directory</span>
            <ArrowRight className="w-4 h-4 text-white/80" />
          </Link>
        </div>
      </div>
    </section>
  );
}
