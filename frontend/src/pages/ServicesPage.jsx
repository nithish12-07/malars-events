import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Loader2, Search, Sparkles } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { fetchServiceCategories, fetchServices } from "../services/api";

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useDocumentTitle(
    "Our Services | S Malar's Events Supporters — Wedding & Event Support in Tamil Nadu",
    "Browse all event support services in Trichy & Tamil Nadu: welcome girls, event hostesses, mehndhi, bridal & ceremony works, aarthi plates, poo kolam, game stalls, snack stalls, MC, DJ & manpower."
  );

  useEffect(() => {
    const paramCat = searchParams.get("category") || "all";
    setSelectedCategory(paramCat);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      fetchServiceCategories().catch(() => []),
      fetchServices().catch(() => []),
    ])
      .then(([cats, svcs]) => {
        if (!active) return;
        setCategories(Array.isArray(cats) ? cats : []);
        setServices(Array.isArray(svcs) ? svcs : []);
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
    if (slug === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: slug }, { replace: true });
    }
  };

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((svc) => {
      const matchesCat =
        selectedCategory === "all" || svc.category_slug === selectedCategory;
      const matchesQuery =
        !q ||
        svc.name.toLowerCase().includes(q) ||
        svc.short_description.toLowerCase().includes(q) ||
        svc.category_name.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [services, selectedCategory, searchQuery]);

  return (
    <div>
      {/* Header Banner */}
      <section className="gradient-celebration py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Complete Event Support Offerings
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0C4A6E]">
            Our Services
          </h1>
          <p className="mx-auto mt-3 max-w-3xl text-sm sm:text-base text-[#0C4A6E]/80">
            Explore our wedding hospitality, traditional rituals, art &amp; beauty stalls,
            decoration support, entertainment, venue support crew, game stalls, and snack stalls
            available across Trichy and all over Tamil Nadu.
          </p>

          {/* Search Input */}
          <div className="mx-auto mt-7 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#0284C7]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services (e.g. Welcome Girls, Aarthi, Mehandhi, Popcorn, DJ)..."
                className="w-full min-h-[48px] rounded-full border border-[#BAE6FD] bg-white pl-12 pr-5 text-sm text-[#0C4A6E] shadow-md outline-none focus:border-[#38BDF8]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs + Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills */}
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
              All Services ({services.length})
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
                {cat.name} ({cat.service_count})
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-[#0C4A6E]/70">
              <Loader2 className="h-8 w-8 animate-spin text-[#0284C7] mb-3" />
              <p className="text-sm font-medium">Loading event services...</p>
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="rounded-3xl border border-[#E0F2FE] bg-[#F8FAFC] p-10 text-center mt-8">
              <p className="font-display text-xl font-bold text-[#0C4A6E]">
                No matching services found
              </p>
              <p className="mt-2 text-sm text-[#0C4A6E]/75">
                Looking for a custom event support service or stall? You can still submit a
                custom request directly.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    handleCategoryChange("all");
                  }}
                  className="rounded-full border border-[#BAE6FD] bg-white px-5 py-2 text-sm font-semibold text-[#0C4A6E]"
                >
                  Reset Filters
                </button>
                <Link
                  to="/enquiry"
                  className="rounded-full bg-[#0284C7] px-5 py-2 text-sm font-semibold text-white"
                >
                  Custom Enquiry
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service, index) => (
                <ServiceCard key={service.id} service={service} index={index} />
              ))}
            </div>
          )}

          {/* Custom Multi-Service Banner */}
          <div className="mt-14 rounded-3xl gradient-celebration border border-[#BAE6FD] p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0C4A6E]">
                Need Multiple Services or a Custom Stall?
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#0C4A6E]/80">
                Combine welcome teams, traditional ceremony support, game stalls, snack stalls,
                and entertainment in a single enquiry tailored to your schedule and guest count.
              </p>
            </div>
            <Link
              to="/enquiry"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#0284C7] px-7 py-3 text-sm font-bold text-white shadow-lg hover:bg-[#0369A1] transition-colors"
            >
              <Sparkles className="h-4 w-4 text-[#BAE6FD]" />
              Request Custom Package
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
