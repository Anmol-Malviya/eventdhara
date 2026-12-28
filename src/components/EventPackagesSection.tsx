"use client";

import { useRef } from "react";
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
  },
  {
    id: "birthday-package",
    title: "Birthday Package",
    description: "Complete balloon backdrop, cake table, and warm lighting setup.",
    price: "₹4,000",
    image: "/hero/baby-shower-bear.jpg",
    href: "/packages/birthday-package",
  },
  {
    id: "anniversary-romance",
    title: "Anniversary Romance Bundle",
    description: "Heart-shaped rose arch with candles, fairy lights, and table decor.",
    price: "₹9,999",
    image: "/hero/gen-anniversary-heart.jpg",
    href: "/packages/anniversary-romance",
  },
  {
    id: "wedding-mandap-pack",
    title: "Wedding Mandap Package",
    description: "Grand floral mandap arch, chandelier, drapes, and stage sofa.",
    price: "₹24,999",
    image: "/hero/gen-wedding-mandap.jpg",
    href: "/packages/wedding-mandap",
  },
];

export default function EventPackagesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(dir: "left" | "right") {
    scrollRef.current?.scrollBy({
      left: dir === "left" ? -340 : 340,
      behavior: "smooth",
    });
  }

  return (
    <section
      className="w-full bg-white py-10 sm:py-12"
      aria-labelledby="event-packages-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#FF710B]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
              </svg>
              <span>Curated Bundles</span>
            </div>
            <h2
              id="event-packages-heading"
              className="mt-1.5 text-[26px] font-bold tracking-tight text-[#08243D] sm:text-[32px]"
            >
              Our Event Packages
            </h2>
            <p className="mt-1 text-[14px] text-[#667085]">
              Choose a complete package for your celebration and customize it your way.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Previous packages"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#142235] transition-colors hover:border-[#FF710B] hover:text-[#FF710B]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Next packages"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF710B] text-white shadow-[0_6px_16px_rgba(255,113,11,0.28)] transition-colors hover:bg-[#e86200]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Packages Scroll Row */}
        <div
          ref={scrollRef}
          className="mt-7 flex gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PACKAGES.map((pkg) => (
            <Link
              key={pkg.id}
              href={pkg.href}
              className="group flex w-[290px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_6px_20px_rgba(8,36,61,0.03)] transition-all duration-200 hover:border-[#FFD6B5] hover:shadow-[0_12px_28px_rgba(8,36,61,0.07)] sm:w-[320px]"
            >
              <div className="relative h-[220px] w-full overflow-hidden bg-[#FFF8F2]">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  sizes="320px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[16px] font-bold text-[#08243D]">
                  {pkg.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#667085]">
                  {pkg.description}
                </p>

                <div className="mt-5 flex items-end justify-between pt-2">
                  <div>
                    <p className="text-[11.5px] font-medium text-[#667085]">
                      Starting from
                    </p>
                    <p className="mt-0.5 text-[18px] font-bold text-[#FF710B]">
                      {pkg.price}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF8F2] text-[#FF710B] transition-colors group-hover:bg-[#FF710B] group-hover:text-white">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Centered Outlined CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 rounded-full border border-[#FFD6B5] bg-white px-7 py-2.5 text-[14px] font-semibold text-[#FF710B] transition-colors hover:border-[#FF710B] hover:bg-[#FFF8F2]"
          >
            <span>View All Packages</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
