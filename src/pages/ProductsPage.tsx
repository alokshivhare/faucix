import React, { useState, useMemo, useEffect } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import { useData } from '../context/DataContext';
import { PRODUCT_CATEGORIES, COLLECTIONS, BRAND_CONFIG, Product } from '../data/bathwareData';
import { ProductImage } from '../components/ProductImage';
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  Check,
  X,
  FileText,
  Download,
  ShieldCheck,
  Package,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SITE_URL } from '../utils/seoConfig';

export function ProductsPage() {
  const { queryParam, openEnquiryModal } = useRouter();
  const { products } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  // Sync category & collection query parameter from URL
  useEffect(() => {
    const cat = queryParam('category');
    if (cat) {
      setSelectedCategory(cat);
    }
    const col = queryParam('collection');
    if (col) {
      setSelectedCollection(col);
    }
  }, [queryParam]);

  // Current active category object
  const activeCategoryObj = useMemo(() => {
    if (selectedCategory === 'all') return null;
    return PRODUCT_CATEGORIES.find((c) => c.slug === selectedCategory) || null;
  }, [selectedCategory]);

  // Current active collection object
  const activeCollectionObj = useMemo(() => {
    if (selectedCollection === 'all') return null;
    return COLLECTIONS.find((col) => col.slug === selectedCollection) || null;
  }, [selectedCollection]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.code.toLowerCase().includes(q) ||
        (product.modelFamily && product.modelFamily.toLowerCase().includes(q)) ||
        (product.type && product.type.toLowerCase().includes(q)) ||
        product.category.toLowerCase().includes(q) ||
        product.collection.toLowerCase().includes(q) ||
        product.keyFeatures.some((f) => f.toLowerCase().includes(q));

      const matchesCategory =
        selectedCategory === 'all' || product.categorySlug === selectedCategory;

      const matchesCollection =
        selectedCollection === 'all' || product.collectionSlug === selectedCollection;

      return matchesSearch && matchesCategory && matchesCollection;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.mrp - b.mrp;
      if (sortBy === 'price-desc') return b.mrp - a.mrp;
      return 0;
    });
  }, [searchQuery, selectedCategory, selectedCollection, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedCollection('all');
    setSortBy('default');
  };

  const hasActiveFilters = searchQuery !== '' || selectedCategory !== 'all' || selectedCollection !== 'all' || sortBy !== 'default';

  const seoDetails = useMemo(() => {
    if (selectedCategory === 'flushing-cisterns') {
      return {
        title: 'Flushing Cisterns (Side-Handle, Top-Push & Dual-Flush) | FAUCIX',
        description: 'Explore FAUCIX flushing cisterns: Royal (8.5L with air freshener), Royal Gold (10L with air freshener), Premium (10L top-push), and Classic dual-flush cisterns for dealers.',
        canonicalPath: '/products?category=flushing-cisterns',
      };
    }
    if (selectedCategory === 'ptmt-taps-and-showers') {
      return {
        title: 'PTMT Taps, Faucets & Overhead Showers | FAUCIX Bathware',
        description: 'High-grade engineering polymer PTMT taps, bib taps, pillar cocks, and overhead showers built for Indian water conditions and long-term leak-free service.',
        canonicalPath: '/products?category=ptmt-taps-and-showers',
      };
    }
    if (selectedCategory === 'toilet-seat-covers') {
      return {
        title: 'Toilet Seat Covers (EWC & Anglo-Indian) | FAUCIX Bathware',
        description: 'Heavy-duty toilet seat covers for European Water Closets (EWC) and Anglo-Indian sanitary pans with durable hinge mounts and stain-resistant finishes.',
        canonicalPath: '/products?category=toilet-seat-covers',
      };
    }
    if (selectedCategory === 'connection-pipes-and-waste-pipes') {
      return {
        title: 'Heat Resistant Connection Pipes (70°C) & Waste Pipes | FAUCIX',
        description: 'Braided connection pipes tested up to 70°C for geysers and washbasins, collapsible waste pipes, and stainless steel fasteners for professional plumbers.',
        canonicalPath: '/products?category=connection-pipes-and-waste-pipes',
      };
    }
    if (activeCategoryObj) {
      return {
        title: `${activeCategoryObj.name} | FAUCIX Bathware Product Directory`,
        description: `Explore commercial-grade ${activeCategoryObj.name} by FAUCIX Bathware. B2B dealer packaging, competitive trade margins, and reliable delivery across India.`,
        canonicalPath: `/products?category=${activeCategoryObj.slug}`,
      };
    }
    return {
      title: 'Bathware Products & Sanitary Fittings Directory | FAUCIX Bathware',
      description: 'Browse the complete FAUCIX product directory. Over 55+ commercial-grade bathroom fittings, PTMT taps, flushing cisterns, connection pipes, and sanitary hardware.',
      canonicalPath: '/products',
    };
  }, [selectedCategory, activeCategoryObj]);

  const breadcrumbsSchema = useMemo(() => {
    const list: any[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Products',
        item: `${SITE_URL}/products`,
      },
    ];
    if (activeCategoryObj) {
      list.push({
        '@type': 'ListItem',
        position: 3,
        name: activeCategoryObj.name,
        item: `${SITE_URL}/products?category=${activeCategoryObj.slug}`,
      });
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: list,
    };
  }, [activeCategoryObj]);

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen pb-16">
      <SEOHead
        title={seoDetails.title}
        description={seoDetails.description}
        canonicalPath={seoDetails.canonicalPath}
        structuredData={breadcrumbsSchema}
      />
      {/* Premium Page Introduction */}
      <section className="bg-white text-[#0F172A] py-12 lg:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-3">
              COMPLETE PRODUCT DIRECTORY
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F172A] mb-4 text-balance">
              Engineered Bathware & Sanitary Solutions
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed mb-6">
              Explore our full catalogue of flushing cisterns, faucets, toilet seat covers, heat-resistant connection pipes, and installation hardware. Formulated for longevity and packaged for B2B trade distribution.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#64748B] pt-4 border-t border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
                <span className="text-[#1E293B]">Verified Buyer’s Guide Pricing</span>
              </div>
              <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-[#0D9488]" />
                <span className="text-[#1E293B]">Standardized Master Cartons</span>
              </div>
              <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
              <a
                href={BRAND_CONFIG.assets.cataloguePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0F172A] font-semibold hover:text-[#0D9488] flex items-center gap-1 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>Download PDF Guide</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Search, Filter & Controls Surface */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xs p-5 sm:p-6 mb-8 space-y-5">
          {/* Top row: Search input, Sort select, Reset button */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search Input */}
            <div className="md:col-span-8 relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by product name, model (e.g. Royal, Classic), code (101, 401)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 text-xs text-[#1E293B] bg-[#FAFAFA] rounded-lg border border-[#E2E8F0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F172A]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] p-1"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Price Sort */}
            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2.5 text-xs text-[#1E293B] bg-[#FAFAFA] rounded-lg border border-[#E2E8F0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0F172A]"
              >
                <option value="default">Sort by: Default Catalog</option>
                <option value="price-asc">MRP: Low to High</option>
                <option value="price-desc">MRP: High to Low</option>
              </select>
            </div>

            {/* Reset */}
            <div className="md:col-span-1 flex justify-end">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs text-[#64748B] hover:text-[#0F172A] underline font-medium whitespace-nowrap"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Buttons (The 7 defined categories) */}
          <div className="pt-3 border-t border-[#E2E8F0]">
            <div className="flex items-center justify-between mb-2 text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
              <span>Filter by Category</span>
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="text-[#0D9488] hover:underline normal-case font-medium"
                >
                  Show all categories
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#0F172A] text-white shadow-xs'
                    : 'bg-[#FAFAFA] text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0]/70'
                }`}
              >
                All Products ({products.length})
              </button>

              {PRODUCT_CATEGORIES.map((cat) => {
                const count = products.filter((p) => p.categorySlug === cat.slug).length;
                const isSelected = selectedCategory === cat.slug;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#0F172A] text-white shadow-xs'
                        : 'bg-[#FAFAFA] text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0]/70'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-[#E2E8F0] text-[#64748B]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collection Filter Buttons */}
          <div className="pt-3 border-t border-[#E2E8F0] mt-3">
            <div className="flex items-center justify-between mb-2 text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
              <span>Filter by Collection Family</span>
              {selectedCollection !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCollection('all')}
                  className="text-[#0D9488] hover:underline normal-case font-medium"
                >
                  Show all collections
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                type="button"
                onClick={() => setSelectedCollection('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                  selectedCollection === 'all'
                    ? 'bg-[#0F172A] text-white shadow-2xs'
                    : 'bg-[#FAFAFA] text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0]/70'
                }`}
              >
                All Collections
              </button>

              {COLLECTIONS.map((col) => {
                const count = products.filter((p) => p.collectionSlug === col.slug).length;
                const isSelected = selectedCollection === col.slug;

                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => setSelectedCollection(col.slug)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#0F172A] text-white shadow-2xs'
                        : 'bg-[#FAFAFA] text-[#64748B] hover:text-[#0F172A] hover:bg-[#E2E8F0]/70'
                    }`}
                  >
                    <span>{col.name}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-[#E2E8F0] text-[#64748B]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Collection Header Strip when a collection is selected */}
        {activeCollectionObj && !activeCategoryObj && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488] mb-1">
                COLLECTION DIRECTORY
              </div>
              <h2 className="text-xl font-bold text-[#0F172A]">
                {activeCollectionObj.name}
              </h2>
              <p className="text-xs text-[#64748B] mt-1 max-w-xl">
                {activeCollectionObj.description}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openEnquiryModal(`Collection: ${activeCollectionObj.name}`)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors shadow-xs"
              >
                Enquire {activeCollectionObj.name}
              </button>
            </div>
          </div>
        )}

        {/* Category Header Strip when a category is selected */}
        {activeCategoryObj && (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488] mb-1">
                CATEGORY DIRECTORY
              </div>
              <h2 className="text-xl font-bold text-[#0F172A]">
                {activeCategoryObj.name}
              </h2>
              <p className="text-xs text-[#64748B] mt-1 max-w-xl">
                {activeCategoryObj.shortDescription}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openEnquiryModal(`Category: ${activeCategoryObj.name}`)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors shadow-xs"
              >
                Enquire {activeCategoryObj.name}
              </button>
              <a
                href={BRAND_CONFIG.assets.cataloguePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs font-semibold text-[#0F172A] bg-[#FAFAFA] hover:bg-white border border-[#E2E8F0] rounded-lg transition-colors flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>Download Specs</span>
              </a>
            </div>
          </div>
        )}

        {/* Active Results Summary */}
        <div className="flex items-center justify-between text-xs text-[#64748B] mb-4 px-1">
          <span>
            Showing <strong className="text-[#0F172A] font-bold">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'}
            {searchQuery && (
              <span>
                {' '}
                matching "<span className="text-[#0F172A] font-semibold">{searchQuery}</span>"
              </span>
            )}
          </span>

          <span className="hidden sm:inline-block text-[11px]">
            Trade & wholesale carton assistance:{' '}
            <a
              href={`tel:${BRAND_CONFIG.salesPhoneTel}`}
              className="text-[#0F172A] font-semibold hover:underline"
            >
              {BRAND_CONFIG.salesPhone}
            </a>
          </span>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#E2E8F0] p-12 text-center max-w-lg mx-auto shadow-2xs my-8">
            <div className="w-14 h-14 rounded-2xl bg-[#FAFAFA] border border-[#E2E8F0] flex items-center justify-center mx-auto mb-4">
              <SlidersHorizontal className="w-6 h-6 text-[#64748B]" />
            </div>
            <h3 className="text-lg font-bold text-[#0F172A] mb-1">No Matching Products Found</h3>
            <p className="text-xs text-[#64748B] leading-relaxed max-w-xs mx-auto mb-6">
              We couldn't find any products matching your current search or category filter. Try clearing your search term or selecting another category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-2.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors shadow-xs"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          /* Products Responsive Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col justify-between bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden hover:border-[#0F172A]/40 transition-all duration-200 shadow-2xs hover:shadow-md"
              >
                {/* Product Image Container (strictly object-contain, non-distorting) */}
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-square w-full bg-[#FAFAFA] p-6 flex items-center justify-center border-b border-[#E2E8F0] overflow-hidden block"
                >
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    category={product.category}
                    code={product.code}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Product Code */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-md border border-[#E2E8F0] text-[11px] font-mono font-bold text-[#0F172A] shadow-2xs">
                    CODE: {product.code}
                  </div>

                  {product.modelFamily && (
                    <div className="absolute top-3 right-3 bg-[#0F172A] text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase shadow-2xs">
                      {product.modelFamily}
                    </div>
                  )}
                </Link>

                {/* Content Details */}
                <div className="p-5 flex flex-col justify-between flex-grow">
                  <div>
                    {/* Unboxed Category metadata */}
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

                    {/* Commercial Pricing & Packaging Strip */}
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

                    {/* Features Snippet */}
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
            ))}
          </div>
        )}

        {/* Category-Specific Enquiry Bottom Callout */}
        <div className="mt-12 bg-white rounded-3xl border border-[#E2E8F0] p-8 sm:p-10 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-1">
              B2B TRADE DIRECTORY
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
              Need Full Trade Price Lists & Dealer Terms?
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed">
              Contact our sales desk to receive complete carton pricing, territory exclusivity guidelines, and delivery timelines for your city.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/dealer-enquiry"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors shadow-xs"
            >
              <span>Apply for Dealership</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0D9488]" />
            </Link>

            <a
              href={`tel:${BRAND_CONFIG.salesPhoneTel}`}
              className="px-5 py-3 text-xs font-semibold text-[#0F172A] bg-[#FAFAFA] hover:bg-white border border-[#E2E8F0] rounded-lg transition-colors"
            >
              Call {BRAND_CONFIG.salesPhone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
