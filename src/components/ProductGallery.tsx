import React, { useState } from 'react';
import { ProductImage } from './ProductImage';
import { Maximize2 } from 'lucide-react';

interface ProductGalleryProps {
  images?: string[];
  productName: string;
  category: string;
  code?: string;
}

export function ProductGallery({
  images = [],
  productName,
  category,
  code,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  // If no images provided, prepare array with single undefined item to render placeholder
  const displayImages = images.length > 0 ? images : [undefined];
  const activeImage = displayImages[selectedIndex];

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Main Image Stage */}
      <div className="relative aspect-square w-full bg-[#F4F7F8] rounded-2xl border border-[#E5EAEE] p-6 sm:p-10 flex items-center justify-center overflow-hidden group">
        <ProductImage
          src={activeImage}
          alt={`${productName} view ${selectedIndex + 1}`}
          category={category}
          code={code}
          className="transition-transform duration-300 group-hover:scale-105"
        />

        {code && (
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md border border-[#E5EAEE] text-xs font-mono font-bold text-[#102A43] shadow-2xs">
            CODE: {code}
          </div>
        )}
      </div>

      {/* Thumbnails row (rendered if there are multiple images) */}
      {displayImages.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none">
          {displayImages.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative w-20 h-20 rounded-xl bg-white border p-1.5 shrink-0 overflow-hidden transition-all ${
                selectedIndex === idx
                  ? 'border-[#00CFC1] ring-2 ring-[#00CFC1]/20 shadow-xs'
                  : 'border-[#E5EAEE] hover:border-[#102A43]/40 opacity-75 hover:opacity-100'
              }`}
            >
              <ProductImage
                src={img}
                alt={`${productName} thumbnail ${idx + 1}`}
                category={category}
                code={code}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
