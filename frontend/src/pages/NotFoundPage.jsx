import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFoundPage() {
  useDocumentTitle("Page Not Found | S Malar's Events Supporters");

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="rounded-full bg-[#E0F2FE] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
        404 — Page Not Found
      </span>
      <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-[#0C4A6E]">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#0C4A6E]/75">
        Explore our Tamil Nadu event support services, photo gallery, or contact us directly.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0284C7] px-6 py-2.5 text-sm font-bold text-white"
        >
          <Home className="h-4 w-4 text-[#E0F2FE]" />
          Go to Home
        </Link>
        <Link
          to="/services"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-6 py-2.5 text-sm font-bold text-[#0C4A6E]"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse Services
        </Link>
      </div>
    </div>
  );
}
