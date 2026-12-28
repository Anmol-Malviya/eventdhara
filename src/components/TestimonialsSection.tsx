"use client";

import { useState } from "react";

const REVIEWS = [
  {
    id: "suhel",
    initial: "S",
    name: "Suhel Shehla",
    quote:
      "The decoration was exactly as shown on the EventDhara website. Totally worth it.",
  },
  {
    id: "priya",
    initial: "P",
    name: "Priya Gupta",
    quote:
      "Booked Anniversary decoration in just 10 minutes. Everything was exactly as promised.",
  },
  {
    id: "meera",
    initial: "M",
    name: "Meera Joshi",
    quote:
      "Beautiful setup, delivered exactly on time. The team was super friendly and professional.",
  },
];

function Stars() {
  return (
    <div className="flex items-center gap-0.5 text-[#F59E0B]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(1);

  return (
    <section
      className="w-full bg-white py-12 sm:py-16"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-lg">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD6B5] bg-[#FFF8F2] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#FF710B]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
              </svg>
              Ratings &amp; Reviews
            </span>

            <h2
              id="testimonials-heading"
              className="mt-3 text-[26px] font-bold tracking-tight text-[#08243D] sm:text-[32px]"
            >
              Loved by Our Customers
            </h2>
            <div className="mt-1.5 h-[3px] w-10 rounded-full bg-[#FF710B]" />
            <p className="mt-2.5 text-[14px] text-[#667085]">
              Real reviews from customers who booked decoration and event services through EventDhara.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Rating Summary Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 shadow-[0_4px_14px_rgba(8,36,61,0.04)]">
              <Stars />
              <span className="text-[15px] font-bold text-[#08243D]">4.8</span>
              <span className="text-[12px] text-[#667085]">/5</span>
              <span className="h-4 w-px bg-[#E5E7EB]" aria-hidden="true" />
              <span className="text-[12.5px] font-medium text-[#667085]">200+ reviews</span>
            </div>

            <button
              type="button"
              onClick={() => setActive((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)}
              aria-label="Previous review"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#142235] transition-colors hover:border-[#FF710B] hover:text-[#FF710B]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev + 1) % REVIEWS.length)}
              aria-label="Next review"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#142235] transition-colors hover:border-[#FF710B] hover:text-[#FF710B]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* 3 Review Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {REVIEWS.map((review, idx) => {
            const isActive = active === idx;
            return (
              <article
                key={review.id}
                onClick={() => setActive(idx)}
                className={`relative cursor-pointer overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-200 ${
                  isActive
                    ? "border-[#FFD6B5] shadow-[0_12px_32px_rgba(8,36,61,0.08)]"
                    : "border-[#E5E7EB] shadow-[0_6px_20px_rgba(8,36,61,0.04)] hover:border-[#FFD6B5]"
                }`}
              >
                <div className="absolute left-0 right-0 top-0 h-[3px] bg-gradient-to-r from-[#FF710B] to-[#FFD6B5]" />

                <div className="flex items-center justify-between">
                  <Stars />
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#FFD6B5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2.5-1.5 4-4 5" />
                    <path d="M20 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2.5-1.5 4-4 5" />
                  </svg>
                </div>

                <p className="mt-4 text-[14.5px] leading-relaxed text-[#344054]">
                  &ldquo;{review.quote}&rdquo;
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF710B] text-[14px] font-bold text-white">
                    {review.initial}
                  </span>
                  <div>
                    <p className="text-[14px] font-bold text-[#08243D]">
                      {review.name}
                    </p>
                    <p className="inline-flex items-center gap-1 text-[12px] font-medium text-emerald-700">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      Verified Customer
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Pagination Dots */}
        <div className="mt-7 flex items-center justify-center gap-1.5">
          {REVIEWS.map((review, idx) => (
            <button
              key={review.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Highlight review by ${review.name}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active === idx
                  ? "w-6 bg-[#FF710B]"
                  : "w-1.5 bg-[#E5E7EB] hover:bg-[#FFD6B5]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
