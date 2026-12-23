import { Link } from "react-router-dom";

/**
 * Prominent text-based brand logo for S Malar's Events Supporters.
 * Designed as the visual highlight of the site while remaining easy to swap with an image mark later.
 */
export default function BrandLogo({ dark = false, compact = false }) {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-3.5 group focus:outline-none shrink-0"
      aria-label="S Malar's Events Supporters Home"
    >
      {/* Replaceable Sky-Blue Monogram Emblem */}
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7DD3FC] via-[#38BDF8] to-[#0284C7] p-[2.5px] shadow-md ring-2 ring-[#BAE6FD]/50 transition-transform duration-300 group-hover:scale-105">
        <div
          className={`flex h-full w-full items-center justify-center rounded-[13px] ${
            dark ? "bg-[#075985]" : "bg-white"
          }`}
        >
          <span
            className={`font-display text-xl font-extrabold tracking-tight ${
              dark
                ? "text-[#BAE6FD]"
                : "bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] bg-clip-text text-transparent"
            }`}
          >
            SM
          </span>
        </div>
      </div>

      {/* Highlighted Brand Wordmark */}
      <div className="flex flex-col leading-tight">
        <span className="font-display text-lg sm:text-xl xl:text-[22px] font-extrabold tracking-tight">
          <span
            className={
              dark
                ? "text-[#7DD3FC]"
                : "bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] bg-clip-text text-transparent"
            }
          >
            S Malar&apos;s
          </span>{" "}
          <span className={dark ? "text-white" : "text-[#0C4A6E]"}>
            Events Supporters
          </span>
        </span>
        {!compact && (
          <span
            className={`mt-0.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] ${
              dark ? "text-[#BAE6FD]" : "text-[#0284C7]"
            }`}
          >
            We make your events delightful!
          </span>
        )}
      </div>
    </Link>
  );
}
