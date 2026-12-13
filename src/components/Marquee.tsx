interface MarqueeProps {
  items?: string[];
  className?: string;
  variant?: "white" | "dark";
}

const DEFAULT_ITEMS: string[] = [
  "500+ MT Monthly Bulk Supply",
  "100% Lab Tested Batches",
  "Official COA & MSDS Included",
  "15+ Years Kolkata Market Trust",
  "Pan-India Safe Logistics Network",
  "Pure Chapter 28 (Inorganic) & Chapter 29 (Organic) Chemicals",
  "Ready Stock in Bagmari & Maniktala Warehouses",
  "Standardized 18% GST Invoicing",
  "Direct Factory Wholesale Supply",
];

export default function Marquee({
  items = DEFAULT_ITEMS,
  className = "",
  variant = "white",
}: MarqueeProps) {
  const isWhite = variant === "white";

  return (
    <div
      aria-label="Highlights and Key Capabilities"
      className={`relative w-full overflow-hidden select-none py-3 sm:py-3.5 ${
        isWhite
          ? "bg-white/95 backdrop-blur-xs border-t border-b border-slate-200/70 text-slate-800"
          : "bg-primary/90 backdrop-blur-xs border-t border-b border-tint text-white"
      } ${className}`}
    >
      {/* Left gradient fade mask */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 ${
          isWhite
            ? "bg-gradient-to-r from-white to-transparent"
            : "bg-gradient-to-r from-primary to-transparent"
        }`}
        aria-hidden="true"
      />

      {/* Right gradient fade mask */}
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 ${
          isWhite
            ? "bg-gradient-to-l from-white to-transparent"
            : "bg-gradient-to-l from-primary to-transparent"
        }`}
        aria-hidden="true"
      />

      {/* Marquee continuous track */}
      <div className="flex w-max animate-marquee">
        {/* Track 1 */}
        <div className="flex shrink-0 items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
          {items.map((item, idx) => (
            <div
              key={`item-1-${idx}`}
              className={`flex items-center gap-2.5 text-xs sm:text-sm md:text-base font-semibold tracking-wide whitespace-nowrap ${
                isWhite ? "text-slate-700" : "text-slate-200"
              }`}
            >
              <span
                className={`${isWhite ? "text-tint" : "text-white"} font-bold`}
                aria-hidden="true"
              >
                ✦
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Duplicate Track 2 for seamless infinite loop */}
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
        >
          {items.map((item, idx) => (
            <div
              key={`item-2-${idx}`}
              className={`flex items-center gap-2.5 text-xs sm:text-sm md:text-base font-semibold tracking-wide whitespace-nowrap ${
                isWhite ? "text-slate-700" : "text-slate-200"
              }`}
            >
              <span
                className={`${isWhite ? "text-tint" : "text-white"} font-bold`}
                aria-hidden="true"
              >
                ✦
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
