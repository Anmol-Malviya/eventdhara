"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const cities = ["Indore", "Bhopal", "Mumbai", "Delhi", "Pune", "Jaipur"];

const categoryNav = [
  {
    label: "Packages",
    href: "/packages",
    items: ["Wedding Packages", "Birthday Combos", "Corporate Bundles"],
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
        <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
        <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
      </svg>
    ),
  },
  {
    label: "Wedding",
    href: "/wedding",
    items: ["Decoration", "Photography", "Catering", "Mehendi & Sangeet"],
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="14" r="6" />
        <path d="M9.5 6.5 12 4l2.5 2.5" />
        <path d="M9 8h6" />
      </svg>
    ),
  },
  {
    label: "Birthday",
    href: "/birthday",
    items: ["Kids Theme", "Adult Party", "Balloon Decor", "Cakes"],
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
        <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
        <path d="M2 21h20" />
        <path d="M12 8v3" />
        <path d="M12 4h.01" />
      </svg>
    ),
  },
  {
    label: "Anniversary",
    href: "/anniversary",
    items: ["Candlelight Dinner", "Room Decor", "Surprise Setup"],
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 22h8" />
        <path d="M7 10h10" />
        <path d="M12 15v7" />
        <path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" />
      </svg>
    ),
  },
  {
    label: "Baby Shower",
    href: "/baby-shower",
    items: ["Floral Backdrop", "Welcome Decor", "Photography"],
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="19" r="2" />
        <circle cx="17" cy="19" r="2" />
        <path d="M5 7h2l2 8h8l2-5H8" />
      </svg>
    ),
  },
];

export default function Navbar() {
  const [city, setCity] = useState("Indore");
  const [cityOpen, setCityOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="w-full overflow-hidden rounded-b-2xl bg-white shadow-[0_8px_30px_rgba(10,37,64,0.08)]">
        {/* Top Bar (White) */}
        <div className="relative flex h-16 w-full items-center gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
          {/* Decorative top-right orange curve */}
          <svg
            className="pointer-events-none absolute right-0 top-0 h-14 w-24 text-accent"
            viewBox="0 0 100 60"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20 0 H100 V38 C72 18 46 6 20 0 Z" />
          </svg>
        {/* Brand Logo */}
        <Link
          href="/"
          className="relative -ml-4 flex h-full shrink-0 items-center self-stretch bg-[#0a2540] pl-5 pr-8 sm:-ml-6 sm:pl-6 sm:pr-10 lg:-ml-8 lg:pl-8"
          aria-label="EventDhara Home"
        >
          <Image
            src="/logo.png"
            alt="EventDhara"
            width={150}
            height={36}
            className="relative z-10 h-8 w-auto object-contain"
            priority
          />
          {/* Smooth concave curve on right edge into white top bar */}
          <svg
            className="pointer-events-none absolute -right-6 top-0 h-full w-6 text-[#0a2540]"
            viewBox="0 0 24 64"
            preserveAspectRatio="none"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0 0 C14 0 10 64 24 64 H0 Z" />
          </svg>
        </Link>

          {/* Location Selector */}
          <div className="relative ml-4 hidden sm:block">
            <button
              type="button"
              onClick={() => setCityOpen((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-900 shadow-[0_2px_8px_rgba(10,37,64,0.06)] transition-colors hover:border-accent"
              aria-expanded={cityOpen}
              aria-label="Select city"
            >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{city}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-foreground-secondary"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {cityOpen && (
            <div className="absolute left-0 z-50 mt-1.5 w-40 rounded-xl border border-border bg-white p-1 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
              {cities.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setCity(item);
                    setCityOpen(false);
                  }}
                  className={`flex w-full items-center rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                    city === item
                      ? "bg-accent-soft font-medium text-accent"
                      : "text-foreground-secondary hover:bg-surface-muted hover:text-foreground"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Bar */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="hidden flex-1 items-center rounded-full border border-slate-200 bg-white pl-4 pr-1 shadow-[0_2px_10px_rgba(10,37,64,0.06)] transition-colors focus-within:border-accent md:flex"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0 text-foreground-secondary"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for 'Wedding', 'Birthday', 'Anniversary'..."
            className="w-full bg-transparent px-2.5 py-2 text-sm text-foreground placeholder:text-foreground-muted focus:outline-none"
          />
          <button
            type="button"
            aria-label="Voice search"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-foreground-secondary transition-colors hover:bg-surface-muted hover:text-foreground"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" x2="12" y1="19" y2="22" />
            </svg>
          </button>
          <button
            type="submit"
            aria-label="Search"
            className="ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-accent-hover"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>
        </form>

        {/* Right Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-2.5">
          <Link
            href="/become-a-vendor"
            className="hidden items-center gap-1.5 rounded-full border border-accent bg-white px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent-soft lg:inline-flex"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent"
              aria-hidden="true"
            >
              <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
              <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
              <path d="M2 7h20" />
            </svg>
            <span>Become a Vendor</span>
          </Link>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-surface-muted hover:text-accent"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </Link>

          <Link
            href="/cart"
            aria-label="Cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-surface-muted hover:text-accent"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold leading-none text-white">
              0
            </span>
          </Link>

          <div className="hidden h-6 w-px bg-border sm:block" aria-hidden="true" />

          <Link
            href="/login"
            className="relative z-10 hidden items-center gap-1.5 rounded-full bg-[#0a2540] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0d3155] sm:inline-flex"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Login / Signup</span>
          </Link>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-surface-muted md:hidden"
          >
            {mobileOpen ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Category Bar (Dark Blue) */}
      <nav
        aria-label="Categories"
        className="relative hidden border-t border-white/10 bg-[#0a2540] text-white md:block"
      >
        {/* Decorative bottom-right orange curve */}
        <svg
          className="pointer-events-none absolute bottom-0 right-0 h-12 w-24 text-accent"
          viewBox="0 0 100 50"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 50 H100 V8 C70 28 42 44 12 50 Z" />
        </svg>

        <div className="relative z-10 flex h-12 items-center px-4 sm:px-6">
          <Link
            href="/services"
            className="mr-4 inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="7" height="7" x="3" y="3" rx="1" />
              <rect width="7" height="7" x="14" y="3" rx="1" />
              <rect width="7" height="7" x="14" y="14" rx="1" />
              <rect width="7" height="7" x="3" y="14" rx="1" />
            </svg>
            <span>All Services</span>
          </Link>

          <div className="flex items-center">
            {categoryNav.map((cat) => (
              <div
                key={cat.label}
                className="relative flex items-center"
                onMouseEnter={() => setOpenCategory(cat.label)}
                onMouseLeave={() => setOpenCategory(null)}
              >
                <span className="h-5 w-px bg-white/20" aria-hidden="true" />
                <Link
                  href={cat.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white transition-colors hover:text-orange-400"
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-white/70"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>

                {openCategory === cat.label && (
                  <div className="absolute left-3 top-full z-40 w-48 rounded-xl border border-border bg-white p-1.5 text-foreground shadow-[0_8px_30px_rgba(0,0,0,0.1)]">
                    {cat.items.map((item) => (
                      <Link
                        key={item}
                        href={`${cat.href}/${item.toLowerCase().replaceAll(" ", "-")}`}
                        className="block rounded-lg px-3 py-1.5 text-sm text-foreground-secondary transition-colors hover:bg-accent-soft hover:text-accent"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border bg-white px-4 py-3 md:hidden">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mb-3 flex items-center rounded-lg border border-border bg-surface pl-3 pr-1"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for 'Wedding', 'Birthday'..."
              className="w-full bg-transparent py-2 text-sm text-foreground placeholder:text-foreground-muted focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-white"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
          </form>

          <div className="flex flex-col gap-1">
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white"
            >
              All Services
            </Link>
            {categoryNav.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-foreground-secondary hover:bg-surface-muted hover:text-accent"
              >
                {cat.icon}
                <span>{cat.label}</span>
              </Link>
            ))}
            <Link
              href="/become-a-vendor"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground-secondary hover:bg-surface-muted hover:text-foreground"
            >
              Become a Vendor
            </Link>
          </div>

          <div className="mt-3 border-t border-border-subtle pt-3">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-[#0a2540] px-4 py-2 text-sm font-medium text-white hover:bg-[#0d3155]"
            >
              Login / Signup
            </Link>
          </div>
        </div>
      )}
      </div>
    </header>
  );
}
