"use client";

import Image from "next/image";
import Link from "next/link";

const PACKAGES = [
  {
    id: "mini-birthday-celebration",
    title: "Mini Birthday Celebration",
    description: "A compact birthday setup, beautifully styled for celebrations.",
    price: "₹4,999",
    image: "/hero/gen-birthday-arch.jpg",
    href: "/packages/mini-birthday-celebration",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
        <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
        <path d="M2 21h20" />
        <path d="M7 8v3" />
        <path d="M12 8v3" />
        <path d="M17 8v3" />
      </svg>
    ),
  },
  {
    id: "birthday-package",
    title: "Birthday Package",
    description: "Complete balloon backdrop, cake table, and warm lighting setup.",
    price: "₹4,000",
    image: "/hero/baby-shower-bear.jpg",
    href: "/packages/birthday-package",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: "anniversary-romance",
    title: "Anniversary Romance Bundle",
    description: "Heart-shaped rose arch with candles, fairy lights, and table decor.",
    price: "₹9,999",
    image: "/hero/gen-anniversary-heart.jpg",
    href: "/packages/anniversary-romance",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
  {
    id: "wedding-mandap-pack",
    title: "Wedding Mandap Package",
    description: "Grand floral mandap arch, chandelier, drapes, and stage sofa.",
    price: "₹24,999",
    image: "/hero/gen-wedding-mandap.jpg",
    href: "/packages/wedding-mandap",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 20h16" />
        <path d="M6 20V9" />
        <path d="M18 20V9" />
        <path d="M3 9c3-1 6-4 9-6 3 2 6 5 9 6" />
        <path d="M8 20v-5a4 4 0 0 1 8 0v5" />
      </svg>
    ),
  },
  {
    id: "reception-gala",
    title: "Grand Reception Gala",
    description: "Purple & ivory draped hall with chandeliers and dining florals.",
    price: "₹29,999",
    image: "/hero/reception-tent.jpg",
    href: "/packages/reception-gala",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" />
      </svg>
    ),
  },
  {
    id: "romantic-room-setup",
    title: "Romantic Rose Room Decor",
    description: "Candlelight room styling with fresh rose petals and warm lights.",
    price: "₹5,499",
    image: "/hero/anniversary-roses.jpg",
    href: "/packages/romantic-room-decor",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
  {
    id: "garden-stage-evening",
    title: "Garden Stage Evening Setup",
    description: "Cream tufted sofa stage with floral urns and glowing lanterns.",
    price: "₹21,999",
    image: "/hero/wedding-stage.jpg",
    href: "/packages/garden-stage",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 20h18" />
        <path d="M5 20V7h14v13" />
        <path d="M9 20v-4a3 3 0 0 1 6 0v4" />
      </svg>
    ),
  },
  {
    id: "candlelight-cake-celebration",
    title: "Candlelight Cake Celebration",
    description: "Intimate table styling with custom cake stand and warm bokeh.",
    price: "₹3,499",
    image: "/hero/birthday-cake.jpg",
    href: "/packages/candlelight-cake",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
        <path d="M2 21h20" />
        <path d="M12 8v3" />
      </svg>
    ),
  },
];

export default function EventPackagesSection() {
  return (
    <section
      className="w-full bg-white py-10 sm:py-14"
      aria-labelledby="event-packages-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#FF710B]">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
              </svg>
              <span>Curated Bundles</span>
              <span className="h-[1.5px] w-10 rounded-full bg-[#FF710B]/70" aria-hidden="true" />
            </div>
            <h2
              id="event-packages-heading"
              className="mt-1.5 text-[28px] font-bold tracking-tight text-[#08243D] sm:text-[34px]"
            >
              Our <span className="text-[#FF710B]">Event Packages</span>
            </h2>
            <p className="mt-1 text-[14px] text-[#667085]">
              Choose a complete package for your celebration and customize it your way.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Previous packages"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#142235] shadow-sm transition-colors hover:border-[#FF710B] hover:text-[#FF710B]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next packages"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF710B] text-white shadow-[0_6px_16px_rgba(255,113,11,0.32)] transition-colors hover:bg-[#e86200]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Smooth Infinite Marquee Carousel */}
        <div className="mt-7 overflow-x-hidden pb-3">
          <div className="marquee-track gap-5 pr-5">
            {[...PACKAGES, ...PACKAGES].map((pkg, idx) => (
              <Link
                key={`${pkg.id}-${idx}`}
                href={pkg.href}
                className="group flex w-[290px] shrink-0 flex-col overflow-hidden rounded-[22px] border border-slate-100 bg-white shadow-[0_10px_28px_rgba(8,36,61,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(8,36,61,0.1)] sm:w-[310px]"
              >
              {/* Full-bleed top image */}
              <div className="relative h-[220px] w-full overflow-hidden bg-[#FFF8F2]">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>

              {/* Separate smaller floating text card overlapping bottom of image */}
              <div className="relative z-10 mx-3 -mt-6 mb-3 flex flex-1 flex-col rounded-[18px] border border-slate-100 bg-white p-3.5 shadow-[0_10px_24px_rgba(8,36,61,0.1)]">
                <div className="flex items-center gap-2.5">
                  <span className="shrink-0 text-[#FF710B]">{pkg.icon}</span>
                  <span className="h-4 w-px shrink-0 bg-slate-200" aria-hidden="true" />
                  <h3 className="truncate text-[15px] font-bold text-[#08243D]">
                    {pkg.title}
                  </h3>
                </div>

                <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-[#667085]">
                  {pkg.description}
                </p>

                {/* Bottom Soft-Cream Price Pill Bar */}
                <div className="mt-auto pt-4">
                  <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#FFF6EE] py-2 pl-3.5 pr-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-[11.5px] font-medium text-[#667085]">
                        Starting from
                      </span>
                      <span className="h-4 w-px bg-[#FFD6B5]" aria-hidden="true" />
                      <span className="text-[17px] font-bold text-[#FF710B]">
                        {pkg.price}
                      </span>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF710B] text-white shadow-sm transition-transform duration-200 group-hover:translate-x-0.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
