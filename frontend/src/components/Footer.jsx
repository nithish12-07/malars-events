import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { getTelUrl, getWhatsAppUrl } from "../services/api";
import { useSiteInfo } from "../hooks/useSiteInfo";

const QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/gallery", label: "Photo Gallery" },
  { to: "/contact", label: "Contact Us" },
  { to: "/enquiry", label: "Event Enquiry" },
];

const SERVICE_HIGHLIGHTS = [
  { label: "Wedding & Traditional Services", to: "/services?category=wedding-and-traditional-services" },
  { label: "Art & Beauty Stalls", to: "/services?category=art-and-beauty" },
  { label: "Decoration Support", to: "/services?category=decoration-support" },
  { label: "MC, DJ & Dance Entertainment", to: "/services?category=entertainment" },
  { label: "Bouncers, Parking & Support Crew", to: "/services?category=event-support" },
  { label: "Carnival Game Stalls", to: "/services?category=game-stalls" },
  { label: "Popcorn & Cotton Candy Stalls", to: "/services?category=snack-stalls" },
];

export default function Footer() {
  const { siteInfo } = useSiteInfo();
  const year = new Date().getFullYear();

  return (
    <footer className="gradient-sky-navy text-white border-t border-[#7DD3FC]/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo dark />
            <p className="text-sm leading-relaxed text-[#E0F2FE]">
              Dedicated event hospitality, traditional Tamil wedding welcome teams,
              ceremony support, artistic stalls, entertainment, game stalls, and snack
              stalls across Tamil Nadu.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-[#BAE6FD]">
              <MapPin className="h-3.5 w-3.5 text-[#7DD3FC]" />
              <span>{siteInfo.location} • {siteInfo.service_coverage}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#BAE6FD] mb-4">
              Explore Website
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#F0F9FF]/90 hover:text-[#7DD3FC] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#BAE6FD] mb-4">
              Our Event Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_HIGHLIGHTS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[#F0F9FF]/90 hover:text-[#7DD3FC] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#BAE6FD]">
              Contact & Bookings
            </h3>
            <div className="space-y-3 text-sm text-[#F0F9FF]">
              <a
                href={getTelUrl(siteInfo.phone)}
                className="flex items-center gap-3 hover:text-[#7DD3FC] transition-colors"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#BAE6FD]">
                  <Phone className="h-4 w-4" />
                </span>
                <span>+91 {siteInfo.phone}</span>
              </a>

              <a
                href={`mailto:${siteInfo.email}`}
                className="flex items-center gap-3 hover:text-[#7DD3FC] transition-colors break-all"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#BAE6FD]">
                  <Mail className="h-4 w-4" />
                </span>
                <span>{siteInfo.email}</span>
              </a>

              <a
                href={getWhatsAppUrl(siteInfo.whatsapp_number)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-[#7DD3FC] transition-colors"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/25 text-emerald-200">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <span>WhatsApp Quick Enquiry</span>
              </a>

              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#BAE6FD]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>
                  {siteInfo.location}
                  <br />
                  <span className="text-xs text-[#BAE6FD]">
                    Service Coverage: {siteInfo.service_coverage}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#E0F2FE]/85 sm:flex-row">
          <p>
            © {year} {siteInfo.company_name}. All rights reserved.
          </p>
          <p>
            Based in Trichy, Tamil Nadu • {siteInfo.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
