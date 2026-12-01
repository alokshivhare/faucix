import React, { useState } from 'react';
import { Droplets, Sparkles, ShowerHead, ShieldCheck, Workflow, Wrench, Layers } from 'lucide-react';

interface ProductImageProps {
  src?: string;
  alt: string;
  category?: string;
  code?: string;
  className?: string;
  containerClassName?: string;
  isCover?: boolean;
}

export function ProductImage({
  src,
  alt,
  category = 'Bathware Fitting',
  code,
  className = '',
  containerClassName = '',
  isCover = false,
}: ProductImageProps) {
  const [imageError, setImageError] = useState(false);

  // Pick an appropriate domain icon for the placeholder
  const getCategoryIcon = () => {
    const cat = category.toLowerCase();
    if (cat.includes('cistern')) return Sparkles;
    if (cat.includes('tap') || cat.includes('faucet')) return Droplets;
    if (cat.includes('shower')) return ShowerHead;
    if (cat.includes('pipe') || cat.includes('connection')) return Workflow;
    if (cat.includes('coupling') || cat.includes('hardware')) return Wrench;
    if (cat.includes('seat')) return ShieldCheck;
    return Layers;
  };

  const Icon = getCategoryIcon();

  // If no source is provided or image failed to load, display a neutral, visibly replaceable placeholder
  if (!src || imageError) {
    return (
      <div
        className={`w-full h-full bg-[#FAFAFA] border border-dashed border-[#E2E8F0] rounded-xl flex flex-col items-center justify-center p-6 text-center select-none ${containerClassName}`}
        aria-label={`Placeholder for ${alt}`}
      >
        <div className="w-12 h-12 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center mb-3 shadow-2xs">
          <Icon className="w-6 h-6 text-[#0F172A]/40" />
        </div>
        {code && (
          <span className="text-[10px] font-mono font-bold text-[#0F172A] bg-white px-2 py-0.5 rounded border border-[#E2E8F0] mb-1">
            CODE: {code}
          </span>
        )}
        <span className="text-xs font-semibold text-[#0F172A] line-clamp-1 max-w-[85%]">
          {alt}
        </span>
        <span className="text-[10px] text-[#64748B] mt-1">
          Authentic photo pending update
        </span>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full flex items-center justify-center overflow-hidden bg-white ${containerClassName}`}
    >
      <img
        src={src}
        alt={alt}
        onError={() => setImageError(true)}
        loading="lazy"
        className={`${
          isCover
            ? 'w-full h-full object-cover object-center'
            : 'max-h-full max-w-full object-contain object-center'
        } ${className}`}
      />
    </div>
  );
}
