"use client";

const WORK_ITEMS = [
  {
    id: "welcome-baby",
    title: "Car & Welcome Baby",
    category: "Welcome Baby",
    video: "/vedio/703040bc5b0f4013c15b7786a6552927_720w.mp4",
    poster: "/hero/baby-shower-bear.jpg",
  },
  {
    id: "baby-shower",
    title: "Baby Shower",
    category: "Baby Shower",
    video: "/vedio/ac7111160f1bdf1d62b7dbdbb8569de7.mp4",
    poster: "/hero/gen-birthday-arch.jpg",
  },
  {
    id: "merry-me",
    title: "Merry Me",
    category: "Proposal Decoration",
    video: "/vedio/d5e2c5a943f3bf96ca3346f369d6c818_720w.mp4",
    poster: "/hero/gen-anniversary-heart.jpg",
  },
  {
    id: "mascot",
    title: "Birthday Celebration",
    category: "Birthday Party Fun",
    video: "/vedio/c9878aaec6260c691d90ab9949e61c37_720w.mp4",
    poster: "/hero/birthday-cake.jpg",
  },
  {
    id: "anniversary-decor",
    title: "Wedding Mandap Reel",
    category: "Wedding",
    video: "/vedio/5e93d42c42d712f260b9fff7b3a20eb2.mp4",
    poster: "/hero/gen-wedding-mandap.jpg",
  },
];

export default function PreviousWorkSection() {
  return (
    <section
      className="w-full overflow-x-hidden bg-[#FFF8F2]/60 py-12 sm:py-16"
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
            className="mt-1.5 text-[28px] font-bold tracking-tight text-[#08243D] sm:text-[34px]"
          >
            Previous <span className="text-[#FF710B]">Work</span>
          </h2>
          <p className="mt-1 text-[14px] text-[#667085]">
            Take a look at the celebrations we&apos;ve beautifully crafted.
          </p>
        </div>
      </div>

      {/* Clean Infinite Marquee Video Cards */}
      <div className="mt-8 w-full overflow-x-hidden">
        <div className="marquee-track gap-4 pr-4">
          {[...WORK_ITEMS, ...WORK_ITEMS].map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className="w-[230px] shrink-0 sm:w-[260px]"
            >
              <div className="relative h-[340px] w-full overflow-hidden rounded-2xl bg-[#08243D] shadow-[0_8px_24px_rgba(8,36,61,0.08)] sm:h-[380px]">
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
              </div>
              <h3 className="mt-3 truncate text-[14.5px] font-bold text-[#08243D]">
                {item.title}
              </h3>
              <p className="mt-0.5 truncate text-[12px] font-medium text-[#FF710B]">
                {item.category}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
