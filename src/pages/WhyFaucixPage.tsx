import React from 'react';
import { Link } from '../context/RouterContext';
import { BRAND_VALUES, BRAND_CONFIG } from '../data/bathwareData';
import {
  ShieldCheck,
  Wrench,
  Layers,
  Users,
  TrendingUp,
  Headphones,
  CheckCircle2,
  ArrowRight,
  Flame,
  Droplets,
  PackageCheck,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SITE_URL } from '../utils/seoConfig';

export function WhyFaucixPage() {
  const icons = [ShieldCheck, Wrench, Layers, Users, TrendingUp, Headphones];

  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Why FAUCIX',
        item: `${SITE_URL}/why-faucix`,
      },
    ],
  };

  const pillars = [
    {
      title: 'Precision Sourcing & Quality Standards',
      desc: 'We select certified OEM manufacturing facilities that adhere to rigorous testing for polymer density, leak resistance, and surface finish. Every batch is evaluated to ensure flawless fitting on site.',
      icon: ShieldCheck,
    },
    {
      title: 'Real-Life Heat Tolerance (Tested up to 70°C)',
      desc: 'Our connection pipes undergo continuous temperature testing up to 70°C, ensuring geyser and hot water compatibility without swelling, leakage, or sudden failure.',
      icon: Flame,
    },
    {
      title: 'Standardized Plumber-Friendly Fitments',
      desc: 'Universal 1/2" BSP threading, clean hex nuts, and smooth quarter-turn spindles ensure that plumbers can install FAUCIX products rapidly without complex modifications.',
      icon: Wrench,
    },
    {
      title: 'Structured Carton Packaging for Dealers',
      desc: 'Products are packaged in sturdy inner pouches/boxes and labeled master cartons (from 60 to 600 Pcs) designed for secure transit, clean shelf storage, and easy stock auditing.',
      icon: PackageCheck,
    },
  ];

  return (
    <div className="w-full bg-white text-[#1E293B] min-h-screen">
      <SEOHead
        title="Why Choose FAUCIX Bathware | B2B Quality & Trade Support"
        description="Discover the FAUCIX advantage: rigorous OEM quality standards, 70°C heat-resistant connection pipes, robust carton packaging, and dealer-first trade policies."
        canonicalPath="/why-faucix"
        structuredData={breadcrumbsSchema}
      />
      {/* Header */}
      <section className="bg-white py-14 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-3">
              THE FAUCIX PROMISE
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F172A] mb-4 text-balance">
              Quality in Focus.{' '}
              <span className="text-[#0D9488]">Trust in Every Connection.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
              Why leading bathware retailers, sanitary showrooms, and plumbing contractors partner with FAUCIX Bathware for their everyday installations.
            </p>
          </div>
        </div>
      </section>

      {/* The 6 Core Benefits */}
      <section className="py-16 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-2">
              SIX KEY PILLARS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              The Core Differentiators
            </h2>
            <p className="text-sm text-[#64748B] mt-2">
              Transparent, measurable business practices designed for trade longevity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BRAND_VALUES.map((val, idx) => {
              const Icon = icons[idx] || ShieldCheck;
              return (
                <div
                  key={idx}
                  className="bg-[#FAFAFA] p-8 rounded-2xl border border-[#E2E8F0] hover:border-[#0F172A]/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center mb-5 shadow-2xs">
                      <Icon className="w-5 h-5 text-[#0D9488]" />
                    </div>
                    <div className="text-xs font-mono font-bold text-[#64748B] mb-2">0{idx + 1}</div>
                    <h3 className="text-base font-bold text-[#0F172A] mb-2">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Technical Pillars */}
      <section className="py-16 lg:py-20 bg-[#FAFAFA] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-2">
              TECHNICAL & COMMERCIAL RIGOR
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Built for Indian Water Realities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white p-8 rounded-2xl border border-[#E2E8F0] shadow-2xs">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#FAFAFA] border border-[#E2E8F0] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#0D9488]" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#0F172A] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#64748B] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conversion Banner */}
      <section className="py-16 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to Build a Rewarding Bathware Business?
          </h2>
          <p className="text-sm text-[#94A3B8] max-w-lg mx-auto mb-8">
            Connect with our sales department to receive sample kits, regional dealership slots, and trade catalogues.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/dealer-enquiry"
              className="px-7 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#0D9488] hover:bg-[#0D9488]/90 rounded-lg shadow-xs"
            >
              Apply as Dealer / Distributor
            </Link>
            <Link
              href="/contact"
              className="px-7 py-3 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg"
            >
              Contact Sales Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
