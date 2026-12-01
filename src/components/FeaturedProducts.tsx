import React from 'react';
import { Link } from '../context/RouterContext';
import { useData } from '../context/DataContext';
import { Product } from '../data/bathwareData';
import { ProductImage } from './ProductImage';
import { ArrowRight, Check } from 'lucide-react';

export function FeaturedProducts() {
  const { products } = useData();

  // Flagship selection: Royal, Royal Gold, Premium, Classic cisterns, Metro+ tap, Golden+ swan tap, Prime health faucet, 70° pipe
  const featuredCodes = ['401', '402', '403', '404', '101', '205', '3001-W', 'CP-24'];
  const featured = featuredCodes
    .map((code) => products.find((p) => p.code === code))
    .filter((p): p is Product => Boolean(p));

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] block mb-2">
              Popular Trade Selections
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
              Explore Featured Products
            </h2>
          </div>
          <p className="text-sm text-[#64748B] max-w-md">
            Featuring flagship flushing cistern models (ROYAL, ROYAL GOLD, PREMIUM, CLASSIC), Metro+ faucets, and heat-tested connection pipes.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => {
            return (
              <div
                key={product.id}
                className="group flex flex-col justify-between bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden hover:border-[#0F172A]/30 transition-all duration-200 shadow-xs hover:shadow-md"
              >
                {/* Image Section */}
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-square w-full bg-[#FAFAFA] p-5 flex items-center justify-center border-b border-[#E2E8F0] overflow-hidden block"
                >
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    category={product.category}
                    code={product.code}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Model Code */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-md border border-[#E2E8F0] text-[11px] font-mono font-bold text-[#0F172A] shadow-2xs">
                    CODE: {product.code}
                  </div>

                  {product.modelFamily && (
                    <div className="absolute top-3 right-3 bg-[#0F172A] text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase shadow-2xs">
                      {product.modelFamily}
                    </div>
                  )}
                </Link>

                {/* Content Section */}
                <div className="p-5 flex flex-col justify-between flex-grow">
                  <div>
                    {/* Category label */}
                    <div className="text-[11px] font-semibold text-[#0D9488] uppercase tracking-wider mb-1">
                      {product.category}
                    </div>

                    <Link href={`/products/${product.slug}`} className="block group-hover:text-[#0D9488] transition-colors">
                      <h3 className="text-base font-bold text-[#0F172A] leading-snug line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>

                    {product.type && (
                      <p className="text-xs text-[#64748B] mt-0.5 line-clamp-1">
                        {product.type}
                      </p>
                    )}

                    {/* Pricing & Packaging specs */}
                    <div className="mt-3 py-2 px-3 bg-[#FAFAFA] rounded-xl border border-[#E2E8F0] flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] text-[#64748B] block">MRP</span>
                        <span className="text-sm font-bold text-[#0F172A] tabular-nums">
                          ₹{product.mrp}/-
                        </span>
                      </div>

                      {product.capacity && (
                        <div className="text-center">
                          <span className="text-[10px] text-[#64748B] block">Capacity</span>
                          <span className="text-xs font-semibold text-[#0F172A]">
                            {product.capacity}
                          </span>
                        </div>
                      )}

                      <div className="text-right">
                        <span className="text-[10px] text-[#64748B] block">Packaging</span>
                        <span className="text-xs font-semibold text-[#1E293B] tabular-nums">
                          {product.masterPackaging || product.innerPackaging || 'Carton Pack'}
                        </span>
                      </div>
                    </div>

                    {/* Key features */}
                    <ul className="mt-3 space-y-1">
                      {product.keyFeatures.slice(0, 2).map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-1.5 text-xs text-[#64748B]">
                          <Check className="w-3 h-3 text-[#0D9488] shrink-0" />
                          <span className="line-clamp-1">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Bar */}
        <div className="mt-12 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-[#0F172A] bg-[#FAFAFA] hover:bg-slate-100 border border-[#E2E8F0] rounded-lg transition-all shadow-xs"
          >
            <span>View Complete Product Directory</span>
            <ArrowRight className="w-4 h-4 text-[#0D9488]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
