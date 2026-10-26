import React, { useState, useMemo } from 'react';
import { Link } from '../context/RouterContext';
import { SEOHead } from '../components/SEOHead';
import { BATHWARE_GUIDES, GuideArticle } from '../data/guidesData';
import { SITE_URL, BRAND_SEO } from '../utils/seoConfig';
import { BookOpen, Clock, ArrowRight, CheckCircle2, ChevronRight, HelpCircle, Layers } from 'lucide-react';

export function GuidesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const list = Array.from(new Set(BATHWARE_GUIDES.map((g) => g.category)));
    return ['All', ...list];
  }, []);

  const filteredGuides = useMemo(() => {
    if (selectedCategory === 'All') return BATHWARE_GUIDES;
    return BATHWARE_GUIDES.filter((g) => g.category === selectedCategory);
  }, [selectedCategory]);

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
        name: 'Technical Guides',
        item: `${SITE_URL}/guides`,
      },
    ],
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      <SEOHead
        title="B2B Bathware Technical & Buying Guides | FAUCIX Bathware"
        description="Comprehensive engineering and selection guides for sanitary dealers, contractors, and plumbers. Learn how to choose PTMT taps, cistern types, seat covers, and connection pipes."
        canonicalPath="/guides"
        structuredData={breadcrumbsSchema}
      />

      {/* Hero Header */}
      <section className="bg-[#102A43] text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-700">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb Trail */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center space-x-2 text-xs text-slate-300">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3 h-3 text-slate-500" />
              </li>
              <li className="text-[#00CFC1] font-semibold" aria-current="page">
                Technical Guides
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00897B]/20 text-[#00CFC1] text-xs font-semibold tracking-wider uppercase mb-4 border border-[#00897B]/30">
              <BookOpen className="w-3.5 h-3.5" />
              Engineering & Practical Insights
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              B2B Bathware Technical & Buying Guides
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              In-depth technical resources crafted for plumbing contractors, hardware store owners, sanitary dealers, and architectural specifiers. Discover material benchmarks, cistern hydraulics, and smart inventory sourcing.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#00897B] text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGuides.map((guide) => (
            <article
              key={guide.slug}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 bg-slate-100 overflow-hidden border-b border-slate-100">
                  <img
                    src={guide.heroImage}
                    alt={guide.title}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition duration-300"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-[#102A43]/90 backdrop-blur-sm text-[#00CFC1] text-xs font-semibold px-2.5 py-1 rounded-md">
                    {guide.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {guide.readTime}
                    </span>
                    <span>•</span>
                    <span>Updated {guide.publishDate}</span>
                  </div>

                  <h2 className="text-lg font-bold text-[#102A43] group-hover:text-[#00897B] transition leading-snug mb-3">
                    <Link href={`/guides/${guide.slug}`}>
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-slate-600 line-clamp-3 mb-4 leading-relaxed">
                    {guide.subtitle}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00897B] group-hover:text-[#00695C] transition"
                >
                  Read Technical Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* B2B Sourcing Callout */}
        <section className="mt-16 bg-gradient-to-r from-[#102A43] to-[#1E3A8A] rounded-2xl text-white p-8 sm:p-12 shadow-sm border border-slate-700">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-[#00CFC1] font-semibold block mb-2">
              For Dealers & Trade Inquiries
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Looking for Wholesale Cistern & PTMT Supply for Your Business?
            </h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6">
              FAUCIX Bathware partners directly with sanitary retailers, plumbing supply stockists, and regional distributors across India. Receive master cartons with individual protective packaging, guaranteed trade margins, and technical support.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/dealer-enquiry"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#00897B] hover:bg-[#00796B] text-white font-semibold text-sm transition shadow-sm"
              >
                Apply for Dealership / Wholesale Order
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/catalogue"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-400 hover:bg-white/10 text-white font-semibold text-sm transition"
              >
                Download Product Catalogue
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
