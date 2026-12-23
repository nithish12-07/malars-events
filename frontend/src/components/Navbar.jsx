import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, Sparkles, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { getTelUrl } from "../services/api";
import { useSiteInfo } from "../hooks/useSiteInfo";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { siteInfo } = useSiteInfo();

  return (
    <header className="sticky top-0 z-40 border-b border-[#BAE6FD] bg-white/95 backdrop-blur-md">
      {/* Sky Blue Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0EA5E9] text-white text-xs py-1.5 px-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p className="font-medium text-[#F0F9FF]">
            {siteInfo.hero_badge || "Based in Trichy | Serving Across Tamil Nadu."}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={getTelUrl(siteInfo.phone)}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#E0F2FE] transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{siteInfo.phone}</span>
            </a>
            <span className="hidden sm:inline text-white/40">|</span>
            <a
              href={`mailto:${siteInfo.email}`}
              className="hidden sm:inline text-[#F0F9FF] hover:text-white transition-colors"
            >
              {siteInfo.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Main Navigation"
      >
        <BrandLogo />

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `px-3 xl:px-3.5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? "bg-[#E0F2FE] text-[#0369A1] shadow-xs"
                    : "text-[#0C4A6E]/80 hover:text-[#0284C7] hover:bg-[#F0F9FF]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Action CTAs (No customer login/registration) */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={getTelUrl(siteInfo.phone)}
            className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-4 py-2 text-sm font-semibold text-[#0369A1] hover:bg-[#E0F2FE] transition-colors"
          >
            <Phone className="h-4 w-4 text-[#0284C7]" />
            Call Now
          </a>
          <Link
            to="/enquiry"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:brightness-105 transition-all"
          >
            <Sparkles className="h-4 w-4" />
            Enquire Now
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] text-[#0369A1] hover:bg-[#E0F2FE] transition-colors"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#BAE6FD] bg-white lg:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-xl px-4 text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#E0F2FE] text-[#0369A1]"
                        : "text-[#0C4A6E]/85 hover:bg-[#F0F9FF]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E0F2FE] mt-2">
                <a
                  href={getTelUrl(siteInfo.phone)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] px-4 text-sm font-semibold text-[#0369A1]"
                >
                  <Phone className="h-4 w-4 text-[#0284C7]" />
                  Call Now
                </a>
                <Link
                  to="/enquiry"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] px-4 text-sm font-semibold text-white shadow-sm"
                >
                  <Sparkles className="h-4 w-4" />
                  Enquire Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
