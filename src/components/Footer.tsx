"use client";

import Image from "next/image";
import Link from "next/link";

const COLUMNS = [
  {
    title: "SERVICES",
    links: [
      { label: "Wedding Decoration", href: "/wedding" },
      { label: "Birthday Decoration", href: "/birthday" },
      { label: "Anniversary Decoration", href: "/anniversary" },
      { label: "Baby Shower", href: "/baby-shower" },
    ],
  },
  {
    title: "CATEGORIES",
    links: [
      { label: "Wedding Packages", href: "/packages" },
      { label: "Makeup & Styling", href: "/makeup" },
      { label: "Tattoo Artist", href: "/tattoo" },
      { label: "Photographer", href: "/photographer" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Become a Vendor", href: "/vendor" },
    ],
  },
  {
    title: "SUPPORT",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "FAQs", href: "/faqs" },
      { label: "How to Book", href: "/how-to-book" },
      { label: "My Orders", href: "/orders" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Terms of Use", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Cancellation & Refund", href: "/refund" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#08243D] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-block" aria-label="EventDhara Home">
              <Image
                src="/logo.png"
                alt="EventDhara"
                width={120}
                height={42}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 text-[13px] font-semibold text-[#FF710B]">
              Plan Better . Celebrate More
            </p>
            <p className="mt-2.5 max-w-[260px] text-[13px] leading-relaxed text-white/65">
              Discover, compare and book trusted event services for weddings, birthdays, and celebrations across your city.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              {["Instagram", "Facebook", "YouTube", "LinkedIn", "WhatsApp"].map((name) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-[#FF710B] hover:text-white"
                >
                  <span className="text-[11px] font-bold">{name.slice(0, 2).toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-white/65 transition-colors hover:text-[#FF710B]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-[12px] text-white/50">
          © 2026 EventDhara. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
