import React from 'react';
import { Link } from '../context/RouterContext';
import { BRAND_VALUES } from '../data/bathwareData';
import { ShieldCheck, Wrench, Layers, Users, TrendingUp, Headphones, ArrowRight } from 'lucide-react';

export function WhyFaucixSection() {
  const icons = [ShieldCheck, Wrench, Layers, Users, TrendingUp, Headphones];

  return (
    <section className="py-16 lg:py-24 bg-[#FAFAFA] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-2">
            THE FAUCIX ADVANTAGE
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A] leading-tight text-balance">
            Quality in Focus. Trust in Every Connection.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] mt-3">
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
                className="bg-white p-7 rounded-2xl border border-[#E2E8F0] shadow-2xs hover:border-[#CBD5E1] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#FAFAFA] border border-[#E2E8F0] text-[#0F172A] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[#0D9488]" />
                  </div>

                  <h3 className="text-base font-bold text-[#0F172A] mb-2">
                    {val.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    {val.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0] text-[11px] font-semibold text-[#0F172A] flex items-center justify-between">
                  <span className="text-[#64748B]">Standardized Trade Policy</span>
                  <span className="text-[#0D9488] font-mono">0{idx + 1}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/why-faucix"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#0D9488] transition-colors"
          >
            <span>Learn More About Our Quality Policies & Mission</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
