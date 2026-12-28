"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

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
  { label: "Mandap Decoration", image: "/hero/gen-wedding-mandap.jpg", href: "/wedding/mandap" },
  { label: "Stage Decoration", image: "/hero/wedding-stage.jpg", href: "/wedding/stage" },
  { label: "Engagement Decor", image: "/hero/gen-anniversary-heart.jpg", href: "/wedding/engagement" },
  { label: "Haldi", image: "/hero/birthday-cake.jpg", href: "/wedding/haldi" },
  { label: "Sangeet", image: "/hero/reception-tent.jpg", href: "/wedding/sangeet" },
  { label: "Mehendi", image: "/hero/anniversary-roses.jpg", href: "/wedding/mehendi" },
  { label: "DJ & Sound", image: "/hero/gen-birthday-arch.jpg", href: "/wedding/dj" },
  { label: "Bridal Makeup", image: "/hero/baby-shower-bear.jpg", href: "/wedding/makeup" },
];

export default function WeddingServicesSection() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const current = BANNER_SLIDES[slide];

  return (
    <section
      className="w-full bg-white py-10 sm:py-14"
      aria-labelledby="wedding-services-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Animated Dark Promo Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1E141B] via-[#2B1B24] to-[#08243D] px-6 py-7 shadow-[0_14px_36px_rgba(8,36,61,0.14)] sm:px-10 sm:py-8 md:flex md:items-center md:justify-between">
          <div
            key={slide}
            className="relative z-10 max-w-xl animate-[fadeSlideUp_500ms_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#FFD6B5]">
              {current.eyebrow}
            </p>
            <h2 className="mt-2 text-[22px] font-bold leading-snug text-white sm:text-[26px] md:text-[30px]">
              {current.title}{" "}
              <span className="text-[#FF710B]">{current.highlight}</span>
            </h2>
            <div className="mt-5 flex items-center gap-5">
              <Link
                href={current.href}
                className="group inline-flex items-center gap-2.5 text-[14px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                <span>{current.cta}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#FF710B] transition-transform duration-200 group-hover:translate-x-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>

              <div className="flex items-center gap-1.5" role="tablist" aria-label="Banner slides">
                {BANNER_SLIDES.map((s, idx) => (
                  <button
                    key={s.eyebrow}
                    type="button"
                    role="tab"
                    aria-selected={slide === idx}
                    onClick={() => setSlide(idx)}
                    aria-label={`Show slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      slide === idx
                        ? "w-6 bg-[#FF710B]"
                        : "w-1.5 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div
            key={`img-${slide}`}
            className="relative mt-6 h-[120px] w-full overflow-hidden rounded-xl ring-1 ring-white/15 md:mt-0 md:h-[138px] md:w-[270px] md:shrink-0"
          >
            <Image
              src={current.image}
              alt={current.title}
              fill
              sizes="270px"
              className="object-cover"
            />
          </div>

          {/* Animated bottom progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
            <div
              className="h-full bg-[#FF710B] transition-all duration-500 ease-out"
              style={{ width: `${((slide + 1) / BANNER_SLIDES.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Wedding Services Bento Section */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.45fr] lg:items-start lg:gap-10">
          {/* Left Column: Heading + 4x2 Service Grid + Anchored CTA */}
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-[#FF710B]" aria-hidden="true" />
                <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#FF710B]">
                  Wedding Services
                </span>
              </div>

              <h3
                id="wedding-services-heading"
                className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-[#08243D] sm:text-[34px]"
              >
                Everything for Your Perfect Wedding
              </h3>

              <div className="mt-5 flex justify-end">
                <span className="text-[12px] font-medium text-[#667085]">
                  Choose a service
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {SERVICES.map((service) => (
                  <Link
                    key={service.label}
                    href={service.href}
                    className="group flex flex-col items-center rounded-xl border border-slate-200/80 bg-white p-2.5 text-center shadow-[0_4px_14px_rgba(8,36,61,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF710B]/60 hover:shadow-[0_12px_24px_rgba(255,113,11,0.1)]"
                  >
                    <div className="relative h-[68px] w-full overflow-hidden rounded-lg bg-[#FFF8F2]">
                      <Image
                        src={service.image}
                        alt={service.label}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </div>
                    <span className="mt-2.5 text-[12px] font-semibold leading-tight text-[#142235] transition-colors group-hover:text-[#FF710B]">
                      {service.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-xl border border-[#FFD6B5]/60 bg-[#FFF8F2] px-4 py-3.5">
              <div>
                <p className="text-[13px] font-semibold text-[#08243D]">
                  Need a custom wedding plan?
                </p>
                <p className="text-[12px] text-[#667085]">
                  Explore all curated mandap, stage &amp; decor setups.
                </p>
              </div>
              <Link
                href="/wedding"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#FF710B] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#e86200]"
              >
                <span>View All</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Column: Sharp 2-Column Staggered Bento inside one curved outer card */}
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-white shadow-[0_12px_32px_rgba(8,36,61,0.1)] sm:grid-cols-2">
            {/* Column 1: Tall + Short */}
            <div className="flex flex-col gap-px">
              <Link
                href="/wedding/pre-wedding"
                className="group relative h-[300px] overflow-hidden rounded-none bg-[#FFF8F2] transition-all duration-300"
              >
                <Image
                  src="/hero/gen-anniversary-heart.jpg"
                  alt="Pre Wedding romantic floral arch celebration"
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08243D]/85 via-[#08243D]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-16 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FFD6B5]">
                    Explore
                  </p>
                  <h4 className="mt-1 text-[20px] font-bold">Pre Wedding</h4>
                  <p className="mt-0.5 text-[12.5px] text-white/80">
                    Beautiful celebrations before the big day
                  </p>
                </div>
                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#FF710B] shadow-md transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#FF710B] group-hover:text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>

              <Link
                href="/wedding/post-wedding"
                className="group relative h-[240px] overflow-hidden rounded-none bg-[#FFF8F2] transition-all duration-300"
              >
                <Image
                  src="/hero/wedding-stage.jpg"
                  alt="Post Wedding celebration stage decor"
                  fill
                  sizes="(max-width: 640px) 100vw, 35vw"
                  className="object-cover object-[50%_70%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08243D]/85 via-[#08243D]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-16 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FFD6B5]">
                    Explore
                  </p>
                  <h4 className="mt-1 text-[20px] font-bold">Post Wedding</h4>
                  <p className="mt-0.5 text-[12.5px] text-white/80">
                    Memorable celebrations after the vows
                  </p>
                </div>
                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#FF710B] shadow-md transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#FF710B] group-hover:text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </div>

            {/* Column 2: Short + Tall */}
            <div className="flex flex-col gap-px">
              <Link
                href="/wedding/wedding-day"
                className="group relative h-[240px] overflow-hidden rounded-none bg-[#FFF8F2] transition-all duration-300"
              >
                <Image
                  src="/hero/gen-wedding-mandap.jpg"
                  alt="Wedding Day grand floral mandap setup"
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08243D]/85 via-[#08243D]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-16 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FFD6B5]">
                    Explore
                  </p>
                  <h4 className="mt-1 text-[20px] font-bold">Wedding Day</h4>
                  <p className="mt-0.5 truncate text-[12.5px] text-white/80">
                    Elegant setups for your wedding ceremony
                  </p>
                </div>
                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#FF710B] shadow-md transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#FF710B] group-hover:text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>

              <Link
                href="/wedding/reception"
                className="group relative h-[300px] overflow-hidden rounded-none bg-[#FFF8F2] transition-all duration-300"
              >
                <Image
                  src="/hero/reception-tent.jpg"
                  alt="Grand Wedding Reception hall with chandelier and drapes"
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08243D]/85 via-[#08243D]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-16 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#FFD6B5]">
                    Explore
                  </p>
                  <h4 className="mt-1 text-[20px] font-bold">Reception</h4>
                  <p className="mt-0.5 text-[12.5px] text-white/80">
                    A new chapter together in grand style
                  </p>
                </div>
                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#FF710B] shadow-md transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#FF710B] group-hover:text-white">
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
