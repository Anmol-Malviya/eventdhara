"use client";

import { TestimonialCarousel } from "@/components/ui/profile-card-testimonial-carousel";

export default function TestimonialsSection() {
  return (
    <section
      className="w-full overflow-x-hidden bg-gradient-to-b from-white via-[#FFF8F2]/55 to-white py-14 sm:py-16"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD6B5] bg-[#FFF8F2] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#FF710B]">
            Ratings &amp; Reviews
          </span>
          <h2
            id="testimonials-heading"
            className="mt-3 text-[28px] font-bold tracking-tight text-[#08243D] sm:text-[34px]"
          >
            Loved by <span className="text-[#FF710B]">Our Customers</span>
          </h2>
          <p className="mt-1.5 max-w-lg text-[14px] text-[#667085]">
            Real stories from customers who booked decoration and event services through EventDhara.
          </p>
        </div>

        <TestimonialCarousel />
      </div>
    </section>
  );
}
