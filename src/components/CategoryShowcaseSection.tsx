"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface DecorationCard {
  id: string;
  title: string;
  image: string;
  badge: "Premium" | "Trending" | "Best Value";
  price: string;
  originalPrice: string;
  discount: string;
  savings: string;
  category: string;
}

const TABS = [
  "Birthday",
  "Anniversary",
  "Baby Shower",
  "Haldi",
  "Mehendi",
  "Room Decor",
] as const;

const CARDS: DecorationCard[] = [
  {
    id: "dreamy-teddy-moon",
    title: "Dreamy Teddy Moon Birthday Decor",
    image: "/hero/baby-shower-bear.jpg",
    badge: "Premium",
    price: "₹18,000",
    originalPrice: "₹22,999",
    discount: "22% OFF",
    savings: "Save ₹4,999",
    category: "Birthday",
  },
  {
    id: "pastel-blue-birthday",
    title: "Pastel Blue Birthday Decoration",
    image: "/hero/gen-birthday-arch.jpg",
    badge: "Trending",
    price: "₹7,999",
    originalPrice: "₹8,999",
    discount: "11% OFF",
    savings: "Save ₹1,000",
    category: "Birthday",
  },
  {
    id: "pink-blue-baby-shower",
    title: "Pink & Blue Balloon Backdrop Setup",
    image: "/hero/birthday-cake.jpg",
    badge: "Best Value",
    price: "₹7,999",
    originalPrice: "₹9,999",
    discount: "20% OFF",
    savings: "Save ₹2,000",
    category: "Birthday",
  },
  {
    id: "royal-rose-anniversary",
    title: "Red Rose Heart Anniversary Setup",
    image: "/hero/gen-anniversary-heart.jpg",
    badge: "Premium",
    price: "₹14,500",
    originalPrice: "₹17,999",
    discount: "19% OFF",
    savings: "Save ₹3,499",
    category: "Anniversary",
  },
  {
    id: "grand-mandap-setup",
    title: "Peach & Ivory Floral Mandap Decor",
    image: "/hero/gen-wedding-mandap.jpg",
    badge: "Trending",
    price: "₹24,999",
    originalPrice: "₹29,999",
    discount: "17% OFF",
    savings: "Save ₹5,000",
    category: "Haldi",
  },
  {
    id: "purple-drape-reception",
    title: "Grand Reception Tent & Chandelier",
    image: "/hero/reception-tent.jpg",
    badge: "Best Value",
    price: "₹19,999",
    originalPrice: "₹24,999",
    discount: "20% OFF",
    savings: "Save ₹5,000",
    category: "Mehendi",
  },
  {
    id: "blush-rose-room-decor",
    title: "Romantic Rose Room Decoration",
    image: "/hero/anniversary-roses.jpg",
    badge: "Trending",
    price: "₹5,499",
    originalPrice: "₹6,999",
    discount: "21% OFF",
    savings: "Save ₹1,500",
    category: "Room Decor",
  },
  {
    id: "royal-stage-evening",
    title: "Evening Garden Stage Decor",
    image: "/hero/wedding-stage.jpg",
    badge: "Premium",
    price: "₹21,999",
    originalPrice: "₹26,999",
    discount: "19% OFF",
    savings: "Save ₹5,000",
    category: "Baby Shower",
  },
];

const ASYMMETRIC_CARD_SHAPES = [
  "rounded-tl-[28px] rounded-br-[28px] rounded-tr-lg rounded-bl-lg",
  "rounded-tr-[28px] rounded-bl-[28px] rounded-tl-lg rounded-br-lg",
  "rounded-tl-[10px] rounded-tr-[32px] rounded-br-[10px] rounded-bl-[24px]",
  "rounded-tl-[32px] rounded-tr-[10px] rounded-br-[24px] rounded-bl-[10px]",
];

function BadgeIcon({ badge }: { badge: DecorationCard["badge"] }) {
  if (badge === "Premium") {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" />
      </svg>
    );
  }
  if (badge === "Trending") {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    );
  }
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export default function CategoryShowcaseSection() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("Birthday");
  const [stepIndex, setStepIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [withTransition, setWithTransition] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const displayedCards = [
    ...CARDS.filter((c) => c.category === activeTab),
    ...CARDS.filter((c) => c.category !== activeTab),
  ];

  const cardStepPx = 300; // 300px card + 0px gap

  useEffect(() => {
    if (isPaused) return;
    // Silky 0.65s glide + 0.95s rest = 1.6s per step
    const timer = setInterval(() => {
      setWithTransition(true);
      setStepIndex((prev) => prev + 1);
    }, 1600);
    return () => clearInterval(timer);
  }, [isPaused]);

  function handleTransitionEnd() {
    if (stepIndex >= displayedCards.length) {
      setWithTransition(false);
      setStepIndex(0);
    }
  }

  function scrollByAmount(direction: "left" | "right") {
    setWithTransition(true);
    setStepIndex((prev) => {
      if (direction === "left") {
        return prev <= 0 ? displayedCards.length - 1 : prev - 1;
      }
      return (prev + 1) % displayedCards.length;
    });
  }

  return (
    <section
      className="w-full bg-white py-10 sm:py-12"
      aria-labelledby="category-showcase-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="category-showcase-heading"
              className="text-[24px] font-bold tracking-tight text-[#08243D] sm:text-[28px]"
            >
              {activeTab} Decoration
            </h2>
            <div className="mt-1.5 h-[3px] w-10 rounded-full bg-[#FF710B]" />
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/${activeTab.toLowerCase().replace(/\s+/g, "-")}`}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#FF710B] transition-opacity hover:opacity-80"
            >
              <span>Explore More</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByAmount("left")}
                aria-label="Scroll left"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#142235] transition-colors hover:border-[#FF710B] hover:text-[#FF710B]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount("right")}
                aria-label="Scroll right"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#142235] transition-colors hover:border-[#FF710B] hover:text-[#FF710B]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          className="mt-5 flex items-center gap-6 overflow-x-auto border-b border-[#E5E7EB] pb-px sm:gap-8"
          role="tablist"
          aria-label="Decoration categories"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`relative shrink-0 pb-3 text-[14px] font-medium transition-colors sm:text-[15px] ${
                  isActive
                    ? "font-semibold text-[#FF710B]"
                    : "text-[#667085] hover:text-[#142235]"
                }`}
              >
                {tab}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#FF710B]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Smooth Continuous Scrolling Carousel — 0px radius, 0px gap */}
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-6 overflow-x-hidden pb-2"
        >
          <div
            className="marquee-track gap-0 will-change-transform"
            style={{ animationPlayState: isPaused ? "paused" : "running" }}
          >
          {[...displayedCards, ...displayedCards].map((card, idx) => (
            <article
              key={`${card.id}-${idx}`}
              className="flex w-[284px] shrink-0 flex-col overflow-hidden rounded-none border border-slate-200/80 bg-white p-0 sm:w-[300px]"
            >
              {/* Full-bleed edge-to-edge Image */}
              <div className="relative h-[205px] w-full overflow-hidden bg-[#FFF8F2]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="300px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/25 to-transparent" />
                <div className="absolute left-0 top-0 flex w-1/4 min-w-[78px] items-center justify-center gap-1 rounded-br-lg bg-white px-2 py-1.5 text-[10px] font-semibold text-[#08243D]">
                  <span className="shrink-0 text-[#FF710B]">
                    <BadgeIcon badge={card.badge} />
                  </span>
                  <span className="truncate">{card.badge}</span>
                </div>
              </div>

              {/* Separate smaller floating text card overlapping bottom of image */}
              <div className="relative z-10 mx-3 -mt-5 mb-2 flex flex-1 flex-col rounded-xl bg-[#FFF8F2] p-[3px] shadow-[0_8px_22px_rgba(8,36,61,0.08)]">
                <div className="flex flex-1 flex-col rounded-[9px] bg-white p-3.5">
                <div className="flex items-center justify-between gap-2 text-[11.5px] font-medium text-[#667085]">
                  <span className="uppercase tracking-[0.06em] text-[#FF710B]">
                    {card.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#344054]">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="#FF710B" aria-hidden="true">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    New
                  </span>
                </div>

                <h3 className="mt-1.5 truncate text-[15.5px] font-semibold tracking-tight text-[#08243D]">
                  {card.title}
                </h3>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[19px] font-bold tracking-tight text-[#08243D]">
                        {card.price}
                      </span>
                      <span className="text-[12.5px] text-[#98A2B3] line-through">
                        {card.originalPrice}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11.5px] font-medium text-emerald-700">
                      {card.savings}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg border border-emerald-200/70 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    {card.discount}
                  </span>
                </div>

                <button
                  type="button"
                  className="mt-4 inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#FF710B] text-[14px] font-semibold text-white shadow-[0_6px_16px_rgba(255,113,11,0.22)] transition-all duration-200 hover:bg-[#e86200] hover:shadow-[0_8px_20px_rgba(255,113,11,0.3)] active:scale-[0.98]"
                >
                  <span>Book Now</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
                </div>
              </div>
            </article>
          ))}

          {/* Explore More Dashed Card */}
          <div className="flex w-[260px] shrink-0 flex-col items-center justify-center rounded-xl border border-dashed border-[#FFD6B5] bg-gradient-to-b from-[#FFF8F2] to-white p-6 text-center sm:w-[275px]">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFEAD8] text-[#FF710B]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </div>
            <h3 className="mt-4 text-[17px] font-bold text-[#08243D]">
              Explore More
            </h3>
            <p className="mt-1.5 text-[13px] text-[#667085]">
              All {activeTab} setups &amp; balloon decorations
            </p>
            <Link
              href={`/${activeTab.toLowerCase().replace(/\s+/g, "-")}`}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#FF710B] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#e86200]"
            >
              <span>View All</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
          </div>
        </div>

        {/* Bottom Centered Outlined CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            href={`/${activeTab.toLowerCase().replace(/\s+/g, "-")}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#FF710B] bg-white px-7 py-3 text-[14px] font-semibold text-[#FF710B] transition-colors hover:bg-[#FFF8F2]"
          >
            <span>Explore More {activeTab} Decorations</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
