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
        className="flex items-center gap-2.5 px-4 py-3 bg-[#102A43] hover:bg-[#102A43]/90 text-white rounded-full shadow-lg border border-[#00CFC1]/40 transition-all duration-200 hover:scale-105 active:scale-95"
        aria-label="Chat with FAUCIX Sales on WhatsApp"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00CFC1] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00CFC1]"></span>
        </span>
        <MessageCircle className="w-5 h-5 text-[#00CFC1]" />
        <span className="text-xs font-semibold whitespace-nowrap hidden sm:inline-block">
          WhatsApp Sales Desk
        </span>
      </a>
    </aside>
  );
}
