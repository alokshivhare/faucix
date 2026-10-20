import React from 'react';
import { Link } from '../context/RouterContext';
import { PRODUCT_CATEGORIES } from '../data/bathwareData';
import { ArrowRight } from 'lucide-react';

export function ProductCategoryGrid() {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-[#E5EAEE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-2">
              CATALOGUE DIRECTORY
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Complete Bathware Solutions
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102A43] hover:text-[#00CFC1] transition-colors"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Categories Grid (Asymmetric layout: 1st & 3rd categories can take slight prominence or 3-4 column grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCT_CATEGORIES.map((cat, idx) => {
            const isFeaturedCategory = idx === 0 || idx === 2; // Taps and Flushing Cisterns
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5EAEE] bg-white hover:border-[#00CFC1]/60 transition-all duration-200 shadow-xs hover:shadow-md ${
                  isFeaturedCategory ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''
                }`}
              >
                {/* Image Container with Consistent Aspect Ratio */}
                <div className="relative w-full aspect-16/10 overflow-hidden bg-[#F4F7F8]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  
                  {/* Category count indicator (quiet unboxed) */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#102A43] shadow-xs">
                    {cat.productCount} Models
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-5 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#102A43] group-hover:text-[#00CFC1] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#667085] mt-1.5 line-clamp-2 leading-relaxed">
                      {cat.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E5EAEE] flex items-center justify-between text-xs font-semibold text-[#102A43] group-hover:text-[#00CFC1] transition-colors">
                    <span>Explore Models</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
