import { MessageCircle, Phone } from "lucide-react";
import { getTelUrl, getWhatsAppUrl } from "../services/api";
import { useSiteInfo } from "../hooks/useSiteInfo";

export default function FloatingContactButtons() {
  const { siteInfo } = useSiteInfo();

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      {/* Direct Call Button */}
      <a
        href={getTelUrl(siteInfo.phone)}
        aria-label={`Call ${siteInfo.company_name} at ${siteInfo.phone}`}
        title={`Call Now: ${siteInfo.phone}`}
        className="group flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-[#0284C7] text-white shadow-lg ring-2 ring-[#BAE6FD] hover:bg-[#0369A1] hover:scale-105 transition-all duration-200"
      >
        <Phone className="h-5 w-5" />
      </a>

      {/* Direct WhatsApp Button */}
      <a
        href={getWhatsAppUrl(siteInfo.whatsapp_number)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with S Malar's Events Supporters"
        title="Chat on WhatsApp"
        className="group flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl ring-4 ring-emerald-500/20 hover:bg-emerald-600 hover:scale-105 transition-all duration-200"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
