import React, { useState } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import { useData } from '../context/DataContext';
import { BRAND_CONFIG, PRODUCT_CATEGORIES, Product } from '../data/bathwareData';
import { ProductGallery } from '../components/ProductGallery';
import { ProductImage } from '../components/ProductImage';
import {
  ArrowLeft,
  MessageCircle,
  Mail,
  Download,
  ShieldCheck,
  Check,
  Box,
  Truck,
  Calculator,
  ArrowRight,
  FileText,
  Building2,
  Package,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SITE_URL } from '../utils/seoConfig';

export function ProductDetailPage({ slug }: { slug: string }) {
  const { openEnquiryModal } = useRouter();
  const { products } = useData();

  const product = products.find((p) => p.slug === slug);
  const [cartonCount, setCartonCount] = useState<number>(5);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <SEOHead
          title="Product Not Found | FAUCIX Bathware"
          description="The requested bathware product could not be located in our product directory."
          canonicalPath={`/products/${slug}`}
          isPublic={false}
        />
        <div className="w-16 h-16 rounded-2xl bg-[#FAFAFA] border border-[#E2E8F0] flex items-center justify-center mx-auto mb-4">
          <Package className="w-8 h-8 text-[#64748B]" />
        </div>
        <h1 className="text-2xl font-bold text-[#0F172A] mb-2">Product Not Found</h1>
        <p className="text-sm text-[#64748B] mb-6 max-w-md mx-auto">
          The requested bathware product could not be located in the current product directory.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse All Products</span>
        </Link>
      </div>
    );
  }

  // Related products strictly from the same category
  const related = products.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 4);

  // Parse master carton quantity for B2B estimations
  const parseCartonQty = (str?: string) => {
    if (!str) return 50;
    const match = str.match(/\d+/);
    return match ? parseInt(match[0], 10) : 50;
  };

  const unitsPerCarton = parseCartonQty(product.masterPackaging || product.innerPackaging);
  const totalUnits = cartonCount * unitsPerCarton;

  // Build images list for the gallery
  const galleryImages: string[] = [];
  if (product.image) galleryImages.push(product.image);
  if (product.gallery && product.gallery.length > 0) {
    product.gallery.forEach((img) => {
      if (!galleryImages.includes(img)) galleryImages.push(img);
    });
  }

  // Handle WhatsApp direct prefilled enquiry
  const handleWhatsappEnquiry = () => {
    const text = encodeURIComponent(
      `Hello FAUCIX Team, I am enquiring about trade terms for:\nProduct: ${product.name} (Code: ${product.code})\nCategory: ${product.category}\n${product.type ? `Type: ${product.type}\n` : ''}${product.capacity ? `Capacity: ${product.capacity}\n` : ''}Estimated Requirement: ${cartonCount} Master Cartons (${totalUnits} Units)\nOfficial Website: faucix.com`
    );
    window.open(`https://wa.me/${BRAND_CONFIG.salesPhoneClean}?text=${text}`, '_blank');
  };

  // Handle category catalogue request
  const handleCategoryCatalogueRequest = () => {
    const text = encodeURIComponent(
      `Hello FAUCIX Team, please share the official catalogue and dealer price list for ${product.category} (${product.name}).`
    );
    window.open(`https://wa.me/${BRAND_CONFIG.salesPhoneClean}?text=${text}`, '_blank');
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image ? (product.image.startsWith('http') ? product.image : `${SITE_URL}${product.image}`) : undefined,
    description: product.description,
    sku: product.code,
    mpn: product.code,
    brand: {
      '@type': 'Brand',
      name: 'FAUCIX',
    },
    category: product.category,
    ...(product.specifications?.Material ? { material: product.specifications.Material } : {}),
    ...(product.modelFamily ? { model: product.modelFamily } : {}),
  };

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
        name: 'Products',
        item: `${SITE_URL}/products`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.category,
        item: `${SITE_URL}/products?category=${product.categorySlug}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: product.name,
        item: `${SITE_URL}/products/${product.slug}`,
      },
    ],
  };

  const pageDescription = `${product.name} (Code: ${product.code}) by FAUCIX Bathware. ${product.description ? product.description.slice(0, 140) : 'Engineered sanitary solution'}. B2B dealer supply across India.`;

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen py-8 lg:py-12">
      <SEOHead
        title={`${product.name} (Code: ${product.code}) | FAUCIX Bathware`}
        description={pageDescription}
        canonicalPath={`/products/${product.slug}`}
        ogImage={product.image}
        ogType="product"
        structuredData={[productSchema, breadcrumbsSchema]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category-Specific Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-[#64748B] mb-6 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-[#0F172A] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/products" className="hover:text-[#0F172A] transition-colors">
            Products
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/products?category=${product.categorySlug}`}
            className="hover:text-[#0F172A] font-medium transition-colors"
          >
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A] font-semibold">{product.name}</span>
        </nav>

        {/* Product Main Container */}
        <div className="bg-white rounded-3xl border border-[#E2E8F0] overflow-hidden shadow-2xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-10">
            {/* Left: Product Image Gallery */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <ProductGallery
                images={galleryImages}
                productName={product.name}
                category={product.category}
                code={product.code}
              />

              {/* Verified Quality Signal */}
              <div className="mt-6 w-full p-4 rounded-xl bg-[#FAFAFA] border border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span className="font-medium text-[#1E293B]">
                    Verified FAUCIX Specification
                  </span>
                </div>
                <span className="text-[11px] font-mono font-semibold text-[#0F172A]">
                  CODE: {product.code}
                </span>
              </div>
            </div>

            {/* Right: Product Details & Trade Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                {/* Unboxed Metadata: Category & Collection */}
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D9488] mb-2">
                  <Link
                    href={`/products?category=${product.categorySlug}`}
                    className="hover:underline"
                  >
                    {product.category}
                  </Link>
                  <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                  <Link
                    href={`/products?collection=${product.collectionSlug}`}
                    className="text-[#64748B] hover:text-[#0F172A] transition-colors"
                  >
                    {product.collection}
                  </Link>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-2 text-balance">
                  {product.name}
                </h1>

                {product.type && (
                  <p className="text-sm font-semibold text-[#0D9488] mb-3">
                    {product.type}
                  </p>
                )}

                <p className="text-sm text-[#64748B] leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Commercial Price & Packaging Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-[#FAFAFA] rounded-2xl border border-[#E2E8F0] mb-6">
                  {product.mrp > 0 && (
                    <div>
                      <span className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider block">
                        Maximum Retail Price
                      </span>
                      <span className="text-lg font-bold text-[#0F172A] tabular-nums">
                        ₹{product.mrp}/-
                      </span>
                    </div>
                  )}

                  {product.capacity && (
                    <div>
                      <span className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider block">
                        Reservoir Capacity
                      </span>
                      <span className="text-xs font-bold text-[#0F172A]">
                        {product.capacity}
                      </span>
                    </div>
                  )}

                  {product.masterPackaging ? (
                    <div>
                      <span className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider block">
                        Master Carton
                      </span>
                      <span className="text-xs font-semibold text-[#1E293B] tabular-nums">
                        {product.masterPackaging}
                      </span>
                    </div>
                  ) : product.innerPackaging ? (
                    <div>
                      <span className="text-[10px] font-semibold text-[#64748B] uppercase tracking-wider block">
                        Inner Packaging
                      </span>
                      <span className="text-xs font-semibold text-[#1E293B] tabular-nums">
                        {product.innerPackaging}
                      </span>
                    </div>
                  ) : null}
                </div>

                {/* Confirmed Key Features */}
                {product.keyFeatures && product.keyFeatures.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-3">
                      Confirmed Key Features
                    </h3>
                    <ul className="space-y-2">
                      {product.keyFeatures.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-[#1E293B]">
                          <Check className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Specifications Table (Strictly showing only confirmed available fields) */}
                {product.specifications && Object.keys(product.specifications).length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-3">
                      Technical Specifications
                    </h3>
                    <div className="border border-[#E2E8F0] rounded-xl overflow-hidden text-xs">
                      {Object.entries(product.specifications)
                        .filter(([_, val]) => val && val.trim() !== '')
                        .map(([key, val], idx) => (
                          <div
                            key={key}
                            className={`flex items-center justify-between px-3.5 py-2.5 ${
                              idx % 2 === 0 ? 'bg-[#FAFAFA]' : 'bg-white'
                            }`}
                          >
                            <span className="text-[#64748B] font-medium">{key}</span>
                            <span className="text-[#0F172A] font-semibold text-right tabular-nums">
                              {val}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {/* B2B Wholesale Carton Estimator */}
                <div className="p-4 bg-[#FAFAFA] border border-[#E2E8F0] rounded-2xl mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                      <Calculator className="w-4 h-4 text-[#0D9488]" />
                      <span>B2B Wholesale Carton Estimator</span>
                    </span>
                    <span className="text-[11px] text-[#64748B]">
                      ~{unitsPerCarton} Pcs / Carton
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 text-xs text-[#1E293B]">
                      <span>Master Cartons:</span>
                      <input
                        type="number"
                        min="1"
                        max="500"
                        value={cartonCount}
                        onChange={(e) => setCartonCount(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-16 px-2.5 py-1 text-xs text-center font-bold bg-white border border-[#CBD5E1] rounded-md focus:outline-hidden focus:ring-1 focus:ring-[#0F172A]"
                      />
                    </div>
                    <div className="h-4 w-px bg-[#CBD5E1]" />
                    <div className="text-xs text-[#0F172A]">
                      Total Order Size: <strong className="font-bold">{totalUnits} Units</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* B2B Trade Action Buttons */}
              <div className="pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleWhatsappEnquiry}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 text-[#0D9488]" />
                  <span>Enquire About This Product</span>
                </button>

                <button
                  type="button"
                  onClick={() => openEnquiryModal(`${product.name} (Code: ${product.code})`)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold text-[#0F172A] bg-[#FAFAFA] hover:bg-white border border-[#E2E8F0] rounded-lg transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#0D9488]" />
                  <span>Request Dealer Quote</span>
                </button>

                <button
                  type="button"
                  onClick={handleCategoryCatalogueRequest}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors ml-auto"
                >
                  <FileText className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>Request Catalogue</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Category-Specific Action Strip (No need to navigate back to homepage) */}
        <div className="mt-8 bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-bold text-[#0F172A]">
              Exploring {product.category}?
            </h4>
            <p className="text-xs text-[#64748B] mt-0.5">
              Download the official category brochure or connect with our regional sales desk for bulk project rates.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={`/products?category=${product.categorySlug}`}
              className="px-4 py-2 text-xs font-semibold text-[#0F172A] bg-[#FAFAFA] hover:bg-white border border-[#E2E8F0] rounded-lg transition-colors"
            >
              All {product.category}
            </Link>
            <a
              href={BRAND_CONFIG.assets.cataloguePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] rounded-lg hover:bg-[#1E293B] transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>Full 2026 PDF</span>
            </a>
          </div>
        </div>

        {/* Related Products from same category */}
        {related.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-[#0F172A]">
                Related {product.category}
              </h3>
              <Link
                href={`/products?category=${product.categorySlug}`}
                className="text-xs font-semibold text-[#0F172A] hover:text-[#0D9488] flex items-center gap-1"
              >
                <span>View All {product.category}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.slug}`}
                  className="bg-white rounded-xl border border-[#E2E8F0] p-4 hover:border-[#0F172A]/40 transition-all shadow-2xs flex flex-col justify-between group"
                >
                  <div className="aspect-square w-full bg-[#FAFAFA] rounded-lg p-4 flex items-center justify-center mb-3 overflow-hidden">
                    <ProductImage
                      src={rel.image}
                      alt={rel.name}
                      category={rel.category}
                      code={rel.code}
                      className="group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#64748B] block">
                      CODE: {rel.code}
                    </span>
                    <h4 className="text-sm font-bold text-[#0F172A] line-clamp-1 group-hover:text-[#0D9488] transition-colors">
                      {rel.name}
                    </h4>
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="font-bold text-[#0F172A] tabular-nums">
                        MRP: ₹{rel.mrp}/-
                      </span>
                      <span className="text-[11px] text-[#0D9488] font-semibold group-hover:translate-x-0.5 transition-transform">
                        View Details →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
