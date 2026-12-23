import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import ImageWithFallback from "../components/ImageWithFallback";
import ServiceCard from "../components/ServiceCard";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSiteInfo } from "../hooks/useSiteInfo";
import {
  fetchServiceBySlug,
  fetchServices,
  getTelUrl,
  getWhatsAppUrl,
} from "../services/api";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { siteInfo } = useSiteInfo();
  const [service, setService] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useDocumentTitle(
    service
      ? `${service.name} | S Malar's Events Supporters — Trichy & Tamil Nadu`
      : "Service Details | S Malar's Events Supporters",
    service?.short_description
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);

    fetchServiceBySlug(slug)
      .then((data) => {
        if (!active) return;
        setService(data);
        return fetchServices({ category: data.category_slug }).then((list) => {
          if (!active) return;
          const others = (list || [])
            .filter((item) => item.slug !== data.slug)
            .slice(0, 3);
          setRelated(others);
        });
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#0284C7] mb-3" />
        <p className="text-sm font-medium text-[#0C4A6E]/70">Loading service details...</p>
      </div>
    );
  }

  if (notFound || !service) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-[#0C4A6E]">
          Service Not Found
        </h1>
        <p className="mt-3 text-sm text-[#0C4A6E]/75">
          The requested service may have been updated or moved. Browse all our active services below.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-6 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Services
        </Link>
      </div>
    );
  }

  const highlights = Array.isArray(service.highlights) ? service.highlights : [];

  return (
    <div className="bg-white">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E0F2FE] bg-[#F8FAFC]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 text-xs sm:text-sm sm:px-6 lg:px-8">
          <Link to="/" className="text-[#0284C7] hover:underline font-medium">
            Home
          </Link>
          <span className="text-[#0C4A6E]/40">/</span>
          <Link to="/services" className="text-[#0284C7] hover:underline font-medium">
            Our Services
          </Link>
          <span className="text-[#0C4A6E]/40">/</span>
          <span className="font-semibold text-[#0C4A6E]">{service.name}</span>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Image Column */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E0F2FE] bg-white card-elevated">
                <ImageWithFallback
                  src={service.image_url}
                  alt={service.image_alt || service.name}
                  fallbackLabel={service.name}
                  eager
                  className="aspect-[4/3] w-full object-cover"
                  wrapperClassName="aspect-[4/3] w-full"
                />
              </div>
            </div>

            {/* Info Column */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <Link
                  to={`/services?category=${service.category_slug}`}
                  className="inline-flex items-center rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7] hover:bg-[#BAE6FD] transition-colors"
                >
                  {service.category_name}
                </Link>
                <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#0C4A6E]">
                  {service.name}
                </h1>
                <p className="mt-3 text-base sm:text-lg font-medium text-[#0284C7]">
                  {service.short_description}
                </p>
              </div>

              <div className="prose prose-sm sm:prose-base text-[#0C4A6E]/85 leading-relaxed whitespace-pre-line">
                {service.full_description}
              </div>

              {highlights.length > 0 && (
                <div className="rounded-2xl border border-[#E0F2FE] bg-[#F0F9FF]/70 p-5">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-[#0C4A6E] mb-3">
                    Service Highlights
                  </h2>
                  <ul className="space-y-2.5">
                    {highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#0C4A6E]/85">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0284C7] mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.ideal_for && (
                <div className="rounded-2xl border border-[#BAE6FD] bg-[#E0F2FE]/55 px-5 py-3.5 text-sm">
                  <span className="font-bold text-[#0C4A6E]">Ideal For: </span>
                  <span className="text-[#0C4A6E]/85">{service.ideal_for}</span>
                </div>
              )}

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to={`/enquiry?service=${service.id}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] px-7 py-3 text-sm sm:text-base font-bold text-white shadow-lg hover:brightness-105 transition-all"
                >
                  <Sparkles className="h-4 w-4" />
                  Enquire About {service.name}
                </Link>
                <a
                  href={getTelUrl(siteInfo.phone)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-5 py-3 text-sm font-bold text-[#0C4A6E] hover:bg-[#E0F2FE] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#0284C7]" />
                  Call Now
                </a>
                <a
                  href={getWhatsAppUrl(
                    siteInfo.whatsapp_number,
                    `Hello S Malar's Events Supporters, I would like to enquire about ${service.name} for my upcoming event.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-600 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Related Services */}
          {related.length > 0 && (
            <div className="mt-16 pt-12 border-t border-[#E0F2FE]">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0C4A6E] mb-6">
                More in {service.category_name}
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item, idx) => (
                  <ServiceCard key={item.id} service={item} index={idx} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
