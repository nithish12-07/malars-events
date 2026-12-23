import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import EnquiryForm from "../components/EnquiryForm";
import ImageWithFallback from "../components/ImageWithFallback";
import ServiceCard from "../components/ServiceCard";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSiteInfo } from "../hooks/useSiteInfo";
import {
  fetchGalleryImages,
  fetchServiceCategories,
  fetchServices,
  getTelUrl,
  getWhatsAppUrl,
} from "../services/api";

const TAMIL_NADU_CITIES = [
  "Trichy (HQ)",
  "Thanjavur",
  "Kumbakonam",
  "Madurai",
  "Chennai",
  "Coimbatore",
  "Salem",
  "Erode",
  "Karur",
  "Pudukkottai",
  "Dindigul",
  "Tirunelveli",
  "Vellore",
  "Perambalur",
  "Ariyalur",
];

const WHY_CHOOSE_POINTS = [
  {
    icon: HeartHandshake,
    title: "Warm Tamil Hospitality",
    desc: "Courteous welcome girls, hostesses, and supporting staff dressed in traditional silk sarees or neat event uniforms.",
  },
  {
    icon: Sparkles,
    title: "Authentic Cultural Touch",
    desc: "From Poo Kolam and traditional aarthi plates to seer varisai plate packing and ceremony coordination.",
  },
  {
    icon: Users,
    title: "Complete Event Support",
    desc: "Artistic stalls, MC & DJ entertainment, game & snack stalls, bouncers, and parking coordination under one roof.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & Well-Coordinated",
    desc: "Punctual teams that work seamlessly alongside your venue, catering, and stage decoration vendors without conflict.",
  },
];

export default function HomePage() {
  const { siteInfo } = useSiteInfo();
  useDocumentTitle(
    "S Malar's Events Supporters | Event Supporters in Trichy & Tamil Nadu",
    "Wedding hospitality, welcome girls, traditional ceremony support, mehndhi, kolam, game stalls, snack stalls, MC, DJ & event manpower in Trichy and across Tamil Nadu."
  );

  const [categories, setCategories] = useState([]);
  const [featuredServices, setFeaturedServices] = useState([]);
  const [galleryPreview, setGalleryPreview] = useState([]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchServiceCategories().catch(() => []),
      fetchServices({ featured: "true" }).catch(() => []),
      fetchGalleryImages({ featured: "true" }).catch(() => []),
    ]).then(([cats, svcs, imgs]) => {
      if (!active) return;
      setCategories(Array.isArray(cats) ? cats : []);
      setFeaturedServices(Array.isArray(svcs) ? svcs.slice(0, 6) : []);
      setGalleryPreview(Array.isArray(imgs) ? imgs.slice(0, 6) : []);
    });
    return () => {
      active = false;
    };
  }, []);

  const heroImg =
    siteInfo.hero_image_url ||
    galleryPreview[0]?.image_url ||
    featuredServices[0]?.image_url ||
    null;

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden gradient-celebration py-12 sm:py-16 lg:py-20">
        {/* Decorative ambient glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#38BDF8]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#7DD3FC]/35 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/95 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#0C4A6E] shadow-sm">
                <MapPin className="h-4 w-4 text-[#0284C7]" />
                <span>{siteInfo.hero_badge || "Based in Trichy | Serving Across Tamil Nadu."}</span>
              </div>

              {/* Brand Name Hero Highlight */}
              <div className="space-y-3">
                <div className="inline-block rounded-2xl border border-[#BAE6FD] bg-white/90 px-5 py-3 shadow-md backdrop-blur-sm">
                  <h1 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight">
                    <span className="bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] bg-clip-text text-transparent">
                      {siteInfo.company_name}
                    </span>
                  </h1>
                  <div className="mt-2 flex items-center gap-2.5">
                    <span className="h-1 w-10 rounded-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8]" />
                    <p className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-[#0284C7]">
                      {siteInfo.tagline}
                    </p>
                  </div>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug text-[#0C4A6E]">
                  {siteInfo.hero_heading}
                </h2>
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-[#0C4A6E]/80">
                {siteInfo.hero_description}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/services"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] px-6 py-3 text-sm sm:text-base font-bold text-white shadow-lg hover:brightness-105 transition-all"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={getTelUrl(siteInfo.phone)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-5 py-3 text-sm sm:text-base font-bold text-[#0C4A6E] shadow-sm hover:bg-[#E0F2FE] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#0284C7]" />
                  <span>Call Now</span>
                </a>

                <a
                  href={getWhatsAppUrl(siteInfo.whatsapp_number)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm sm:text-base font-bold text-white shadow-md hover:bg-emerald-600 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm font-semibold text-[#0C4A6E]/75">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7]" />
                  Traditional Tamil Wedding Support
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7]" />
                  Stalls, Art & Entertainment
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0284C7]" />
                  Direct Enquiry — No Login Needed
                </span>
              </div>
            </motion.div>

            {/* Right Hero Photograph */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl">
                  <ImageWithFallback
                    src={heroImg}
                    alt="Traditional Tamil wedding hospitality and celebration support by S Malar's Events Supporters"
                    fallbackLabel="S Malar's Events Supporters — Tamil Nadu Celebrations"
                    eager
                    className="aspect-[4/3] w-full object-cover"
                    wrapperClassName="aspect-[4/3] w-full"
                  />
                </div>

                {/* Floating Accent Pill */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 rounded-2xl border border-[#E0F2FE] bg-white/95 px-5 py-3 shadow-xl backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] text-white">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                        Tamil Nadu Event Support
                      </p>
                      <p className="text-sm font-bold text-[#0C4A6E]">
                        Weddings • Birthdays • Receptions • Cultural Events
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICE CATEGORIES STRIP */}
      {categories.length > 0 && (
        <section className="border-b border-[#E0F2FE] bg-white py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/services?category=${cat.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0C4A6E] hover:border-[#38BDF8] hover:bg-[#E0F2FE] transition-colors"
                >
                  <span>{cat.name}</span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#0284C7]">
                    {cat.service_count}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FEATURED SERVICES SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <span className="inline-block rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                Our Signature Offerings
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C4A6E]">
                Featured Event Support Services
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#0C4A6E]/75">
                Choose individual services or combine multiple teams—welcome girls, ceremony
                support, stalls, entertainment, and venue manpower—customized for your event.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-5 py-2.5 text-sm font-bold text-[#0C4A6E] hover:bg-[#E0F2FE] transition-colors"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4 text-[#0284C7]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE]/70 to-[#BAE6FD]/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7] shadow-sm">
              Why Families & Organizers Trust Us
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C4A6E]">
              Why Choose S Malar&apos;s Events Supporters
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#0C4A6E]/75">
              We focus purely on hospitality, ceremonial grace, engaging stalls, entertainment,
              and on-ground event support so every moment flows effortlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_POINTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="rounded-3xl border border-white bg-white/90 p-6 card-elevated backdrop-blur-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] text-white shadow-md mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0C4A6E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0C4A6E]/75">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <span className="inline-block rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                Celebration Moments
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C4A6E]">
                Event Gallery Preview
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#0C4A6E]/75">
                Explore highlights from Tamil weddings, receptions, mehndhi functions, Poo Kolam
                displays, carnival game stalls, and snack stalls.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#0284C7] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0369A1] transition-colors"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4 text-[#BAE6FD]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPreview.map((item) => (
              <Link
                key={item.id}
                to={`/gallery?category=${item.category_slug}`}
                className="group relative overflow-hidden rounded-3xl border border-[#E0F2FE] bg-white card-elevated"
              >
                <ImageWithFallback
                  src={item.image_url}
                  alt={item.alt_text || item.title}
                  fallbackLabel={item.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  wrapperClassName="aspect-[4/3] w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C4A6E]/90 via-[#0C4A6E]/50 to-transparent p-5 text-white">
                  <span className="inline-block rounded-full bg-[#38BDF8]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#BAE6FD] backdrop-blur-sm">
                    {item.category_name}
                  </span>
                  <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE COVERAGE ACROSS TAMIL NADU */}
      <section className="py-16 gradient-sky-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#BAE6FD]">
                <MapPin className="h-3.5 w-3.5" />
                Service Coverage
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold">
                Based in Trichy — Serving Celebrations All Over Tamil Nadu
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#E0F2FE]/90">
                {siteInfo.about_service_coverage}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={getTelUrl(siteInfo.phone)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-2.5 text-sm font-bold text-[#0C4A6E] hover:bg-[#BAE6FD] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Call {siteInfo.phone}
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
                >
                  Contact Details
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-wider text-[#BAE6FD] mb-4">
                  Districts & Towns We Serve
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {TAMIL_NADU_CITIES.map((city) => (
                    <span
                      key={city}
                      className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white"
                    >
                      {city}
                    </span>
                  ))}
                  <span className="rounded-full bg-[#38BDF8] px-3.5 py-1.5 text-xs sm:text-sm font-bold text-[#0C4A6E]">
                    + All Tamil Nadu Towns
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PUBLIC CUSTOMER ENQUIRY SECTION */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#F0F9FF] to-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
              Quick Event Enquiry
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C4A6E]">
              Plan Your Event With Us
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm sm:text-base text-[#0C4A6E]/75">
              Select the services you need and share your event date and location. No login or
              registration required—our team will get back to you promptly!
            </p>
          </div>

          <EnquiryForm compact />
        </div>
      </section>
    </div>
  );
}
