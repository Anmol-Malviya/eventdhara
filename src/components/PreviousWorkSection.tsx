"use client";

import { useEffect, useState } from "react";

const WORK_ITEMS = [
  {
    id: "welcome-baby",
    title: "Car & Welcome Baby",
    category: "Welcome Baby",
    duration: "0:45",
    video: "/vedio/703040bc5b0f4013c15b7786a6552927_720w.mp4",
    poster: "/hero/baby-shower-bear.jpg",
    delay: "0s",
  },
  {
    id: "baby-shower",
    title: "Baby Shower",
    category: "Baby Shower",
    duration: "0:38",
    video: "/vedio/ac7111160f1bdf1d62b7dbdbb8569de7.mp4",
    poster: "/hero/gen-birthday-arch.jpg",
    delay: "-2s",
  },
  {
    id: "merry-me",
    title: "Merry Me",
    category: "Proposal Decoration",
    duration: "0:52",
    video: "/vedio/d5e2c5a943f3bf96ca3346f369d6c818_720w.mp4",
    poster: "/hero/gen-anniversary-heart.jpg",
    delay: "-4s",
  },
  {
    id: "mascot",
    title: "Birthday Celebration",
    category: "Birthday Party Fun",
    duration: "0:41",
    video: "/vedio/c9878aaec6260c691d90ab9949e61c37_720w.mp4",
    poster: "/hero/birthday-cake.jpg",
    delay: "-6s",
  },
  {
    id: "anniversary-decor",
    title: "Wedding Mandap Reel",
    category: "Wedding",
    duration: "0:48",
    video: "/vedio/5e93d42c42d712f260b9fff7b3a20eb2.mp4",
    poster: "/hero/gen-wedding-mandap.jpg",
    delay: "-8s",
  },
];

export default function PreviousWorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORK_ITEMS.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="w-full bg-[#FFF8F2]/60 py-12 sm:py-16"
      aria-labelledby="previous-work-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#FF710B]">
              <span className="h-2 w-2 rounded-full bg-[#FF710B] animate-pulse" aria-hidden="true" />
              <span>Our Recent Celebrations</span>
            </div>
            <h2
              id="previous-work-heading"
              className="mt-1.5 text-[28px] font-bold tracking-tight text-[#08243D] sm:text-[34px]"
            >
              Previous <span className="text-[#FF710B]">Work</span>
            </h2>
            <p className="mt-1 text-[14px] text-[#667085]">
              Watch our latest celebration reels playing live in continuous motion.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD6B5] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#08243D] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            Auto-playing Reels
          </span>
        </div>

        {/* 5 Continuously Playing Reel Cards */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {WORK_ITEMS.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group flex flex-col text-left focus:outline-none"
              >
                <div
                  className={`relative h-[310px] w-full overflow-hidden rounded-2xl bg-[#08243D] shadow-[0_10px_28px_rgba(8,36,61,0.08)] transition-all duration-300 sm:h-[350px] lg:h-[370px] ${
                    isActive
                      ? "ring-2 ring-[#FF710B] ring-offset-2 ring-offset-[#FFF8F2]"
                      : "hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(8,36,61,0.14)]"
                  }`}
                >
                  {/* Looping HTML5 video with high-res poster fallback */}
                  <video
                    src={item.video}
                    poster={item.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#08243D]/70 via-transparent to-[#08243D]/25" />

                  {/* Top-left live playing indicator + animated equalizer bars */}
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                      <span className="w-[2px] rounded-full bg-[#FF710B] animate-[eqBar_0.8s_ease-in-out_infinite]" />
                      <span className="w-[2px] rounded-full bg-[#FF710B] animate-[eqBar_0.6s_ease-in-out_infinite_0.2s]" />
                      <span className="w-[2px] rounded-full bg-[#FF710B] animate-[eqBar_0.9s_ease-in-out_infinite_0.1s]" />
                    </span>
                    <span>Live</span>
                  </div>

                  {/* Bottom overlay info */}
                  <div className="absolute bottom-4 left-3 right-3 flex items-end justify-between gap-2 text-white">
                    <div className="min-w-0">
                      <h3 className="truncate text-[14.5px] font-bold leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 truncate text-[11.5px] font-medium text-[#FFD6B5]">
                        {item.category}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-black/60 px-2 py-0.5 text-[10.5px] font-semibold backdrop-blur-sm">
                      {item.duration}
                    </span>
                  </div>

                  {/* Continuous looping progress bar */}
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/20">
                    <div
                      className="h-full bg-[#FF710B] animate-[reelProgress_9s_linear_infinite]"
                      style={{ animationDelay: item.delay }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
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
                  ? "w-7 bg-[#FF710B]"
                  : "w-1.5 bg-[#FFD6B5] hover:bg-[#FF710B]/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
