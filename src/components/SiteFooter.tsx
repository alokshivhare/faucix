import React from 'react';
import { Link } from '../context/RouterContext';
import { BRAND_CONFIG } from '../data/bathwareData';
import { Mail, Phone, MapPin, ArrowUpRight, ShieldCheck, Download } from 'lucide-react';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#102A43] text-white border-t border-[#102A43]">
      {/* Top Banner / Trade Quick Links */}
      <div className="border-b border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src={BRAND_CONFIG.assets.logo}
                alt="FAUCIX Bathware"
                className="h-9 w-auto brightness-0 invert object-contain"
              />
              <div className="h-6 w-px bg-white/20 hidden sm:block" />
              <span className="text-xs text-[#DDF8F6]/80 hidden sm:inline-block">
                Premium flushing and sanitary solutions.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BRAND_CONFIG.assets.cataloguePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#102A43] bg-[#00CFC1] hover:bg-[#00CFC1]/90 rounded-md transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>2026 Buyer's Guide (PDF)</span>
              </a>

              <Link
                href="/dealer-enquiry"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-md transition-colors"
              >
                <span>Dealer Partnership</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#00CFC1]" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Verified Contact Info */}
      <div className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info & Business Model */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              About FAUCIX
            </h3>
            <p className="text-xs text-[#DDF8F6]/70 leading-relaxed mb-4">
              FAUCIX Bathware supplies high-grade sanitary solutions, flushing cisterns, faucets, and plumbing connection hardware. Sourced via a disciplined OEM model and distributed through verified trade channels across India.
            </p>
            <div className="text-xs text-[#DDF8F6]/80 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00CFC1] shrink-0" />
              <span>Designed for Performance. Crafted for Elegance.</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-xs text-[#DDF8F6]/75">
              <li>
                <Link href="/" className="hover:text-[#00CFC1] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#00CFC1] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#00CFC1] transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#00CFC1] transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-[#00CFC1] transition-colors">
                  Technical Guides
                </Link>
              </li>
              <li>
                <Link href="/why-faucix" className="hover:text-[#00CFC1] transition-colors">
                  Why FAUCIX
                </Link>
              </li>
              <li>
                <Link href="/catalogue" className="hover:text-[#00CFC1] transition-colors">
                  Catalogue
                </Link>
              </li>
              <li>
                <Link href="/dealer-enquiry" className="hover:text-[#00CFC1] transition-colors">
                  Become a Dealer
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#00CFC1] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Core Categories
            </h3>
            <ul className="space-y-2.5 text-xs text-[#DDF8F6]/75">
              <li>
                <Link href="/products?category=flushing-cisterns" className="hover:text-[#00CFC1] transition-colors">
                  Flushing Cisterns (Side/Top/Dual Push)
                </Link>
              </li>
              <li>
                <Link href="/products?category=taps-and-faucets" className="hover:text-[#00CFC1] transition-colors">
                  Taps and Faucets (Metro+ & Golden+)
                </Link>
              </li>
              <li>
                <Link href="/products?category=connection-pipes-and-waste-pipes" className="hover:text-[#00CFC1] transition-colors">
                  Heat Resistant Connection Pipes (70°C)
                </Link>
              </li>
              <li>
                <Link href="/products?category=toilet-seat-covers" className="hover:text-[#00CFC1] transition-colors">
                  Toilet Seat Covers (EWC & Anglo-Indian)
                </Link>
              </li>
              <li>
                <Link href="/products?category=ptmt-taps-and-showers" className="hover:text-[#00CFC1] transition-colors">
                  PTMT Overhead Showers & Taps
                </Link>
              </li>
              <li>
                <Link href="/products?category=couplings-and-installation-hardware" className="hover:text-[#00CFC1] transition-colors">
                  Health Faucets & Installation Couplings
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Verified Office & Sales
            </h3>
            <div className="space-y-3.5 text-xs text-[#DDF8F6]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00CFC1] shrink-0 mt-0.5" />
                <address className="not-italic leading-relaxed">
                  {BRAND_CONFIG.officeAddress.line1},<br />
                  {BRAND_CONFIG.officeAddress.line2}, {BRAND_CONFIG.officeAddress.city} ({BRAND_CONFIG.officeAddress.pincode}),<br />
                  {BRAND_CONFIG.officeAddress.state}, {BRAND_CONFIG.officeAddress.country}
                </address>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00CFC1] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#DDF8F6]/60 block">Sales Desk:</span>
                  <a
                    href={`tel:${BRAND_CONFIG.salesPhoneTel}`}
                    className="font-semibold text-white hover:text-[#00CFC1] transition-colors"
                  >
                    {BRAND_CONFIG.salesPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00CFC1] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#DDF8F6]/60 block">Legal & Support:</span>
                  <a
                    href={`tel:${BRAND_CONFIG.supportPhoneTel}`}
                    className="font-semibold text-white hover:text-[#00CFC1] transition-colors"
                  >
                    {BRAND_CONFIG.supportPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#00CFC1] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#DDF8F6]/60 block">General Enquiries:</span>
                  <a
                    href={`mailto:${BRAND_CONFIG.email}`}
                    className="font-semibold text-white hover:text-[#00CFC1] transition-colors"
                  >
                    {BRAND_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sub-bar */}
      <div className="border-t border-white/10 py-6 text-xs text-[#DDF8F6]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {currentYear} {BRAND_CONFIG.legalName}. All rights reserved. Official portal:{' '}
            <a
              href={BRAND_CONFIG.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00CFC1] hover:underline"
            >
              faucix.com
            </a>
          </p>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
            <Link
              href="/admin"
              className="text-[#00CFC1] hover:underline font-semibold flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
