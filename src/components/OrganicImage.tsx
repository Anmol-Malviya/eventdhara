"use client";

import Image from "next/image";

interface OrganicImageProps {
  src: string;
  alt: string;
  clipId: string;
  clipPathD: string;
  accentPathD?: string;
  accentStrokeWidth?: number;
  accentOpacity?: number;
  secondaryAccentPathD?: string;
  viewBoxWidth: number;
  viewBoxHeight: number;
  objectPosition?: string;
  objectFit?: "cover" | "contain";
  priority?: boolean;
  className?: string;
}

export default function OrganicImage({
  src,
  alt,
  clipId,
  clipPathD,
  accentPathD,
  accentStrokeWidth = 6,
  accentOpacity = 1,
  secondaryAccentPathD,
  viewBoxWidth,
  viewBoxHeight,
  objectPosition = "center center",
  objectFit = "cover",
  priority = false,
  className = "",
}: OrganicImageProps) {
  return (
    <div
      className={`group relative w-full overflow-visible ${className}`}
      style={{
        aspectRatio: `${viewBoxWidth} / ${viewBoxHeight}`,
      }}
    >
      <svg
        className="h-full w-full overflow-visible drop-shadow-[0_10px_28px_rgba(8,36,61,0.06)]"
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={alt}
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path d={clipPathD} />
          </clipPath>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          <foreignObject x="0" y="0" width={viewBoxWidth} height={viewBoxHeight}>
            <div className="relative h-full w-full overflow-hidden bg-[#FFF8F2]">
              <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 70vw, 1160px"
                className={`${objectFit === "contain" ? "object-contain" : "object-cover"} brightness-[1.06] contrast-[1.03] saturate-[1.12] transition-transform duration-700 ease-out group-hover:scale-[1.025]`}
                style={{ objectPosition }}
              />
            </div>
          </foreignObject>
        </g>

        {secondaryAccentPathD && (
          <path
            d={secondaryAccentPathD}
            fill="none"
            stroke="#FFD6B5"
            strokeWidth={accentStrokeWidth + 4}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.7}
          />
        )}

        {accentPathD && (
          <path
            d={accentPathD}
            fill="none"
            stroke="#FF710B"
            strokeWidth={accentStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={accentOpacity}
          />
        )}
      </svg>
    </div>
  );
}
