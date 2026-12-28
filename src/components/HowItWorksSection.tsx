"use client";

import Link from "next/link";

const STEPS = [
  {
    title: "1. Explore",
    subtitle: "Events & Packages",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    title: "2. Customise",
    subtitle: "as per your need",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="4" y1="21" x2="4" y2="14" />
        <line x1="4" y1="10" x2="4" y2="3" />
        <line x1="12" y1="21" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12" y2="3" />
        <line x1="20" y1="21" x2="20" y2="16" />
        <line x1="20" y1="12" x2="20" y2="3" />
        <line x1="1" y1="14" x2="7" y2="14" />
        <line x1="9" y1="8" x2="15" y2="8" />
        <line x1="17" y1="16" x2="23" y2="16" />
      </svg>
    ),
  },
  {
    title: "3. Get Quote",
    subtitle: "& Confirm Booking",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "4. Relax &",
    subtitle: "Enjoy Your Event",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2l2.2 6.2L20 10l-5.8 2.2L12 18l-2.2-5.8L4 10l5.8-1.8L12 2z" />
      </svg>
    ),
  },
];

export default function HowItWorksSection() {
  return (
    <section
      className="w-full bg-white py-10 sm:py-12"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#FFD6B5]/60 bg-[#FFF8F2] p-6 sm:p-8 lg:p-10">
          {/* Header */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-[#FFEAD8] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#FF710B]">
                Simple 4-Step Process
              </span>
              <h2
                id="how-it-works-heading"
                className="mt-2.5 text-[24px] font-bold tracking-tight text-[#08243D] sm:text-[28px]"
              >
                How It Works
              </h2>
            </div>

            <Link
              href="/how-to-book"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#FF710B] transition-opacity hover:opacity-80"
            >
              <span>View Step-by-Step Guide</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* 4 Step Cards */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {STEPS.map((step, idx) => (
              <div key={step.title} className="relative flex items-center">
                <div className="flex w-full flex-col items-center rounded-2xl border border-[#FFD6B5]/50 bg-white px-5 py-7 text-center shadow-[0_6px_20px_rgba(8,36,61,0.03)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF8F2] text-[#FF710B]">
                    {step.icon}
                  </div>
                  <h3 className="mt-4 text-[16px] font-bold text-[#08243D]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#667085]">
                    {step.subtitle}
                  </p>
                </div>

                {idx < STEPS.length - 1 && (
                  <span
                    className="pointer-events-none absolute -right-4 z-10 hidden h-7 w-7 items-center justify-center rounded-full border border-[#FFD6B5] bg-white text-[#FF710B] shadow-sm lg:flex"
                    aria-hidden="true"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
