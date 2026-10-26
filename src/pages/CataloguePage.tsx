import React, { useState } from 'react';
import { BRAND_CONFIG } from '../data/bathwareData';
import {
  FileText,
  Download,
  Eye,
  MessageCircle,
  Mail,
  CheckCircle2,
  BookOpen,
  Layers,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { Link } from '../context/RouterContext';
import { SEOHead } from '../components/SEOHead';
import { SITE_URL } from '../utils/seoConfig';

export function CataloguePage() {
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
        name: 'Product Catalogue',
        item: `${SITE_URL}/catalogue`,
      },
    ],
  };
  const [requestSent, setRequestSent] = useState(false);
  const [mobileNum, setMobileNum] = useState('');
  const [name, setName] = useState('');
  const [city, setCity] = useState('');

  const handleWhatsappRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobileNum.trim()) return;
    const text = encodeURIComponent(
      `Hello FAUCIX Team, please share the official FAUCIX Bathware 2026 Product Catalogue (PDF) and trade price list with me.\nName: ${name}\nCity: ${city}\nMobile: ${mobileNum}`
    );
    window.open(`https://wa.me/${BRAND_CONFIG.salesPhoneClean}?text=${text}`, '_blank');
    setRequestSent(true);
  };

  const sectionsIndex = [
    { page: 'Page 01', title: "2026 Buyer's Guide Cover", desc: 'Official FAUCIX Bathware Buyer’s Guide edition.' },
    { page: 'Page 02', title: 'Vision, Mission, Values & Quality Policy', desc: 'Core business guidelines, customer first principles, and zero-defect quality policy.' },
    { page: 'Page 03-04', title: 'Metro+ Collection Faucets', desc: 'Short body, long body, angle body, short sink, swan tap, ultra pillar cock, 2-in-1 taps (Codes 101-109).' },
    { page: 'Page 05-06', title: 'Golden+ Collection Series', desc: 'Fluted handle vanity taps, swan taps, pillar cocks, and 2-in-1 bib taps (Codes 201-209).' },
    { page: 'Page 07-08', title: 'Faucix Smart Collection (BOPP)', desc: 'BOPP taps for everyday smooth flow and cost-effective durability (Codes 301-309).' },
    { page: 'Page 09-10', title: 'Connection Pipes (Tested up to 70°C)', desc: 'Braided heat-resistant connection pipes in White and Black, 6" to 60" lengths.' },
    { page: 'Page 11-12', title: 'Health Faucets Collection', desc: 'Prime, Nova Grey, Nova Blue, Maxxo (Black), and Grenito (Chrome) with shower tubes.' },
    { page: 'Page 13-14', title: 'Cistern & Seat Covers Collection', desc: 'Royal, Royal Gold, Premium Top Push, Classic Dual Push cisterns, EWC and Anglo Indian seat covers.' },
    { page: 'Page 15-16', title: 'Showers & Accessories', desc: 'PTMT showers 4x4, 6x6, jet sprays, suction waste pipes, collapsible waste pipes, and fasteners.' },
    { page: 'Page 17', title: 'Back Cover & Official Office Info', desc: 'Headquarters: Anand Nagar, Gwalior (474012), phones and support contact.' },
  ];

  return (
    <div className="w-full bg-[#F4F7F8] min-h-screen">
      <SEOHead
        title="Official Bathware Product Catalogue 2026 (PDF) | FAUCIX"
        description="Download or view the official 2026 FAUCIX Bathware product catalogue. Specifications, carton quantities, and technical details for flushing cisterns and taps."
        canonicalPath="/catalogue"
        structuredData={breadcrumbsSchema}
      />
      {/* Top Banner */}
      <section className="bg-[#102A43] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-3">
              OFFICIAL PRODUCT CATALOGUE
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
              FAUCIX 2026 Buyer's Guide
            </h1>
            <p className="text-base sm:text-lg text-[#DDF8F6]/80 leading-relaxed mb-8">
              Download the official 17-page FAUCIX Bathware catalogue with comprehensive product codes, MRP listings, inner packaging, and master carton quantities.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={BRAND_CONFIG.assets.cataloguePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#102A43] bg-[#00CFC1] hover:bg-[#00CFC1]/90 rounded-lg transition-colors shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>Open & Download PDF (Direct File)</span>
              </a>

              <a
                href={`https://wa.me/${BRAND_CONFIG.salesPhoneClean}?text=${encodeURIComponent(
                  'Hello FAUCIX Team, please send me the latest product catalogue PDF.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#00CFC1]" />
                <span>Request on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue Preview & Index */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Catalogue Table of Contents */}
          <div className="lg:col-span-8 bg-white p-8 sm:p-10 rounded-3xl border border-[#E5EAEE] shadow-xs">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E5EAEE]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block">
                  DOCUMENT BREAKDOWN
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#102A43] mt-1">
                  Catalogue Index & Sections
                </h2>
              </div>
              <span className="text-xs font-mono font-semibold text-[#667085] bg-[#F4F7F8] px-3 py-1.5 rounded-lg border border-[#E5EAEE]">
                17 Pages · Full Color
              </span>
            </div>

            <div className="space-y-4">
              {sectionsIndex.map((sec, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-[#E5EAEE] bg-[#F4F7F8]/50 hover:bg-[#F4F7F8] hover:border-[#00CFC1]/50 transition-colors flex items-start gap-4"
                >
                  <div className="text-xs font-mono font-bold text-[#00CFC1] bg-white border border-[#E5EAEE] px-2.5 py-1 rounded shrink-0">
                    {sec.page}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#102A43]">{sec.title}</h4>
                    <p className="text-xs text-[#667085] mt-1 leading-relaxed">{sec.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5EAEE] flex items-center justify-between">
              <span className="text-xs text-[#667085]">
                Need high-resolution printed brochures for your showroom?
              </span>
              <a
                href={`tel:${BRAND_CONFIG.salesPhoneTel}`}
                className="text-xs font-semibold text-[#102A43] hover:text-[#00CFC1] flex items-center gap-1"
              >
                <span>Call Sales Desk</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Request Printed / Digital Copy Form */}
          <div className="lg:col-span-4">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E5EAEE] shadow-xs sticky top-28">
              <h3 className="text-base font-bold text-[#102A43] mb-2 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#00CFC1]" />
                <span>Request Catalogue Copy</span>
              </h3>
              <p className="text-xs text-[#667085] mb-6 leading-relaxed">
                Provide your details below to receive the digital catalogue PDF and dealer wholesale terms directly on WhatsApp or Email.
              </p>

              {requestSent ? (
                <div className="bg-[#DDF8F6] border border-[#00CFC1]/40 p-5 rounded-xl text-center">
                  <CheckCircle2 className="w-8 h-8 text-[#00CFC1] mx-auto mb-2" />
                  <h4 className="text-sm font-bold text-[#102A43]">Request Received!</h4>
                  <p className="text-xs text-[#667085] mt-1">
                    Opening WhatsApp to connect with our catalogue dispatch desk.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleWhatsappRequest} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-[#102A43] block mb-1">
                      Your Name / Shop Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Sanitary / Anand"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs text-[#263238] bg-[#F4F7F8] rounded-lg border border-[#E5EAEE] focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#102A43] block mb-1">
                      WhatsApp Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile"
                      value={mobileNum}
                      onChange={(e) => setMobileNum(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs text-[#263238] bg-[#F4F7F8] rounded-lg border border-[#E5EAEE] focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-[#102A43] block mb-1">
                      City / Location *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Gwalior, Indore, Bhopal..."
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs text-[#263238] bg-[#F4F7F8] rounded-lg border border-[#E5EAEE] focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#00CFC1]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#102A43] hover:bg-[#102A43]/90 rounded-lg transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 text-[#00CFC1]" />
                    <span>Send via WhatsApp</span>
                  </button>
                </form>
              )}

              <div className="mt-6 pt-5 border-t border-[#E5EAEE] text-[11px] text-[#667085] space-y-2">
                <div className="flex items-center justify-between">
                  <span>General inquiries:</span>
                  <a href={`mailto:${BRAND_CONFIG.email}`} className="font-semibold text-[#102A43] hover:underline">
                    {BRAND_CONFIG.email}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span>Sales hotline:</span>
                  <a href={`tel:${BRAND_CONFIG.salesPhoneTel}`} className="font-semibold text-[#102A43] hover:underline">
                    {BRAND_CONFIG.salesPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Catalogue Browser Section */}
        <div className="mt-16 bg-white p-8 sm:p-12 rounded-3xl border border-[#E5EAEE] shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#E5EAEE] gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#00CFC1] block mb-1">
                HIGH-RESOLUTION PAGE VIEWER
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#102A43]">
                Visual Page-by-Page Gallery
              </h3>
            </div>
            <a
              href={BRAND_CONFIG.assets.cataloguePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#102A43] hover:bg-[#102A43]/90 rounded-lg transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-[#00CFC1]" />
              <span>Download Full 17-Page PDF</span>
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { page: 1, title: 'Cover Page', img: '/assets/catalogue_pages/page_01_cover.png' },
              { page: 2, title: 'Vision & Mission', img: '/assets/catalogue_pages/page_02_vision.png' },
              { page: 3, title: 'Metro+ Poster', img: '/assets/catalogue_pages/page_03_metro_poster.png' },
              { page: 4, title: 'Metro+ Taps (100)', img: '/assets/catalogue_pages/page_04_metro_taps_100.png' },
              { page: 5, title: 'Golden+ Poster', img: '/assets/catalogue_pages/page_05_golden_poster.png' },
              { page: 6, title: 'Golden+ Taps (200)', img: '/assets/catalogue_pages/page_06_golden_taps_200.png' },
              { page: 7, title: 'Smart BOPP Poster', img: '/assets/catalogue_pages/page_07_smart_poster.png' },
              { page: 8, title: 'Smart Taps (300)', img: '/assets/catalogue_pages/page_08_metro_smart_taps_300.png' },
              { page: 9, title: '70° Pipes Poster', img: '/assets/catalogue_pages/page_09_pipes_poster.png' },
              { page: 10, title: 'Connection Pipes', img: '/assets/catalogue_pages/page_10_connection_pipes.png' },
              { page: 11, title: 'Sanitary Solutions', img: '/assets/catalogue_pages/page_11_sanitary_poster.png' },
              { page: 12, title: 'Health Faucets', img: '/assets/catalogue_pages/page_12_health_faucets.png' },
              { page: 13, title: 'Cisterns (401-404)', img: '/assets/catalogue_pages/page_13_cisterns_1.png' },
              { page: 14, title: 'Cisterns & Seat Covers', img: '/assets/catalogue_pages/page_14_cisterns_seat_covers.png' },
              { page: 15, title: 'Showers & Jet Spray', img: '/assets/catalogue_pages/page_15_showers_jet_spray.png' },
              { page: 16, title: 'Accessories', img: '/assets/catalogue_pages/page_16_accessories.png' },
              { page: 17, title: 'Back Cover', img: '/assets/catalogue_pages/page_17_back_cover.png' },
            ].map((item) => (
              <a
                key={item.page}
                href={item.img}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-[#F4F7F8] rounded-xl border border-[#E5EAEE] overflow-hidden hover:border-[#00CFC1] hover:shadow-md transition-all p-2 text-center"
              >
                <div className="aspect-3/4 w-full bg-white rounded-lg overflow-hidden border border-[#E5EAEE] mb-2 flex items-center justify-center">
                  <img
                    src={item.img}
                    alt={`Catalogue Page ${item.page} - ${item.title}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="text-[10px] font-mono font-bold text-[#00CFC1] uppercase">
                  Page {item.page < 10 ? `0${item.page}` : item.page}
                </div>
                <div className="text-xs font-semibold text-[#102A43] line-clamp-1 mt-0.5">
                  {item.title}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
