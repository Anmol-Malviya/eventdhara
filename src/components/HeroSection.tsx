"use client";

import OrganicImage from "./OrganicImage";
import EventFilterBar from "./EventFilterBar";

export default function HeroSection() {
  return (
    <section
      className="relative w-full overflow-x-clip bg-white px-[6px] py-[6px]"
      aria-label="Event showcase hero"
    >
      <div className="w-full space-y-[6px]">
        {/* TOP ROW: 2 organic promo banners */}
        <div className="grid grid-cols-1 items-stretch gap-[6px] md:grid-cols-[1.75fr_1fr]">
          <OrganicImage
            src="/hero/gen-birthday-banner.jpg"
            alt="Explore Birthday Party Packages — Book your dream event from EventDhara"
            clipId="hero-pebble-mandap"
            viewBoxWidth={1020}
            viewBoxHeight={340}
            clipPathD="M 10 180 C 12 68, 120 12, 260 12 C 420 12, 540 54, 700 42 C 840 32, 956 14, 996 92 C 1026 150, 990 250, 900 288 C 790 334, 650 282, 510 302 C 360 324, 160 348, 66 294 C 24 270, 8 232, 10 180 Z"
            accentPathD="M 8 176 C 12 64, 122 8, 262 8 C 422 8, 544 50, 704 38 C 842 28, 960 10, 1000 90 C 1030 150, 994 252, 902 292 C 790 338, 650 286, 510 306 C 358 328, 158 352, 62 296 C 20 272, 6 232, 8 176 Z"
            accentStrokeWidth={4}
            objectPosition="50% 50%"
            objectFit="contain"
            priority
            className="h-full"
          />

          <OrganicImage
            src="/hero/gen-wedding-offer.jpg"
            alt="Wedding Season Offer — Flat ₹3,000 OFF on Every Decoration"
            clipId="hero-pebble-banquet"
            viewBoxWidth={620}
            viewBoxHeight={340}
            clipPathD="M 22 252 C 10 166, 62 86, 160 66 C 276 42, 410 6, 536 12 C 594 16, 616 70, 614 148 C 612 226, 608 310, 546 326 C 464 348, 340 310, 210 324 C 110 334, 34 330, 22 252 Z"
            accentPathD="M 20 254 C 8 164, 60 82, 160 62 C 278 38, 412 2, 538 8 C 598 12, 618 68, 616 148 C 614 228, 610 314, 546 330 C 464 352, 340 314, 210 328 C 108 338, 32 334, 20 254 Z"
            accentStrokeWidth={4}
            objectPosition="50% 50%"
            objectFit="contain"
            priority
            className="h-full"
          />
        </div>

        {/* MIDDLE ROW: Centered EventFilterBar */}
        <div className="relative z-20 w-full py-1">
          <EventFilterBar />
        </div>

        {/* BOTTOM ROW: 3 organic cards — Birthday Arch + Anniversary Heart + Wedding Mandap */}
        <div className="grid grid-cols-1 items-stretch gap-[6px] sm:grid-cols-2 md:grid-cols-[1.15fr_1fr_1.15fr]">
          <OrganicImage
            src="/hero/gen-birthday-arch.jpg"
            alt="Vibrant birthday balloon arch decoration with glowing Happy Birthday neon sign and cake"
            clipId="hero-pebble-stage"
            viewBoxWidth={620}
            viewBoxHeight={270}
            clipPathD="M 10 150 C 12 52, 92 12, 210 14 C 330 16, 420 42, 510 28 C 576 18, 614 68, 612 146 C 610 220, 562 262, 480 258 C 360 252, 240 264, 110 260 C 40 258, 8 218, 10 150 Z"
            accentPathD="M 8 150 C 10 50, 92 8, 210 10 C 330 12, 420 38, 510 24 C 578 14, 616 66, 614 146 C 612 222, 564 266, 480 262 C 360 256, 240 268, 110 264 C 38 262, 6 220, 8 150 Z"
            accentStrokeWidth={4}
            objectPosition="50% 45%"
            className="h-full sm:col-span-2 md:col-span-1"
          />

          <OrganicImage
            src="/hero/gen-anniversary-heart.jpg"
            alt="Romantic anniversary candlelight dinner with glowing red rose heart-shaped arch"
            clipId="hero-pebble-cake"
            viewBoxWidth={560}
            viewBoxHeight={270}
            clipPathD="M 12 162 C 16 74, 106 20, 224 14 C 340 8, 434 30, 496 76 C 556 120, 560 198, 502 234 C 428 278, 290 258, 160 262 C 66 264, 8 232, 12 162 Z"
            accentPathD="M 10 162 C 14 72, 106 16, 224 10 C 342 4, 436 26, 498 74 C 558 118, 562 200, 504 238 C 428 282, 290 262, 160 266 C 64 268, 6 234, 10 162 Z"
            accentStrokeWidth={3.5}
            accentOpacity={0.75}
            objectPosition="50% 45%"
            className="h-full"
          />

          <OrganicImage
            src="/hero/gen-wedding-mandap.jpg"
            alt="Grand outdoor Indian wedding mandap stage with peach and ivory floral arch, crystal chandelier, and cream sofa"
            clipId="hero-pebble-baby"
            viewBoxWidth={620}
            viewBoxHeight={270}
            clipPathD="M 12 146 C 14 66, 98 32, 210 22 C 330 12, 480 -2, 578 46 C 612 72, 614 148, 606 206 C 596 256, 518 262, 390 260 C 260 258, 120 264, 48 236 C 14 224, 10 192, 12 146 Z"
            accentPathD="M 10 146 C 12 64, 98 28, 210 18 C 330 8, 482 -6, 580 44 C 614 70, 616 148, 608 208 C 598 258, 518 266, 390 264 C 258 262, 118 268, 46 240 C 12 226, 8 194, 10 146 Z"
            accentStrokeWidth={4}
            objectPosition="50% 45%"
            className="h-full"
          />
        </div>
      </div>
    </section>
  );
}
