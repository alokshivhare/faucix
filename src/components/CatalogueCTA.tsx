import React, { useState } from 'react';
import { Link } from '../context/RouterContext';
import { BRAND_CONFIG } from '../data/bathwareData';
import { FileText, Download, Send, CheckCircle2, MessageCircle } from 'lucide-react';

export function CatalogueCTA() {
  const [requestSent, setRequestSent] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState('');

  const handleWhatsappRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatsappNumber.trim()) return;
    const text = encodeURIComponent(
      `Hello FAUCIX Team, please share the official FAUCIX Bathware 2026 Product Catalogue with me. My contact number: ${whatsappNumber}`
    );
    window.open(`https://wa.me/${BRAND_CONFIG.salesPhoneClean}?text=${text}`, '_blank');
    setRequestSent(true);
  };

  return (
    <section className="py-16 lg:py-20 bg-[#102A43] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00CFC1] mb-3">
              <FileText className="w-4 h-4" />
              <span>OFFICIAL 2026 BUYER'S GUIDE</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4 text-balance">
              Discover the Complete FAUCIX Range
            </h2>

            <p className="text-sm sm:text-base text-[#DDF8F6]/80 leading-relaxed max-w-xl mb-8">
              Explore our bathware products, product specifications, and available ranges in the FAUCIX catalogue. Includes complete MRP tables, model codes, and master carton packaging quantities.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={BRAND_CONFIG.assets.cataloguePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#102A43] bg-[#00CFC1] hover:bg-[#00CFC1]/90 rounded-lg transition-colors shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>View & Download Catalogue (PDF)</span>
              </a>

              <Link
                href="/catalogue"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors"
              >
                <span>Browse Online Index</span>
              </Link>
            </div>
          </div>

          {/* Right: Quick Request via WhatsApp Form */}
          <div className="lg:col-span-5 bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl backdrop-blur-xs">
            <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-[#00CFC1]" />
              <span>Request Catalogue via WhatsApp</span>
            </h3>
            <p className="text-xs text-[#DDF8F6]/70 mb-5 leading-relaxed">
              Get the latest PDF catalogue and trade price sheet sent directly to your mobile phone.
            </p>

            {requestSent ? (
              <div className="bg-[#00CFC1]/10 border border-[#00CFC1]/30 p-4 rounded-xl flex items-center gap-3 text-xs text-[#00CFC1]">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Opening WhatsApp chat with our sales desk. Thank you!</span>
              </div>
            ) : (
              <form onSubmit={handleWhatsappRequest} className="flex flex-col gap-3">
                <input
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  pattern="[0-9]{10}"
                  required
                  className="w-full px-4 py-3 text-sm bg-white text-[#263238] rounded-lg border border-[#E5EAEE] focus:outline-hidden focus:ring-2 focus:ring-[#00CFC1]"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider text-[#102A43] bg-[#00CFC1] hover:bg-[#00CFC1]/90 rounded-lg transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Catalogue to My WhatsApp</span>
                </button>
              </form>
            )}

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#DDF8F6]/60">
              <span>Direct Sales Desk:</span>
              <a
                href={`tel:${BRAND_CONFIG.salesPhoneClean}`}
                className="text-[#00CFC1] font-semibold hover:underline"
              >
                {BRAND_CONFIG.salesPhone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
