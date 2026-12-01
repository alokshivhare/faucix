import React from 'react';
import { Link } from '../context/RouterContext';
import { PRODUCT_CATEGORIES } from '../data/bathwareData';
import { ArrowRight } from 'lucide-react';

export function ProductCategoryGrid() {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] block mb-2">
              Catalogue Directory
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
              Complete Bathware Solutions
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#0D9488] transition-colors"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 text-[#0D9488]" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCT_CATEGORIES.map((cat, idx) => {
            const isFeaturedCategory = idx === 0 || idx === 2; // Taps and Flushing Cisterns
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.slug}`}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#E2E8F0] bg-white hover:border-[#0F172A]/30 transition-all duration-200 shadow-xs hover:shadow-md ${
                  isFeaturedCategory ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''
                }`}
              >
                {/* Image Container */}
                <div className="relative w-full aspect-16/10 overflow-hidden bg-[#FAFAFA]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
                  
                  {/* Category count indicator */}
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#0F172A] border border-[#E2E8F0] shadow-xs">
                    {cat.productCount} Models
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-5 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A] group-hover:text-[#0D9488] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#64748B] mt-1.5 line-clamp-2 leading-relaxed">
                      {cat.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-[#0F172A] group-hover:text-[#0D9488] transition-colors">
                    <span>Explore Models</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform text-[#0D9488]" />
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
