import React from 'react';

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  businessName: string;
  city: string;
}

interface TestimonialsProps {
  testimonials?: TestimonialItem[];
}

/**
 * Reusable Testimonial component.
 * In accordance with brand guidelines:
 * Renders ONLY when genuine, approved quotations and attribution are provided.
 * Does not display fictional data or placeholding ratings.
 */
export function TestimonialsComponent({ testimonials = [] }: TestimonialsProps) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488] block mb-2">
            Trade Partner Voices
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Verified Partner Feedback
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl border border-[#E2E8F0] bg-[#FAFAFA] flex flex-col justify-between"
            >
              <p className="text-sm text-[#1E293B] italic leading-relaxed mb-6">
                "{item.quote}"
              </p>
              <div className="border-t border-[#E2E8F0] pt-4">
                <div className="text-sm font-bold text-[#0F172A]">{item.authorName}</div>
                <div className="text-xs text-[#64748B]">
                  {item.authorRole}, {item.businessName} · {item.city}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
