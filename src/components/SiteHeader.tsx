import React, { useState, useEffect } from 'react';
import { useRouter, Link } from '../context/RouterContext';
import { BRAND_CONFIG } from '../data/bathwareData';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';

export function SiteHeader() {
  const { currentPath } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Products', href: '/products' },
    { label: 'Collections', href: '/collections' },
    { label: 'Guides', href: '/guides' },
    { label: 'Why FAUCIX', href: '/why-faucix' },
    { label: 'Catalogue', href: '/catalogue' },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-[#E5EAEE]'
          : 'bg-white border-b border-[#E5EAEE]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-8">
          {/* Zone 1: Official FAUCIX Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 focus:outline-hidden">
            <img
              src={BRAND_CONFIG.assets.logo}
              alt="FAUCIX Bathware"
              className="h-9 sm:h-10 w-auto object-contain transition-opacity hover:opacity-90"
            />
            <span className="sr-only">FAUCIX Bathware</span>
          </Link>

          {/* Zone 2: Desktop Navigation (Single-line, unboxed, subtle hover states) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#263238]">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap transition-colors py-1 relative ${
                    active
                      ? 'text-[#102A43] font-semibold'
                      : 'text-[#667085] hover:text-[#102A43]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00CFC1] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA Button */}
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${BRAND_CONFIG.salesPhoneTel}`}
              className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-[#667085] hover:text-[#102A43] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#00CFC1]" />
              <span>{BRAND_CONFIG.salesPhone}</span>
            </a>
            <Link
              href="/dealer-enquiry"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#102A43] hover:bg-[#102A43]/90 active:scale-[0.99] rounded-lg transition-all shadow-xs whitespace-nowrap"
            >
              <span>Become a Dealer</span>
              <ArrowUpRight className="w-4 h-4 text-[#00CFC1]" />
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/dealer-enquiry"
              className="px-3 py-1.5 text-xs font-semibold text-white bg-[#102A43] rounded-md sm:hidden whitespace-nowrap"
            >
              Dealer Enquiry
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#263238] hover:text-[#102A43] hover:bg-[#F4F7F8] rounded-lg focus:outline-hidden transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5EAEE] px-4 pt-3 pb-6 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#DDF8F6] text-[#102A43] font-semibold'
                      : 'text-[#263238] hover:bg-[#F4F7F8]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#E5EAEE] flex flex-col gap-3">
            <div className="text-xs text-[#667085] flex items-center justify-between">
              <span>Trade & Dealer Hotline:</span>
              <a
                href={`tel:${BRAND_CONFIG.salesPhoneTel}`}
                className="font-semibold text-[#102A43] hover:text-[#00CFC1]"
              >
                {BRAND_CONFIG.salesPhone}
              </a>
            </div>
            <Link
              href="/dealer-enquiry"
              className="w-full text-center py-3 text-sm font-semibold text-white bg-[#102A43] rounded-lg shadow-xs"
            >
              Become a Dealer / Distributor
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
