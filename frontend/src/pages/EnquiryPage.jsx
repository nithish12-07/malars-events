import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { MessageCircle, Phone, Sparkles } from "lucide-react";
import EnquiryForm from "../components/EnquiryForm";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSiteInfo } from "../hooks/useSiteInfo";
import { getTelUrl, getWhatsAppUrl } from "../services/api";

export default function EnquiryPage() {
  const [searchParams] = useSearchParams();
  const { siteInfo } = useSiteInfo();

  useDocumentTitle(
    "Event Enquiry Form | S Malar's Events Supporters — Trichy & Tamil Nadu",
    "Submit your public event enquiry to S Malar's Events Supporters without login. Select wedding welcome girls, ceremony works, stalls, entertainment, and support teams."
  );

  const preselectedServiceIds = useMemo(() => {
    const single = searchParams.get("service");
    const multiple = searchParams.get("services");
    const ids = [];
    if (single && /^\d+$/.test(single)) ids.push(Number(single));
    if (multiple) {
      multiple.split(",").forEach((val) => {
        if (/^\d+$/.test(val.trim())) ids.push(Number(val.trim()));
      });
    }
    return Array.from(new Set(ids));
  }, [searchParams]);

  return (
    <div>
      <section className="gradient-celebration py-12 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Public Event Booking Enquiry
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-[#0C4A6E]">
            Request Services for Your Celebration
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[#0C4A6E]/80">
            Select one or multiple services below. No login or account registration is required.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={getTelUrl(siteInfo.phone)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-5 py-2 text-xs sm:text-sm font-bold text-[#0C4A6E]"
            >
              <Phone className="h-4 w-4 text-[#0284C7]" />
              Call {siteInfo.phone}
            </a>
            <a
              href={getWhatsAppUrl(siteInfo.whatsapp_number)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-xs sm:text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <EnquiryForm preselectedServiceIds={preselectedServiceIds} />
        </div>
      </section>
    </div>
  );
}
