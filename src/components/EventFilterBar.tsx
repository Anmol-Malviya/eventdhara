"use client";

import { useState, useRef, useEffect } from "react";

const EVENT_TYPES = [
  "Wedding",
  "Birthday",
  "Anniversary",
  "Baby Shower",
  "Engagement",
  "Corporate Event",
];

const CITIES = ["Indore", "Bhopal", "Mumbai", "Delhi", "Pune", "Jaipur"];

export default function EventFilterBar() {
  const [eventType, setEventType] = useState("");
  const [eventOpen, setEventOpen] = useState(false);

  const [city, setCity] = useState("Indore");
  const [cityOpen, setCityOpen] = useState(false);

  const [date, setDate] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setEventOpen(false);
        setCityOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formattedDate = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Date";

  function handleExplore() {
    setEventOpen(false);
    setCityOpen(false);
  }

  return (
    <div
      ref={containerRef}
      className="mx-auto flex w-full max-w-[1060px] flex-col items-stretch gap-3 rounded-[24px] border border-[#FF710B]/70 bg-white px-4 py-3 shadow-[0_8px_28px_rgba(8,36,61,0.07)] sm:px-5 md:min-h-[84px] md:flex-row md:items-center md:justify-between md:gap-4 md:rounded-full md:px-6 md:py-2"
    >
      {/* Control 1: Event Type */}
      <div className="relative flex-1 md:max-w-[260px]">
        <button
          type="button"
          onClick={() => {
            setEventOpen((prev) => !prev);
            setCityOpen(false);
          }}
          className="flex h-[54px] w-full items-center justify-between gap-2.5 rounded-2xl border border-[#E5E7EB] bg-white px-4 text-left transition-colors hover:border-[#FF710B]/60 focus:border-[#FF710B] focus:outline-none"
          aria-expanded={eventOpen}
          aria-haspopup="listbox"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FF710B"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
            <span className="truncate text-[14px] font-semibold text-[#142235]">
              {eventType || "Event Type"}
            </span>
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#142235"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`shrink-0 transition-transform duration-200 ${eventOpen ? "rotate-180" : ""}`}
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        {eventOpen && (
          <ul
            role="listbox"
            className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 rounded-2xl border border-[#E5E7EB] bg-white p-1.5 shadow-[0_14px_32px_rgba(8,36,61,0.12)]"
          >
            {EVENT_TYPES.map((type) => (
              <li key={type}>
                <button
                  type="button"
                  role="option"
                  aria-selected={eventType === type}
                  onClick={() => {
                    setEventType(type);
                    setEventOpen(false);
                  }}
                  className={`flex w-full items-center rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-colors ${
                    eventType === type
                      ? "bg-[#FFF8F2] text-[#FF710B]"
                      : "text-[#142235] hover:bg-slate-50"
                  }`}
                >
                  {type}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="hidden h-9 w-px shrink-0 bg-[#E5E7EB] md:block" aria-hidden="true" />

      {/* Control 2: Location */}
      <div className="relative flex-1 md:max-w-[260px]">
        <div className="flex h-[54px] w-full items-center justify-between gap-2 rounded-2xl border border-[#E5E7EB] bg-white px-4 transition-colors hover:border-[#FF710B]/60">
          <span className="flex min-w-0 items-center gap-2.5">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FF710B"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="truncate text-[14px] font-semibold text-[#142235]">
              {city}
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              setCityOpen((prev) => !prev);
              setEventOpen(false);
            }}
            className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-[12px] font-semibold text-[#142235] transition-colors hover:bg-[#FFF8F2] hover:text-[#FF710B]"
            aria-expanded={cityOpen}
          >
            Change
          </button>
        </div>

        {cityOpen && (
          <ul
            role="listbox"
            className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 rounded-2xl border border-[#E5E7EB] bg-white p-1.5 shadow-[0_14px_32px_rgba(8,36,61,0.12)]"
          >
            {CITIES.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  role="option"
                  aria-selected={city === item}
                  onClick={() => {
                    setCity(item);
                    setCityOpen(false);
                  }}
                  className={`flex w-full items-center rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-colors ${
                    city === item
                      ? "bg-[#FFF8F2] text-[#FF710B]"
                      : "text-[#142235] hover:bg-slate-50"
                  }`}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="hidden h-9 w-px shrink-0 bg-[#E5E7EB] md:block" aria-hidden="true" />

      {/* Control 3: Event Date */}
      <div className="relative flex-1 md:max-w-[220px]">
        <button
          type="button"
          onClick={() => {
            setEventOpen(false);
            setCityOpen(false);
            dateInputRef.current?.showPicker?.();
            dateInputRef.current?.focus();
          }}
          className="flex h-[54px] w-full items-center justify-between gap-2.5 rounded-2xl border border-[#E5E7EB] bg-white px-4 text-left transition-colors hover:border-[#FF710B]/60 focus:border-[#FF710B] focus:outline-none"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FF710B"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span
              className={`truncate text-[14px] font-semibold ${
                date ? "text-[#142235]" : "text-[#142235]"
              }`}
            >
              {formattedDate}
            </span>
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#142235"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <input
          ref={dateInputRef}
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
          tabIndex={-1}
          aria-label="Select event date"
        />
      </div>

      {/* Control 4: Explore Button */}
      <button
        type="button"
        onClick={handleExplore}
        className="flex h-[54px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF710B] px-7 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(255,113,11,0.28)] transition-all duration-200 hover:bg-[#e86200] hover:shadow-[0_10px_24px_rgba(255,113,11,0.36)] active:scale-[0.98] md:w-[168px]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span>Explore</span>
      </button>
    </div>
  );
}
