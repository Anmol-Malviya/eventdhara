"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ParticleImageTransition from "./ParticleImageTransition";

const BANNER_SLIDES = [
  {
    eyebrow: "Plan your celebration",
    title: "Choose your favourite decoration",
    highlight: "with EventDhara",
    cta: "Explore Decor",
    href: "/packages",
    image: "/hero/gen-birthday-arch.jpg",
  },
  {
    eyebrow: "Wedding season special",
    title: "Grand mandap & stage setups",
    highlight: "crafted for you",
    cta: "View Wedding Sets",
    href: "/wedding",
    image: "/hero/gen-wedding-mandap.jpg",
  },
  {
    eyebrow: "Romantic moments",
    title: "Candlelight anniversary decor",
    highlight: "booked in minutes",
    cta: "Explore Anniversary",
    href: "/anniversary",
    image: "/hero/gen-anniversary-heart.jpg",
  },
];

const SERVICES = [
  {
    label: "Mandap Decoration",
    href: "/wedding/mandap",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 20h16" />
        <path d="M6 20V9" />
        <path d="M18 20V9" />
        <path d="M3 9c3-1 6-4 9-6 3 2 6 5 9 6" />
        <path d="M6 12c2 1 4 3 6 3s4-2 6-3" />
      </svg>
    ),
  },
  {
    label: "Stage Decoration",
    href: "/wedding/stage",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 20h18" />
        <path d="M5 20V7h14v13" />
        <path d="M5 10c3 1 5-1 7-1s4 2 7 1" />
        <path d="M9 20v-4a3 3 0 0 1 6 0v4" />
      </svg>
    ),
  },
  {
    label: "Engagement",
    href: "/wedding/engagement",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="14" r="5" />
        <circle cx="15" cy="14" r="5" />
        <path d="M12 6l1.5-2h-3L12 6z" />
      </svg>
    ),
  },
  {
    label: "Haldi",
    href: "/wedding/haldi",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 12a8 8 0 0 0 16 0H4Z" />
        <path d="M8 12c0-2 1.5-3 4-3s4 1 4 3" />
        <path d="M12 5v2" />
        <path d="M9 6l1 1.5" />
        <path d="M15 6l-1 1.5" />
      </svg>
    ),
  },
  {
    label: "Sangeet",
    href: "/wedding/sangeet",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 18V6l11-2v12" />
        <circle cx="6.5" cy="18" r="2.5" />
        <circle cx="17.5" cy="16" r="2.5" />
      </svg>
    ),
  },
  {
    label: "Mehendi",
    href: "/wedding/mehendi",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20c-4-2-7-6-7-10a3 3 0 0 1 5-2.2V5a2 2 0 0 1 4 0v2.8A3 3 0 0 1 19 10c0 4-3 8-7 10Z" />
        <circle cx="12" cy="12" r="1.5" />
      </svg>
    ),
  },
  {
    label: "DJ & Sound",
    href: "/wedding/dj",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 14a9 9 0 0 1 18 0" />
        <rect x="3" y="13" width="4" height="7" rx="2" />
        <rect x="17" y="13" width="4" height="7" rx="2" />
      </svg>
    ),
  },
  {
    label: "Bridal Makeup",
    href: "/wedding/makeup",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 4c2 3 2 6 0 9-2-3-2-6 0-9Z" />
        <path d="M12 13c-3-1-6-1-8 1 2 3 5 4 8 4s6-1 8-4c-2-2-5-2-8-1Z" />
      </svg>
    ),
  },
];

export default function WeddingServicesSection() {
  const [slide, setSlide] = useState(0);
  const [textSlide, setTextSlide] = useState(0);
  const [activeService, setActiveService] = useState("Mandap Decoration");

  useEffect(() => {
    const id = setInterval(() => {
      setSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5200);
    return () => clearInterval(id);
  }, []);

  const current = BANNER_SLIDES[slide];
  const currentText = BANNER_SLIDES[textSlide];

  return (
    <section
      className="relative w-full overflow-x-clip bg-white py-10 sm:py-14"
      aria-labelledby="wedding-services-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Exact Sleek Compact Dark Promo Banner */}
        <div className="relative mx-auto max-w-[1140px] overflow-hidden rounded-[22px] bg-gradient-to-r from-[#141724] via-[#1C2133] to-[#272D42] px-6 py-4 shadow-[0_12px_32px_rgba(8,36,61,0.14)] sm:px-9 sm:py-5 md:flex md:items-center md:justify-between">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="bannerWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="45%" stopColor="rgba(255,255,255,0.25)" />
                <stop offset="70%" stopColor="rgba(255,255,255,0.55)" />
                <stop offset="100%" stopColor="rgba(255,214,181,0.2)" />
              </linearGradient>
            </defs>
            <path
              d="M 420 220 C 560 210, 640 165, 760 115 C 880 65, 1020 35, 1200 42"
              fill="none"
              stroke="url(#bannerWaveGrad)"
              strokeWidth="2.5"
            />
            <path
              d="M 480 220 C 610 190, 700 140, 820 105 C 940 70, 1080 58, 1200 72"
              fill="none"
              stroke="url(#bannerWaveGrad)"
              strokeWidth="1.2"
              opacity="0.6"
            />
          </svg>

          <div
            className="pointer-events-none absolute -bottom-16 left-8 h-36 w-80 rounded-full bg-[#FF710B]/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 min-w-0 flex-1 pr-4">
            <div
              key={textSlide}
              className="animate-[bannerTextReveal_650ms_cubic-bezier(0.22,1,0.36,1)_both]"
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85">
                <span className="h-px w-5 bg-white/25" aria-hidden="true" />
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7z" />
                </svg>
                <span>{currentText.eyebrow}</span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7z" />
                </svg>
                <span className="h-px w-5 bg-white/25" aria-hidden="true" />
              </div>

              <h2 className="mt-1.5 flex flex-wrap gap-x-1.5 gap-y-0.5 text-[19px] font-bold leading-snug text-white sm:text-[22px] lg:flex-nowrap lg:whitespace-nowrap lg:text-[24px] xl:text-[26px]">
                {currentText.title.split(" ").map((word, idx) => (
                  <span key={`${textSlide}-${idx}`} className="inline-block overflow-hidden">
                    <span
                      className="inline-block animate-[wordRise_520ms_cubic-bezier(0.22,1,0.36,1)_both]"
                      style={{ animationDelay: `${idx * 55}ms` }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
                {currentText.highlight.split(" ").map((word, idx) => (
                  <span key={`${textSlide}-h-${idx}`} className="inline-block overflow-hidden">
                    <span
                      className="inline-block text-[#FF710B] animate-[wordRise_520ms_cubic-bezier(0.22,1,0.36,1)_both]"
                      style={{
                        animationDelay: `${(currentText.title.split(" ").length + idx) * 55}ms`,
                      }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </h2>
            </div>

            <div className="mt-3.5 flex items-center gap-4">
              <Link
                href={currentText.href}
                className="group inline-flex items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-[13.5px] font-bold text-[#141724] shadow-[0_0_24px_rgba(255,113,11,0.28)] transition-transform duration-200 hover:scale-[1.02]"
              >
                <span>{currentText.cta}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF710B] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>

              <div className="flex items-center gap-2" role="tablist" aria-label="Banner slides">
                {BANNER_SLIDES.map((s, idx) => (
                  <button
                    key={s.eyebrow}
                    type="button"
                    role="tab"
                    aria-selected={slide === idx}
                    onClick={() => setSlide(idx)}
                    aria-label={`Show slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      slide === idx
                        ? "w-7 bg-[#FF710B]"
                        : "w-2 bg-white/35 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-4 h-[112px] w-full overflow-hidden rounded-[18px] bg-[#1C2133] ring-1 ring-white/80 shadow-[0_0_24px_rgba(255,190,150,0.22)] md:mt-0 md:h-[118px] md:w-[236px] md:shrink-0">
            <ParticleImageTransition
              src={current.image}
              alt={current.title}
              onComplete={() => setTextSlide(slide)}
            />
          </div>
        </div>

        {/* Wedding Services Bento Section — Exact Reference UI/UX */}
        <div className="relative mt-14 grid grid-cols-1 gap-8 rounded-3xl bg-gradient-to-br from-[#FFF8F2]/60 via-white to-white p-2 sm:p-4 lg:grid-cols-[0.95fr_1.45fr] lg:items-start lg:gap-10">
          {/* Left Column */}
          <div className="relative flex h-full flex-col justify-between pt-2">
            {/* Subtle botanical line-art accent */}
            <svg
              className="pointer-events-none absolute -right-2 top-8 hidden h-20 w-16 text-[#FFD6B5] lg:block"
              viewBox="0 0 64 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10 74 C22 50, 38 28, 56 8" />
              <path d="M22 56 C10 50, 10 40, 22 36 C28 42, 28 50, 22 56 Z" />
              <path d="M36 38 C46 32, 54 36, 52 46 C44 50, 36 44, 36 38 Z" />
            </svg>

            <div>
              {/* Pill Eyebrow */}
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD6B5] bg-[#FFF8F2] px-3.5 py-1.5 text-[12px] font-semibold text-[#FF710B]">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="9" cy="13" r="4.5" />
                  <circle cx="15" cy="13" r="4.5" />
                </svg>
                Wedding Services
              </span>

              {/* Editorial Serif Headline */}
              <h3
                id="wedding-services-heading"
                className="mt-4 font-serif text-[32px] font-bold italic leading-[1.12] tracking-tight text-[#08243D] sm:text-[40px]"
              >
                Everything for Your
                <br />
                <span className="relative inline-block text-[#FF710B]">
                  Perfect Wedding
                  <svg
                    className="mt-0.5 h-2.5 w-full text-[#FF710B]/70"
                    viewBox="0 0 220 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M2 9 C60 2, 160 2, 218 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </span>
              </h3>

              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[#667085]">
                Discover complete wedding solutions from elegant setups to memorable celebrations.
              </p>

              {/* 4x2 Minimal Icon Service Tiles */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SERVICES.map((service) => {
                  const isActive = activeService === service.label;
                  return (
                    <button
                      key={service.label}
                      type="button"
                      onClick={() => setActiveService(service.label)}
                      className={`group flex flex-col items-center justify-center rounded-2xl border px-3 py-4 text-center transition-all duration-200 ${
                        isActive
                          ? "border-[#FF710B] bg-white shadow-[0_8px_22px_rgba(255,113,11,0.14)]"
                          : "border-transparent bg-[#FFF8F2] hover:border-[#FFD6B5] hover:bg-white"
                      }`}
                    >
                      <span className="text-[#FF710B] transition-transform duration-200 group-hover:scale-110">
                        {service.icon}
                      </span>
                      <span className="mt-2.5 text-[11.5px] font-semibold leading-tight text-[#08243D]">
                        {service.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Custom Wedding Plan CTA Card */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#FFD6B5]/70 bg-[#FFF8F2] px-5 py-4">
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#FF710B] shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
                <div>
                  <p className="text-[14px] font-bold text-[#08243D]">
                    Need a Custom Wedding Plan?
                  </p>
                  <p className="text-[12px] text-[#667085]">
                    Explore all curated mandap, stage &amp; decor setups.
                  </p>
                </div>
              </div>

              <Link
                href="/wedding"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FF710B] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(255,113,11,0.28)] transition-colors hover:bg-[#e86200]"
              >
                <span>View All</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Column: Perfectly Balanced 2-Column Staggered Bento */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Column 1: Tall + Short */}
            <div className="flex flex-col gap-4">
              <Link
                href="/wedding/pre-wedding"
                className="group relative h-[300px] overflow-hidden rounded-2xl bg-[#FFF8F2] shadow-[0_10px_28px_rgba(8,36,61,0.08)]"
              >
                <Image
                  src="/hero/gen-anniversary-heart.jpg"
                  alt="Pre Wedding romantic floral arch celebration"
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08243D]/80 via-[#08243D]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-16 text-white">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3E6] px-2.5 py-0.5 text-[10.5px] font-bold text-[#FF710B]">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Explore
                  </span>
                  <h4 className="mt-2 text-[22px] font-bold">Pre Wedding</h4>
                  <p className="mt-0.5 text-[12.5px] text-white/85">
                    Beautiful celebrations before the big day
                  </p>
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <span className="h-1.5 w-6 rounded-full bg-[#FF710B]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                  </div>
                </div>
                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#FF710B] shadow-md transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>

              <Link
                href="/wedding/post-wedding"
                className="group relative h-[240px] overflow-hidden rounded-2xl bg-[#FFF8F2] shadow-[0_10px_28px_rgba(8,36,61,0.08)]"
              >
                <Image
                  src="/hero/wedding-stage.jpg"
                  alt="Post Wedding celebration stage decor"
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover object-[50%_70%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08243D]/80 via-[#08243D]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-16 text-white">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3E6] px-2.5 py-0.5 text-[10.5px] font-bold text-[#FF710B]">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Explore
                  </span>
                  <h4 className="mt-2 text-[22px] font-bold">Post Wedding</h4>
                  <p className="mt-0.5 text-[12.5px] text-white/85">
                    Memorable celebrations after the vows
                  </p>
                </div>
                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#FF710B] shadow-md transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </div>

            {/* Column 2: Short + Tall */}
            <div className="flex flex-col gap-4">
              <Link
                href="/wedding/wedding-day"
                className="group relative h-[240px] overflow-hidden rounded-2xl bg-[#FFF8F2] shadow-[0_10px_28px_rgba(8,36,61,0.08)]"
              >
                <Image
                  src="/hero/gen-wedding-mandap.jpg"
                  alt="Wedding Day grand floral mandap setup"
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08243D]/80 via-[#08243D]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-16 text-white">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3E6] px-2.5 py-0.5 text-[10.5px] font-bold text-[#FF710B]">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Explore
                  </span>
                  <h4 className="mt-2 text-[22px] font-bold">Wedding Day</h4>
                  <p className="mt-0.5 truncate text-[12.5px] text-white/85">
                    Elegant setups for your wedding ceremony
                  </p>
                </div>
                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#FF710B] shadow-md transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>

              <Link
                href="/wedding/reception"
                className="group relative h-[300px] overflow-hidden rounded-2xl bg-[#FFF8F2] shadow-[0_10px_28px_rgba(8,36,61,0.08)]"
              >
                <Image
                  src="/hero/reception-tent.jpg"
                  alt="Grand Wedding Reception hall with chandelier and drapes"
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08243D]/80 via-[#08243D]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-16 text-white">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3E6] px-2.5 py-0.5 text-[10.5px] font-bold text-[#FF710B]">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Explore
                  </span>
                  <h4 className="mt-2 text-[22px] font-bold">Reception</h4>
                  <p className="mt-0.5 text-[12.5px] text-white/85">
                    A new chapter together in grand style
                  </p>
                </div>
                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#FF710B] shadow-md transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
