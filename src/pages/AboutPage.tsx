import React from 'react';
import { Link } from '../context/RouterContext';
import { BRAND_CONFIG, BRAND_VALUES } from '../data/bathwareData';
import { ShieldCheck, Target, HeartHandshake, CheckCircle2, ArrowRight, Building, Award, Check } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SITE_URL } from '../utils/seoConfig';

export function AboutPage() {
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
        name: 'About Us',
        item: `${SITE_URL}/about`,
      },
    ],
  };

  const values = [
    {
      title: 'Ethical Standards',
      desc: 'We conduct our business in an ethical manner and act as a good corporate citizen in all areas in which we operate.',
    },
    {
      title: 'Commitment to Quality',
      desc: 'We use the latest technology and have a robust quality policy to ensure high quality products are delivered to our customers.',
    },
    {
      title: 'Customer First',
      desc: 'We offer quality products at competitive prices, creating a valuable proposition for dealers and homeowners with reliable post-purchase assistance.',
    },
    {
      title: 'Best People',
      desc: 'We deploy experienced professionals equipped to design, inspect, and service trade customer requirements with promptness.',
    },
    {
      title: 'Respect',
      desc: 'We appreciate all individuals and partner identities, fostering an honest and mutually rewarding working environment.',
    },
    {
      title: 'Ownership',
      desc: 'We believe in accepting responsibility and ownership while embracing common growth goals with our dealer network.',
    },
  ];

  return (
    <div className="w-full bg-white text-[#1E293B]">
      <SEOHead
        title="About FAUCIX Bathware | Indian B2B Bathware Brand & Values"
        description="Learn about FAUCIX Bathware — an Indian B2B sanitary brand delivering commercial flushing cisterns, faucets, and plumbing fittings through disciplined OEM sourcing."
        canonicalPath="/about"
        structuredData={breadcrumbsSchema}
      />
      {/* Page Header */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-3">
              ABOUT FAUCIX BATHWARE
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F172A] leading-tight mb-4 text-balance">
              Designed for Performance.{' '}
              <span className="text-[#0D9488]">Crafted for Elegance.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
              FAUCIX Bathware is an Indian B2B bathware, sanitary products, and bathroom fittings brand delivering dependable flushing mechanisms, taps, and plumbing hardware to trade partners across the country.
            </p>
          </div>
        </div>
      </section>

      {/* Main Narrative & Business Model */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-2">
                OUR BACKGROUND & MODEL
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-5">
                Reliable Bath Fittings Through Dedicated OEM Sourcing
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#64748B] leading-relaxed">
                <p>
                  At FAUCIX Bathware, our business model centers on selecting top-tier OEM production partners to manufacture engineering polymer faucets, flushing cisterns, toilet seat covers, and flexible connection pipes according to our exact design and durability standards.
                </p>
                <p>
                  Rather than spreading resources thin across heavy machinery, we focus on rigorous component testing, hydrodynamic efficiency, packaging design, and distributor support. This enables our retail and distribution partners to offer modern, high-turnover bathware without compromising on quality or margin stability.
                </p>
                <p>
                  From residential bathrooms to commercial developments, every product bearing the FAUCIX name is engineered for leak-proof performance, smooth water control, and easy plumbing fitment.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap gap-6 text-xs text-[#1E293B] font-semibold">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                  <span>Verified OEM Partners</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                  <span>Strict Quality Audits</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                  <span>Direct Trade Dispatch</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-2xs bg-[#FAFAFA]">
                <img
                  src={BRAND_CONFIG.assets.cisternPoster}
                  alt="FAUCIX Bathroom Solutions"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission (Official from Page 2 of Buyer's Guide) */}
      <section className="py-16 bg-[#FAFAFA] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-white p-8 rounded-2xl border border-[#E2E8F0] shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-[#FAFAFA] border border-[#E2E8F0] text-[#0F172A] flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-[#0D9488]" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">Our Vision</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                To be a leading name in the Indian engineering polymer and bathware segment by sourcing world class products that offer delight to the customers and maximize bottom line for all our stakeholders.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white p-8 rounded-2xl border border-[#E2E8F0] shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-[#FAFAFA] border border-[#E2E8F0] text-[#0F172A] flex items-center justify-center mb-5">
                <HeartHandshake className="w-6 h-6 text-[#0D9488]" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">Our Mission</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                To bring innovative solutions in the Indian engineering polymer segment using the latest technology which benefits customers and society, thus creating sustainable and profitable growth for our partner network.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-2">
              GUIDING PRINCIPLES
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
              The Core Values Behind FAUCIX
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl border border-[#E2E8F0] bg-[#FAFAFA] hover:border-[#0F172A]/30 transition-colors"
              >
                <div className="text-xs font-bold text-[#0D9488] mb-2">0{idx + 1}</div>
                <h4 className="text-base font-bold text-[#0F172A] mb-2">{item.title}</h4>
                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Policy */}
      <section className="py-16 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-3">
              OFFICIAL QUALITY POLICY
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Continuous Improvement for Customer Delight
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-6">
              Continuous improvement for customer delight is the pillar of our quality policy. We at Faucix Bathware have a robust quality policy which continuously strives to be better than our last best by having manufacturing processes aligned to achieve zero-defect products.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2.5 text-xs font-medium text-white">
                <Check className="w-4 h-4 text-[#0D9488]" />
                <span>Timely dispatch</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-white">
                <Check className="w-4 h-4 text-[#0D9488]" />
                <span>Effective communication with customers</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-white">
                <Check className="w-4 h-4 text-[#0D9488]" />
                <span>Achieving team & partner satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-[#0F172A] mb-3">
            Interested in Partnering with FAUCIX?
          </h3>
          <p className="text-sm text-[#64748B] max-w-lg mx-auto mb-6">
            Join our expanding network of authorized dealers and distributors across India.
          </p>
          <Link
            href="/dealer-enquiry"
            className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg shadow-xs"
          >
            <span>Apply for Dealership</span>
            <ArrowRight className="w-4 h-4 text-[#0D9488]" />
          </Link>
        </div>
      </section>
    </div>
  );
}
