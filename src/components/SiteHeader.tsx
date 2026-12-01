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
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] border-b border-[#E2E8F0]'
          : 'bg-white border-b border-[#E2E8F0]'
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
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#1E293B]">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap transition-colors py-1 relative ${
                    active
                      ? 'text-[#0F172A] font-semibold'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0F172A] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA Button */}
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${BRAND_CONFIG.salesPhoneTel}`}
              className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#0F172A]" />
              <span>{BRAND_CONFIG.salesPhone}</span>
            </a>
            <Link
              href="/dealer-enquiry"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] active:scale-[0.99] rounded-lg transition-all shadow-xs whitespace-nowrap"
            >
              <span>Become a Dealer</span>
              <ArrowUpRight className="w-4 h-4 text-white/80" />
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/dealer-enquiry"
              className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-md sm:hidden whitespace-nowrap"
            >
              Dealer Enquiry
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#1E293B] hover:text-[#0F172A] hover:bg-[#FAFAFA] rounded-lg focus:outline-hidden transition-colors"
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
        <div className="lg:hidden bg-white border-b border-[#E2E8F0] px-4 pt-3 pb-6 shadow-[0_4px_12px_rgba(0,0,0,0.04)] animate-in fade-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#FAFAFA] text-[#0F172A] font-semibold'
                      : 'text-[#1E293B] hover:bg-[#FAFAFA]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex flex-col gap-3">
            <div className="text-xs text-[#64748B] flex items-center justify-between">
              <span>Trade & Dealer Hotline:</span>
              <a
                href={`tel:${BRAND_CONFIG.salesPhoneTel}`}
                className="font-semibold text-[#0F172A] hover:text-[#0D9488]"
              >
                {BRAND_CONFIG.salesPhone}
              </a>
            </div>
            <Link
              href="/dealer-enquiry"
              className="w-full text-center py-3 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg shadow-xs"
            >
              Become a Dealer / Distributor
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
