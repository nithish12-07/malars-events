import { Link } from "react-router-dom";
import {
  Compass,
  Eye,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSiteInfo } from "../hooks/useSiteInfo";
import { getTelUrl, getWhatsAppUrl } from "../services/api";

export default function AboutPage() {
  const { siteInfo } = useSiteInfo();

  useDocumentTitle(
    "About Us | S Malar's Events Supporters — Trichy, Tamil Nadu",
    "Learn about S Malar's Events Supporters in Trichy, Tamil Nadu — our mission, vision, hospitality commitment, and statewide event support services."
  );

  const pillars = [
    {
      icon: HeartHandshake,
      title: "Who We Are",
      content: siteInfo.about_who_we_are,
      accent: "from-[#38BDF8] to-[#0284C7]",
      bg: "bg-[#F0F9FF]",
    },
    {
      icon: Compass,
      title: "Our Mission",
      content: siteInfo.about_mission,
      accent: "from-[#0EA5E9] to-[#0369A1]",
      bg: "bg-[#E0F2FE]/70",
    },
    {
      icon: Eye,
      title: "Our Vision",
      content: siteInfo.about_vision,
      accent: "from-[#7DD3FC] to-[#0EA5E9]",
      bg: "bg-[#F0F9FF]",
    },
    {
      icon: ShieldCheck,
      title: "Our Commitment",
      content: siteInfo.about_commitment,
      accent: "from-[#0284C7] to-[#0C4A6E]",
      bg: "bg-[#E0F2FE]/55",
    },
  ];

  return (
    <div>
      {/* Page Hero */}
      <section className="gradient-celebration py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            About {siteInfo.company_name}
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0C4A6E]">
            {siteInfo.tagline}
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-base sm:text-lg text-[#0C4A6E]/80">
            Dedicated event hospitality, traditional ceremony support, artistic stalls,
            entertainment, and reliable event manpower based in Trichy and serving
            celebrations across Tamil Nadu.
          </p>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className={`rounded-3xl border border-[#E0F2FE] ${pillar.bg} p-7 sm:p-8 card-elevated`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${pillar.accent} text-white shadow-md mb-5`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#0C4A6E]">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#0C4A6E]/80">
                    {pillar.content}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Why Choose Us & Service Coverage */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#E0F2FE] bg-white p-7 sm:p-8 card-elevated">
              <h2 className="font-display text-2xl font-bold text-[#0C4A6E]">
                Why Choose Us
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#0C4A6E]/80">
                {siteInfo.about_why_choose_us}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#0C4A6E]/85">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#38BDF8] shrink-0" />
                  <span>Traditional Tamil silk saree welcome teams & polite event hostesses</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#0EA5E9] shrink-0" />
                  <span>Authentic ceremony works, aarthi plates, plate packing, Poo Kolam & rangoli</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#0284C7] shrink-0" />
                  <span>Interactive game stalls, popcorn & cotton candy stalls, MC, DJ & dance troupes</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#0369A1] shrink-0" />
                  <span>Dependable bouncers, parking coordinators & event supporting staff</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl gradient-sky-navy p-7 sm:p-8 text-white card-elevated flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#BAE6FD] mb-4">
                  <MapPin className="h-3.5 w-3.5" />
                  Service Coverage
                </div>
                <h2 className="font-display text-2xl font-bold">
                  Trichy to Every Corner of Tamil Nadu
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#E0F2FE]/90">
                  {siteInfo.about_service_coverage}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#38BDF8] px-6 py-2.5 text-sm font-bold text-[#0C4A6E] hover:bg-[#BAE6FD] transition-colors"
                >
                  Explore Our Services
                </Link>
                <a
                  href={getTelUrl(siteInfo.phone)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Call {siteInfo.phone}
                </a>
                <a
                  href={getWhatsAppUrl(siteInfo.whatsapp_number)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-600 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
