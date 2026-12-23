import { Mail, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import EnquiryForm from "../components/EnquiryForm";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSiteInfo } from "../hooks/useSiteInfo";
import { getTelUrl, getWhatsAppUrl } from "../services/api";

export default function ContactPage() {
  const { siteInfo } = useSiteInfo();

  useDocumentTitle(
    "Contact Us | S Malar's Events Supporters — Trichy, Tamil Nadu",
    "Call 7373502345, email smalarsevents@gmail.com, or WhatsApp S Malar's Events Supporters in Trichy for event support services across Tamil Nadu."
  );

  return (
    <div>
      {/* Header */}
      <section className="gradient-celebration py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            We&apos;d Love to Hear From You
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0C4A6E]">
            Contact Us
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[#0C4A6E]/80">
            Reach out by phone, WhatsApp, email, or submit our public enquiry form below.
            Serving Trichy and celebrations across Tamil Nadu.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-14">
            {/* Direct Call Card */}
            <a
              href={getTelUrl(siteInfo.phone)}
              className="group rounded-3xl border border-[#E0F2FE] bg-[#F0F9FF]/70 p-6 card-elevated transition-all hover:-translate-y-1 hover:border-[#38BDF8]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0284C7] text-white mb-4 group-hover:scale-105 transition-transform">
                <Phone className="h-6 w-6" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#0C4A6E]">
                Direct Phone Call
              </h2>
              <p className="mt-1 text-base font-bold text-[#0284C7]">
                +91 {siteInfo.phone}
              </p>
              <p className="mt-2 text-xs text-[#0C4A6E]/70">
                Tap to open your phone dialer immediately.
              </p>
            </a>

            {/* WhatsApp Card */}
            <a
              href={getWhatsAppUrl(siteInfo.whatsapp_number)}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-emerald-100 bg-emerald-50/70 p-6 card-elevated transition-all hover:-translate-y-1 hover:border-emerald-400"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white mb-4 group-hover:scale-105 transition-transform">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#0C4A6E]">
                WhatsApp Chat
              </h2>
              <p className="mt-1 text-base font-bold text-emerald-700">
                +91 {siteInfo.phone}
              </p>
              <p className="mt-2 text-xs text-[#0C4A6E]/70">
                Start a WhatsApp chat with a prefilled enquiry message.
              </p>
            </a>

            {/* Email Card */}
            <a
              href={`mailto:${siteInfo.email}`}
              className="group rounded-3xl border border-[#BAE6FD] bg-[#E0F2FE]/60 p-6 card-elevated transition-all hover:-translate-y-1 hover:border-[#38BDF8]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0EA5E9] text-white mb-4 group-hover:scale-105 transition-transform">
                <Mail className="h-6 w-6" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#0C4A6E]">
                Direct Email
              </h2>
              <p className="mt-1 text-sm sm:text-base font-bold text-[#0284C7] break-all">
                {siteInfo.email}
              </p>
              <p className="mt-2 text-xs text-[#0C4A6E]/70">
                Tap to compose an email in your mail app.
              </p>
            </a>

            {/* Location & Coverage Card */}
            <div className="rounded-3xl border border-[#BAE6FD] bg-[#F0F9FF] p-6 card-elevated">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0369A1] text-white mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#0C4A6E]">
                Location &amp; Coverage
              </h2>
              <p className="mt-1 text-base font-bold text-[#0C4A6E]">
                Trichy, Tamil Nadu
              </p>
              <p className="mt-2 text-xs text-[#0C4A6E]/75">
                Serving events {siteInfo.service_coverage}.
              </p>
            </div>
          </div>

          {/* Embedded Enquiry Form */}
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0C4A6E]">
                Send Us Your Event Enquiry
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#0C4A6E]/75">
                Share your event date, venue city, and required services—no account or sign-in needed.
              </p>
            </div>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
