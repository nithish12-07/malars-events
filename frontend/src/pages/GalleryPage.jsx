import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MapPin,
  Maximize2,
  X,
} from "lucide-react";
import ImageWithFallback from "../components/ImageWithFallback";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { fetchGalleryCategories, fetchGalleryImages } from "../services/api";

export default function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useDocumentTitle(
    "Event Photo Gallery | S Malar's Events Supporters — Tamil Nadu Celebrations",
    "Browse Tamil wedding welcome services, mehndhi art, bridal works, traditional aarthi ceremonies, Poo Kolam, rangoli, game stalls, snack stalls, and entertainment photos."
  );

  useEffect(() => {
    const paramCat = searchParams.get("category") || "all";
    setSelectedCategory(paramCat);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      fetchGalleryCategories().catch(() => []),
      fetchGalleryImages().catch(() => []),
    ])
      .then(([cats, imgs]) => {
        if (!active) return;
        setCategories(Array.isArray(cats) ? cats : []);
        setImages(Array.isArray(imgs) ? imgs : []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    setLightboxIndex(null);
    if (slug === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: slug }, { replace: true });
    }
  };

  const filteredImages = useMemo(() => {
    if (selectedCategory === "all") return images;
    return images.filter((img) => img.category_slug === selectedCategory);
  }, [images, selectedCategory]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredImages[lightboxIndex]
      ? filteredImages[lightboxIndex]
      : null;

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredImages.length
    );
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, showPrev, showNext]);

  return (
    <div>
      {/* Header Banner */}
      <section className="gradient-celebration py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7] shadow-sm">
            <Camera className="h-3.5 w-3.5" />
            Tamil Nadu Celebrations Showcase
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0C4A6E]">
            Event Photo Gallery
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[#0C4A6E]/80">
            Explore vibrant moments from Tamil weddings, receptions, birthday parties,
            traditional ceremonies, Poo Kolam, game stalls, and snack stalls.
          </p>
        </div>
      </section>

      {/* Filters & Photo Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2.5 pb-8 border-b border-[#E0F2FE]">
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              className={`min-h-[40px] rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === "all"
                  ? "bg-[#0284C7] text-white shadow-sm"
                  : "border border-[#BAE6FD] bg-[#F0F9FF] text-[#0C4A6E] hover:bg-[#E0F2FE]"
              }`}
            >
              All Photos ({images.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.slug)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat.slug
                    ? "bg-[#0284C7] text-white shadow-sm"
                    : "border border-[#BAE6FD] bg-[#F0F9FF] text-[#0C4A6E] hover:bg-[#E0F2FE]"
                }`}
              >
                {cat.name} ({cat.image_count})
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-[#0C4A6E]/70">
              <Loader2 className="h-8 w-8 animate-spin text-[#0284C7] mb-3" />
              <p className="text-sm font-medium">Loading gallery photographs...</p>
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-[#E0F2FE] bg-[#F8FAFC] p-12 text-center">
              <p className="font-display text-xl font-bold text-[#0C4A6E]">
                No photographs in this category yet
              </p>
              <p className="mt-2 text-sm text-[#0C4A6E]/70">
                Please choose another category or view all celebration photographs.
              </p>
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className="mt-5 rounded-full bg-[#0284C7] px-6 py-2.5 text-sm font-bold text-white"
              >
                View All Photographs
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredImages.map((img, idx) => (
                <motion.figure
                  key={img.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.2) }}
                  className="group relative overflow-hidden rounded-3xl border border-[#E0F2FE] bg-white card-elevated"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative block w-full text-left focus:outline-none"
                    aria-label={`Open ${img.title} in lightbox`}
                  >
                    <ImageWithFallback
                      src={img.image_url}
                      alt={img.alt_text || img.title}
                      fallbackLabel={img.title}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      wrapperClassName="aspect-[4/3] w-full"
                    />
                    <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0C4A6E] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </button>

                  <figcaption className="p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="inline-block rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[11px] font-bold text-[#0284C7]">
                        {img.category_name}
                      </span>
                      {img.location_tag && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0C4A6E]/65">
                          <MapPin className="h-3 w-3 text-[#0284C7]" />
                          {img.location_tag}
                        </span>
                      )}
                    </div>
                    <h2 className="font-display text-base sm:text-lg font-bold text-[#0C4A6E]">
                      {img.title}
                    </h2>
                    {img.description && (
                      <p className="mt-1 text-xs sm:text-sm text-[#0C4A6E]/75 line-clamp-2">
                        {img.description}
                      </p>
                    )}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C4A6E]/90 p-4 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
          >
            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0C4A6E]/80 text-white hover:bg-[#0284C7] transition-colors"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative bg-[#0C4A6E]">
                <img
                  src={activeLightboxItem.image_url}
                  alt={activeLightboxItem.alt_text || activeLightboxItem.title}
                  className="mx-auto max-h-[70vh] w-full object-contain"
                />

                {filteredImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#0C4A6E] shadow-lg hover:bg-white transition-colors"
                      aria-label="Previous photograph"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#0C4A6E] shadow-lg hover:bg-white transition-colors"
                      aria-label="Next photograph"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-bold text-[#0284C7]">
                    {activeLightboxItem.category_name}
                  </span>
                  <span className="text-xs font-medium text-[#0C4A6E]/65">
                    {lightboxIndex + 1} / {filteredImages.length}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0C4A6E]">
                  {activeLightboxItem.title}
                </h3>
                {activeLightboxItem.description && (
                  <p className="mt-1.5 text-sm text-[#0C4A6E]/80">
                    {activeLightboxItem.description}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
