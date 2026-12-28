"use client";

import { useState } from "react";
import Image from "next/image";

const WORK_ITEMS = [
  {
    id: "welcome-baby",
    title: "Car & Welcome Baby",
    category: "Welcome Baby",
    duration: "0:45",
    image: "/hero/baby-shower-bear.jpg",
  },
  {
    id: "baby-shower",
    title: "Baby Shower",
    category: "Baby Shower",
    duration: "0:45",
    image: "/hero/gen-birthday-arch.jpg",
  },
  {
    id: "merry-me",
    title: "Merry Me",
    category: "Proposal Decoration",
    duration: "0:45",
    image: "/hero/gen-anniversary-heart.jpg",
  },
  {
    id: "mascot",
    title: "Mascot",
    category: "Birthday Party Fun",
    duration: "0:45",
    image: "/hero/birthday-cake.jpg",
  },
  {
    id: "anniversary-decor",
    title: "Anniversary Decoration",
    category: "Anniversary",
    duration: "0:45",
    image: "/hero/gen-wedding-mandap.jpg",
  },
];

export default function PreviousWorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      className="w-full bg-[#FFF8F2]/60 py-12 sm:py-14"
      aria-labelledby="previous-work-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div>
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#FF710B]">
            Our Recent Celebrations
          </p>
          <h2
            id="previous-work-heading"
            className="mt-1.5 text-[26px] font-bold tracking-tight text-[#08243D] sm:text-[32px]"
          >
            Previous Work
          </h2>
          <p className="mt-1 text-[14px] text-[#667085]">
            Take a look at the celebrations we&apos;ve beautifully crafted.
          </p>
        </div>

        {/* 5 Vertical Reel Cards */}
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {WORK_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group flex flex-col text-left focus:outline-none"
            >
              <div className="relative h-[300px] w-full overflow-hidden rounded-2xl bg-[#FFF8F2] shadow-[0_8px_24px_rgba(8,36,61,0.06)] sm:h-[340px] lg:h-[360px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-[#08243D]/15 transition-colors group-hover:bg-[#08243D]/25" />

                {/* Centered Play Button */}
                <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#FF710B] shadow-lg transition-transform duration-200 group-hover:scale-110">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="ml-0.5"
                    aria-hidden="true"
                  >
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                </span>

                {/* Duration Badge */}
                <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                  {item.duration}
                </span>
              </div>

              <h3 className="mt-3 text-[15px] font-bold text-[#08243D] group-hover:text-[#FF710B]">
                {item.title}
              </h3>
              <p className="mt-0.5 text-[12px] font-medium text-[#FF710B]">
                {item.category}
              </p>
            </button>
          ))}
        </div>

        {/* Pagination Dots */}
        <div
          className="mt-8 flex items-center justify-center gap-1.5"
          aria-label="Gallery indicator"
        >
          {WORK_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select ${item.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === idx
                  ? "w-6 bg-[#FF710B]"
                  : "w-1.5 bg-[#FFD6B5] hover:bg-[#FF710B]/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
