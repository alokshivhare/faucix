import React from 'react';
import { Link } from '../context/RouterContext';
import { useData } from '../context/DataContext';
import { COLLECTIONS } from '../data/bathwareData';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SITE_URL } from '../utils/seoConfig';

export function CollectionsPage() {
  const { products } = useData();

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
        name: 'Collections',
        item: `${SITE_URL}/collections`,
      },
    ],
  };

  return (
    <div className="w-full bg-[#F4F7F8] min-h-screen">
      <SEOHead
        title="Bathware Collections (Royal, Metro+, Golden+, PTMT) | FAUCIX"
        description="Explore FAUCIX Bathware design collections: Royal Cistern Series, Metro+ & Golden+ Faucets, and PTMT engineering polymer lines for B2B dealers and developers."
        canonicalPath="/collections"
        structuredData={breadcrumbsSchema}
      />
      {/* Header */}
      <section className="bg-[#102A43] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-3">
              CURATED PRODUCT LINES
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
              FAUCIX Bathware Collections
            </h1>
            <p className="text-base sm:text-lg text-[#DDF8F6]/80 leading-relaxed">
              Explore our organized design families crafted for residential bathrooms, luxury vanity counters, and commercial plumbing projects.
            </p>
          </div>
        </div>
      </section>

      {/* Collections List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="space-y-12">
          {COLLECTIONS.map((col, idx) => {
            const count = products.filter((p) => p.collectionSlug === col.slug).length;
            const isReversed = idx % 2 === 1;

            return (
              <div
                key={col.id}
                className="bg-white rounded-3xl border border-[#E5EAEE] overflow-hidden shadow-xs hover:border-[#00CFC1]/60 transition-all duration-300"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Image Banner */}
                  <div className={`lg:col-span-6 relative aspect-16/10 lg:aspect-4/3 overflow-hidden bg-[#F4F7F8] ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <img
                      src={col.bannerImage}
                      alt={col.name}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-md text-xs font-bold text-[#102A43] shadow-xs">
                      {count > 0 ? `${count} Active Products` : 'Curated Line'}
                    </div>
                  </div>

                  {/* Information */}
                  <div className={`lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-2">
                        COLLECTION 0{idx + 1}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43] mb-2">
                        {col.name}
                      </h2>
                      <h3 className="text-sm font-semibold text-[#667085] mb-4">
                        {col.tagline}
                      </h3>
                      <p className="text-sm text-[#667085] leading-relaxed mb-6">
                        {col.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                        {col.highlightSpecs.map((spec, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-2 text-xs text-[#263238]">
                            <Check className="w-3.5 h-3.5 text-[#00CFC1] shrink-0" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-[#E5EAEE] flex items-center justify-between">
                      <Link
                        href={`/products?collection=${col.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#102A43] hover:bg-[#102A43]/90 rounded-lg transition-colors shadow-xs"
                      >
                        <span>View {col.name} Range</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#00CFC1]" />
                      </Link>

                      <Link
                        href="/dealer-enquiry"
                        className="text-xs font-semibold text-[#667085] hover:text-[#102A43]"
                      >
                        Enquire Trade Stock
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
