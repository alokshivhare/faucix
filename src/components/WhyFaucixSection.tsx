import React from 'react';
import { Link } from '../context/RouterContext';
import { BRAND_VALUES } from '../data/bathwareData';
import { ShieldCheck, Wrench, Layers, Users, TrendingUp, Headphones, ArrowRight } from 'lucide-react';

export function WhyFaucixSection() {
  const icons = [ShieldCheck, Wrench, Layers, Users, TrendingUp, Headphones];

  return (
    <section className="py-16 lg:py-24 bg-[#F4F7F8] border-b border-[#E5EAEE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-2">
            THE FAUCIX ADVANTAGE
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#102A43] leading-tight text-balance">
            Quality in Focus. Trust in Every Connection.
          </h2>
          <p className="text-sm sm:text-base text-[#667085] mt-3">
            Designed for plumbing performance and structured for healthy dealer and distributor partnerships.
          </p>
        </div>

        {/* 6 Benefit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRAND_VALUES.map((val, idx) => {
            const Icon = icons[idx] || ShieldCheck;
            return (
              <div
                key={idx}
                className="bg-white p-7 rounded-xl border border-[#E5EAEE] shadow-xs hover:border-[#00CFC1]/60 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#DDF8F6] text-[#102A43] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[#00CFC1]" />
                  </div>

                  <h3 className="text-base font-bold text-[#102A43] mb-2">
                    {val.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
                    {val.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5EAEE]/60 text-[11px] font-semibold text-[#102A43] flex items-center justify-between">
                  <span>Standardized Trade Policy</span>
                  <span className="text-[#00CFC1]">0{idx + 1}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/why-faucix"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#102A43] hover:text-[#00CFC1] transition-colors"
          >
            <span>Learn More About Our Quality Policies & Mission</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
