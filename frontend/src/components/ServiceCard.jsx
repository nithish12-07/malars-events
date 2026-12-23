import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import ImageWithFallback from "./ImageWithFallback";

export default function ServiceCard({ service, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#BAE6FD]/70 bg-white card-elevated transition-all duration-300 hover:-translate-y-1 hover:border-[#38BDF8]"
    >
      {/* Service Photo */}
      <Link
        to={`/services/${service.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden"
      >
        <ImageWithFallback
          src={service.image_url}
          alt={service.image_alt || service.name}
          fallbackLabel={service.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          wrapperClassName="h-full w-full"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0C4A6E]/65 to-transparent pointer-events-none" />
        <span className="absolute left-3.5 top-3.5 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wide text-[#0369A1] shadow-sm backdrop-blur-sm">
          {service.category_name}
        </span>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <Link to={`/services/${service.slug}`} className="group/title">
          <h3 className="font-display text-lg font-bold text-[#0C4A6E] group-hover/title:text-[#0284C7] transition-colors">
            {service.name}
          </h3>
        </Link>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#0C4A6E]/75 line-clamp-3">
          {service.short_description}
        </p>

        {/* Action Row */}
        <div className="mt-5 flex items-center gap-2.5 pt-4 border-t border-[#E0F2FE]">
          <Link
            to={`/enquiry?service=${service.id}`}
            className="inline-flex flex-1 min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:brightness-105 transition-all"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Enquire Now
          </Link>
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0369A1] hover:bg-[#E0F2FE] transition-colors"
            aria-label={`View details for ${service.name}`}
          >
            <span>Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
