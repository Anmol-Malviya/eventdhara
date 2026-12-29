"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Globe,
  Play,
  Share2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface Testimonial {
  name: string;
  title: string;
  description: string;
  imageUrl: string;
  instagramUrl?: string;
  twitterUrl?: string;
  youtubeUrl?: string;
  linkedinUrl?: string;
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    name: "Priya Gupta",
    title: "Anniversary Celebration, Indore",
    description:
      "Booked our anniversary decoration in just 10 minutes through EventDhara. The rose arch, candlelight table, and warm fairy lights were delivered exactly as promised.",
    imageUrl: "/hero/gen-anniversary-heart.jpg",
    instagramUrl: "#",
    twitterUrl: "#",
    youtubeUrl: "#",
    linkedinUrl: "#",
  },
  {
    name: "Suhel Shehla",
    title: "Grand Wedding Mandap, Bhopal",
    description:
      "The mandap and stage decoration were even more breathtaking in person than in the photos. Our families were blown away by the floral styling and punctuality.",
    imageUrl: "/hero/gen-wedding-mandap.jpg",
    instagramUrl: "#",
    twitterUrl: "#",
    youtubeUrl: "#",
    linkedinUrl: "#",
  },
  {
    name: "Meera Joshi",
    title: "Birthday & Reception Decor, Indore",
    description:
      "Smooth planning, transparent pricing, and a super friendly team. From the balloon arch to the reception drapes, everything felt effortless and premium.",
    imageUrl: "/hero/reception-tent.jpg",
    instagramUrl: "#",
    twitterUrl: "#",
    youtubeUrl: "#",
    linkedinUrl: "#",
  },
];

export interface TestimonialCarouselProps {
  className?: string;
  items?: Testimonial[];
}

export function TestimonialCarousel({
  className,
  items = DEFAULT_TESTIMONIALS,
}: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () =>
    setCurrentIndex((index) => (index + 1) % items.length);
  const handlePrevious = () =>
    setCurrentIndex((index) => (index - 1 + items.length) % items.length);

  const currentTestimonial = items[currentIndex];

  const socialIcons = [
    { icon: Camera, url: currentTestimonial.instagramUrl, label: "Instagram" },
    { icon: Globe, url: currentTestimonial.twitterUrl, label: "Website" },
    { icon: Play, url: currentTestimonial.youtubeUrl, label: "YouTube" },
    { icon: Share2, url: currentTestimonial.linkedinUrl, label: "Share" },
  ];

  return (
    <div className={cn("w-full max-w-5xl mx-auto px-4", className)}>
      {/* Desktop layout */}
      <div className="hidden md:flex relative items-center">
        {/* Image */}
        <div className="w-[460px] h-[420px] rounded-3xl overflow-hidden bg-[#FFF8F2] flex-shrink-0 shadow-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial.imageUrl}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full h-full"
            >
              <Image
                src={currentTestimonial.imageUrl}
                alt={currentTestimonial.name}
                width={460}
                height={420}
                className="w-full h-full object-cover"
                draggable={false}
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Overlapping Card */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_20px_50px_rgba(8,36,61,0.12)] p-8 ml-[-80px] z-10 max-w-xl flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <div className="mb-5">
                <h3 className="text-2xl font-bold text-[#08243D] mb-1.5">
                  {currentTestimonial.name}
                </h3>
                <p className="text-sm font-medium text-[#FF710B]">
                  {currentTestimonial.title}
                </p>
              </div>

              <p className="text-[#344054] text-base leading-relaxed mb-7">
                &ldquo;{currentTestimonial.description}&rdquo;
              </p>

              <div className="flex space-x-3">
                {socialIcons.map(({ icon: IconComponent, url, label }) => (
                  <Link
                    key={label}
                    href={url || "#"}
                    className="w-11 h-11 bg-[#08243D] rounded-full flex items-center justify-center transition-all hover:bg-[#FF710B] hover:scale-105 cursor-pointer"
                    aria-label={label}
                  >
                    <IconComponent className="w-4 h-4 text-white" />
                  </Link>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile layout */}
      <div className="md:hidden max-w-sm mx-auto text-center bg-transparent">
        <div className="w-full aspect-square bg-[#FFF8F2] rounded-3xl overflow-hidden mb-6 shadow-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial.imageUrl}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full h-full"
            >
              <Image
                src={currentTestimonial.imageUrl}
                alt={currentTestimonial.name}
                width={400}
                height={400}
                className="w-full h-full object-cover"
                draggable={false}
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="px-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <h3 className="text-xl font-bold text-[#08243D] mb-1.5">
                {currentTestimonial.name}
              </h3>
              <p className="text-sm font-medium text-[#FF710B] mb-4">
                {currentTestimonial.title}
              </p>
              <p className="text-[#344054] text-sm leading-relaxed mb-6">
                &ldquo;{currentTestimonial.description}&rdquo;
              </p>
              <div className="flex justify-center space-x-3">
                {socialIcons.map(({ icon: IconComponent, url, label }) => (
                  <Link
                    key={label}
                    href={url || "#"}
                    className="w-11 h-11 bg-[#08243D] rounded-full flex items-center justify-center transition-colors hover:bg-[#FF710B] cursor-pointer"
                    aria-label={label}
                  >
                    <IconComponent className="w-4 h-4 text-white" />
                  </Link>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="flex justify-center items-center gap-6 mt-8">
        <button
          type="button"
          onClick={handlePrevious}
          aria-label="Previous testimonial"
          className="w-11 h-11 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:border-[#FF710B] hover:text-[#FF710B] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 text-[#08243D]" />
        </button>

        <div className="flex gap-2">
          {items.map((_, testimonialIndex) => (
            <button
              key={testimonialIndex}
              type="button"
              onClick={() => setCurrentIndex(testimonialIndex)}
              className={cn(
                "h-2.5 rounded-full transition-all cursor-pointer",
                testimonialIndex === currentIndex
                  ? "w-7 bg-[#FF710B]"
                  : "w-2.5 bg-[#FFD6B5] hover:bg-[#FF710B]/60"
              )}
              aria-label={`Go to testimonial ${testimonialIndex + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next testimonial"
          className="w-11 h-11 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:border-[#FF710B] hover:text-[#FF710B] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 text-[#08243D]" />
        </button>
      </div>
    </div>
  );
}
