import { useState } from "react";
import { Sparkles } from "lucide-react";

/**
 * Lazy-loaded responsive image with graceful Tamil celebration fallback
 * so broken image icons are never displayed.
 */
export default function ImageWithFallback({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  fallbackLabel = "S Malar's Events Supporters",
  eager = false,
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE] to-[#BAE6FD] text-[#0C4A6E] p-4 text-center ${wrapperClassName} ${className}`}
        role="img"
        aria-label={alt || fallbackLabel}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#0284C7] shadow-sm mb-2">
          <Sparkles className="h-6 w-6" />
        </div>
        <span className="text-xs font-semibold tracking-wide text-[#0C4A6E]/80 line-clamp-2">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E0F2FE]/50 ${wrapperClassName}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#F0F9FF] via-[#E0F2FE] to-[#BAE6FD]" />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
      />
    </div>
  );
}
