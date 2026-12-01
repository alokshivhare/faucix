import React from 'react';
import { Link } from '../context/RouterContext';
import { BRAND_CONFIG } from '../data/bathwareData';
import { ArrowUpRight, Phone, Building2, Store, Truck, ShieldCheck } from 'lucide-react';

export function DealerEnquiryCTA() {
  const channelBenefits = [
    {
      icon: Store,
      title: 'For Retailers & Showrooms',
      text: 'Attractive retail display support, steady margin structure, and popular moving models.',
    },
    {
      icon: Building2,
      title: 'For Wholesalers & Distributors',
      text: 'Bulk master packaging, territory priority, prompt dispatches, and competitive B2B rates.',
    },
    {
      icon: Truck,
      title: 'For Builders & Contractors',
      text: 'Consistent batch supply for residential and commercial multi-unit installations.',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAFAFA] border border-[#E2E8F0] rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-2">
              B2B TRADE OPPORTUNITY
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.15] mb-4 text-balance">
              Grow Your Business with FAUCIX
            </h2>

            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed mb-8">
              Connect with FAUCIX Bathware to explore dealer, distributor, and retail business opportunities.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link
                href="/dealer-enquiry"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] active:scale-[0.99] rounded-lg transition-all shadow-xs"
              >
                <span>Become a Dealer</span>
                <ArrowUpRight className="w-4 h-4 text-white/80" />
              </Link>

              <a
                href={`tel:${BRAND_CONFIG.salesPhoneTel}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#0F172A] bg-white hover:bg-[#FAFAFA] border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-lg transition-all shadow-2xs"
              >
                <Phone className="w-4 h-4 text-[#0D9488]" />
                <span>Talk to Our Sales Team</span>
              </a>
            </div>
          </div>

          {/* 3 Channel Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[#E2E8F0]">
            {channelBenefits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center shrink-0 shadow-2xs">
                    <Icon className="w-4 h-4 text-[#0D9488]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
