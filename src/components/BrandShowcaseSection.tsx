import React from 'react';
import { Link } from '../context/RouterContext';
import { BRAND_CONFIG } from '../data/bathwareData';
import { ArrowRight, Flame, Droplets, Sparkles } from 'lucide-react';

export function BrandShowcaseSection() {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-[#E5EAEE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-2">
            DESIGN & CRAFTSMANSHIP
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#102A43] leading-tight">
            Thoughtful Design. Everyday Performance.
          </h2>
          <p className="text-sm sm:text-base text-[#667085] mt-3">
            Every FAUCIX product is conceived to withstand demanding water pressures, continuous daily operation, and temperature swings while maintaining clean, contemporary lines.
          </p>
        </div>

        {/* 2-Column Editorial Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Precision Polymer Engineering (Vanity & Faucets) */}
          <div className="group relative rounded-2xl overflow-hidden border border-[#E5EAEE] bg-[#F4F7F8] flex flex-col justify-between shadow-xs">
            <div className="relative aspect-16/10 w-full overflow-hidden">
              <img
                src={BRAND_CONFIG.assets.goldenPoster}
                alt="FAUCIX Golden Series Luxury Vanity Faucet"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/70 via-transparent to-transparent" />
            </div>

            <div className="p-8 flex flex-col justify-between flex-grow bg-white">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#00CFC1] uppercase tracking-wider mb-2">
                  <Droplets className="w-4 h-4" />
                  <span>Fluid Dynamics & Smooth Operation</span>
                </div>
                <h3 className="text-xl font-bold text-[#102A43] mb-3">
                  Ergonomic Knobs & Splash-Resistant Flow
                </h3>
                <p className="text-sm text-[#667085] leading-relaxed">
                  Engineered with calibrated aerators and high-precision quarter-turn valves, our bib taps and swan neck faucets deliver an even stream of water that reduces splashing and minimizes internal wear.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E5EAEE] flex items-center justify-between">
                <span className="text-xs font-medium text-[#667085]">Metro+ & Golden Series</span>
                <Link
                  href="/collections"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102A43] hover:text-[#00CFC1] transition-colors"
                >
                  <span>Explore Series</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2: Heat Resistant Connection Pipes (Tested upto 70°C) */}
          <div className="group relative rounded-2xl overflow-hidden border border-[#E5EAEE] bg-[#F4F7F8] flex flex-col justify-between shadow-xs">
            <div className="relative aspect-16/10 w-full overflow-hidden">
              <img
                src={BRAND_CONFIG.assets.pipesPoster}
                alt="FAUCIX Connection Pipes Tested upto 70°C"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/70 via-transparent to-transparent" />
            </div>

            <div className="p-8 flex flex-col justify-between flex-grow bg-white">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#00CFC1] uppercase tracking-wider mb-2">
                  <Flame className="w-4 h-4" />
                  <span>Tested up to 70°C Heat Resistance</span>
                </div>
                <h3 className="text-xl font-bold text-[#102A43] mb-3">
                  Tougher Fittings. Longer Flow.
                </h3>
                <p className="text-sm text-[#667085] leading-relaxed">
                  Real life domestic plumbing requires pipes that handle pressurized geyser hot water cycles. FAUCIX braided connection pipes are heat-tested up to 70°C, providing peace of mind against burst accidents and leaks.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E5EAEE] flex items-center justify-between">
                <span className="text-xs font-medium text-[#667085]">Available in White & Black</span>
                <Link
                  href="/products?category=connection-pipes-and-waste-pipes"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102A43] hover:text-[#00CFC1] transition-colors"
                >
                  <span>View Specifications</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
