import React from 'react';
import { BRAND_CONFIG } from '../data/bathwareData';
import { MessageCircle } from 'lucide-react';

export function FloatingWhatsAppButton() {
  const prefilledMessage = encodeURIComponent(
    'Hello FAUCIX Bathware Team, I would like to enquire about your products and dealership opportunities.'
  );

  return (
    <aside
      aria-label="Contact options"
      className="fixed bottom-5 right-5 z-40 group flex items-center"
    >
      <a
        href={`https://wa.me/${BRAND_CONFIG.salesPhoneClean}?text=${prefilledMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 px-4 py-3 bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-full shadow-lg border border-[#E2E8F0]/30 transition-all duration-200 hover:scale-105 active:scale-95"
        aria-label="Chat with FAUCIX Sales on WhatsApp"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D9488] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0D9488]"></span>
        </span>
        <MessageCircle className="w-4 h-4 text-[#0D9488]" />
        <span className="text-xs font-semibold whitespace-nowrap hidden sm:inline-block">
          WhatsApp Sales Desk
        </span>
      </a>
    </aside>
  );
}
