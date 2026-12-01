import React from 'react';
import { Link } from '../context/RouterContext';
import { SEOHead } from '../components/SEOHead';
import { BATHWARE_GUIDES, GuideArticle } from '../data/guidesData';
import { NotFoundPage } from './NotFoundPage';
import { SITE_URL, BRAND_SEO } from '../utils/seoConfig';
import {
  ChevronRight,
  Clock,
  Calendar,
  Share2,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  ArrowLeft,
  ShieldCheck,
  Building2,
} from 'lucide-react';

export function GuideDetailPage({ slug }: { slug: string }) {
  const guide = BATHWARE_GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    return <NotFoundPage />;
  }

  const relatedGuides = BATHWARE_GUIDES.filter((g) => g.slug !== slug).slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/guides/${guide.slug}`,
    },
    headline: guide.title,
    description: guide.metaDescription,
    image: guide.heroImage.startsWith('http') ? guide.heroImage : `${SITE_URL}${guide.heroImage}`,
    datePublished: guide.publishDate,
    dateModified: guide.publishDate,
    author: {
      '@type': 'Organization',
      name: 'FAUCIX Technical Engineering Team',
      url: `${SITE_URL}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: BRAND_SEO.name,
      logo: {
        '@type': 'ImageObject',
        url: BRAND_SEO.logoUrl,
      },
    },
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
        name: 'Technical Guides',
        item: `${SITE_URL}/guides`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.title,
        item: `${SITE_URL}/guides/${guide.slug}`,
      },
    ],
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen pb-20">
      <SEOHead
        title={`${guide.title} | FAUCIX Technical Guides`}
        description={guide.metaDescription}
        canonicalPath={`/guides/${guide.slug}`}
        ogImage={guide.heroImage}
        ogType="article"
        structuredData={[articleSchema, breadcrumbsSchema]}
      />

      {/* Breadcrumb Header */}
      <section className="bg-white text-[#1E293B] pt-8 pb-12 px-4 sm:px-6 lg:px-8 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center space-x-2 text-xs text-[#64748B] flex-wrap">
              <li>
                <Link href="/" className="hover:text-[#0F172A] transition">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3 h-3 text-[#CBD5E1]" />
              </li>
              <li>
                <Link href="/guides" className="hover:text-[#0F172A] transition">
                  Technical Guides
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3 h-3 text-[#CBD5E1]" />
              </li>
              <li className="text-[#0D9488] font-semibold truncate max-w-[200px] sm:max-w-none" aria-current="page">
                {guide.category}
              </li>
            </ol>
          </nav>

          <span className="inline-block bg-[#FAFAFA] border border-[#E2E8F0] text-[#0D9488] text-xs font-semibold px-2.5 py-1 rounded mb-4">
            {guide.category}
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-4 leading-tight">
            {guide.title}
          </h1>
          <p className="text-base sm:text-lg text-[#64748B] leading-relaxed mb-6">
            {guide.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#64748B] border-t border-[#E2E8F0] pt-4">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
              Published: {guide.publishDate}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
              {guide.readTime}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#0D9488]" />
              By FAUCIX Technical Advisory
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Article Body (8 cols on lg) */}
          <main className="lg:col-span-8">
            {/* Featured Image */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-4 mb-8 shadow-2xs">
              <div className="relative h-64 sm:h-80 bg-[#FAFAFA] rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src={guide.heroImage}
                  alt={guide.title}
                  className="max-h-full max-w-full object-contain p-4"
                />
              </div>
            </div>

            {/* Executive Summary */}
            <div className="bg-[#FAFAFA] border-l-4 border-[#0D9488] border border-[#E2E8F0] p-5 rounded-r-xl mb-8">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#0D9488] mb-2">
                Executive Technical Summary
              </h2>
              <p className="text-[#1E293B] text-sm sm:text-base leading-relaxed">
                {guide.summary}
              </p>
            </div>

            {/* Intro Paragraph */}
            <div className="prose prose-slate max-w-none text-[#1E293B] text-base leading-relaxed mb-10">
              <p>{guide.content.intro}</p>
            </div>

            {/* Sections */}
            <div className="space-y-12">
              {guide.content.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4 pb-2 border-b border-[#E2E8F0]">
                    {section.heading}
                  </h2>
                  <div className="space-y-4 text-[#1E293B] text-base leading-relaxed">
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {section.keyTakeaways && (
                    <div className="mt-5 bg-[#FAFAFA] border border-[#E2E8F0] rounded-xl p-5">
                      <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-3 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                        Key Engineering Takeaways
                      </h3>
                      <ul className="space-y-2">
                        {section.keyTakeaways.map((point, kIdx) => (
                          <li key={kIdx} className="text-sm text-[#1E293B] flex items-start gap-2">
                            <span className="text-[#0D9488] font-bold mt-0.5">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* B2B Action Box */}
            {guide.content.b2bActionBox && (
              <div className="mt-12 bg-[#0F172A] text-white p-6 sm:p-8 rounded-2xl shadow-xs border border-slate-800">
                <span className="text-xs font-semibold text-[#0D9488] tracking-wider uppercase block mb-1">
                  Commercial Sourcing
                </span>
                <h3 className="text-xl font-bold mb-2">
                  {guide.content.b2bActionBox.title}
                </h3>
                <p className="text-[#94A3B8] text-sm mb-5 leading-relaxed">
                  {guide.content.b2bActionBox.description}
                </p>
                <Link
                  href={guide.content.b2bActionBox.linkHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D9488] hover:bg-[#0D9488]/90 text-white font-semibold text-sm transition shadow-sm"
                >
                  {guide.content.b2bActionBox.linkText}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </main>

          {/* Sidebar (4 cols on lg) */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Table of Contents Sticky Box */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-2xs sticky top-24">
              <h3 className="text-sm font-bold text-[#0F172A] uppercase tracking-wider mb-4 flex items-center gap-2 pb-2 border-b border-[#E2E8F0]">
                <BookOpen className="w-4 h-4 text-[#0D9488]" />
                In This Guide
              </h3>
              <nav aria-label="Table of contents">
                <ul className="space-y-2.5 text-sm">
                  {guide.tableOfContents.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-[#64748B] hover:text-[#0D9488] transition flex items-start gap-2 leading-snug"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1] mt-0.5 shrink-0" />
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <hr className="my-6 border-[#E2E8F0]" />

              {/* Quick Trade Enquiries */}
              <div className="bg-[#FAFAFA] p-4 rounded-xl border border-[#E2E8F0]">
                <div className="flex items-center gap-2 text-[#0F172A] font-bold text-sm mb-2">
                  <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
                  Direct B2B Supply
                </div>
                <p className="text-xs text-[#64748B] mb-4 leading-relaxed">
                  Are you a sanitary dealer or plumbing contractor? Partner with FAUCIX for reliable stock deliveries.
                </p>
                <Link
                  href="/dealer-enquiry"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold transition"
                >
                  Request Trade Margins
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="mt-16 pt-10 border-t border-[#E2E8F0]">
            <h2 className="text-2xl font-bold text-[#0F172A] mb-6">
              More Technical Bathware Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedGuides.map((rg) => (
                <div
                  key={rg.slug}
                  className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-2xs hover:shadow transition flex gap-4 group"
                >
                  <img
                    src={rg.heroImage}
                    alt={rg.title}
                    className="w-20 h-20 object-contain bg-[#FAFAFA] rounded-lg shrink-0 p-2 border border-[#E2E8F0]"
                  />
                  <div>
                    <span className="text-xs font-semibold text-[#0D9488] uppercase block mb-1">
                      {rg.category}
                    </span>
                    <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#0D9488] transition leading-snug mb-2">
                      <Link href={`/guides/${rg.slug}`}>
                        {rg.title}
                      </Link>
                    </h3>
                    <Link
                      href={`/guides/${rg.slug}`}
                      className="text-xs font-semibold text-[#0D9488] flex items-center gap-1"
                    >
                      Read Guide <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Back Link */}
        <div className="mt-12 text-center">
          <Link
            href="/guides"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#64748B] hover:text-[#0D9488] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Technical Guides
          </Link>
        </div>
      </div>
    </div>
  );
}
