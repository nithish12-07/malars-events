import axios from "axios";
import {
  FALLBACK_GALLERY_CATEGORIES,
  FALLBACK_GALLERY_IMAGES,
  FALLBACK_HERO_IMAGE,
  FALLBACK_SERVICE_CATEGORIES,
  FALLBACK_SERVICES,
  getBundledImage,
} from "./fallbackData";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "") || "/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Normalize backend media URLs so local Vite proxy (/media/...) and
 * separate production API origins both resolve cleanly, with bundled fallback.
 */
export function resolveMediaUrl(url, fallbackFilename = null) {
  if (!url) {
    return fallbackFilename ? getBundledImage(fallbackFilename) : null;
  }
  const str = String(url);
  if (str.startsWith("data:") || str.startsWith("blob:")) return str;

  // If Vite proxy is active (/api), rewrite local 127.0.0.1:8000 / localhost:8000 media URLs to /media/...
  const isLocalProxy = API_BASE_URL.startsWith("/");
  if (isLocalProxy) {
    const match = str.match(/^https?:\/\/(?:127\.0\.0\.1|localhost):8000(\/media\/.*)$/i);
    if (match) return match[1];
    return str;
  }

  // If API_BASE_URL is an absolute origin (e.g. https://api.smalarsevents.com/api), resolve relative /media/...
  if (str.startsWith("/")) {
    const origin = API_BASE_URL.replace(/\/api\/?$/, "");
    return `${origin}${str}`;
  }
  return str;
}

export const DEFAULT_SITE_INFO = {
  company_name: "S Malar's Events Supporters",
  tagline: "We make your events delightful!",
  phone: "7373502345",
  whatsapp_number: "917373502345",
  email: "smalarsevents@gmail.com",
  location: "Trichy, Tamil Nadu, India",
  service_coverage: "All over Tamil Nadu",
  hero_heading: "Make Every Celebration Special With Us!",
  hero_description:
    "From traditional Tamil weddings to exciting birthday celebrations, S Malar's Events Supporters brings hospitality, creativity, entertainment and reliable event support to your special occasions.",
  hero_badge: "Based in Trichy | Serving Across Tamil Nadu.",
  hero_image_url: FALLBACK_HERO_IMAGE,
  about_who_we_are:
    "S Malar's Events Supporters is a dedicated event support team based in Trichy, serving families, institutions, and event hosts across Tamil Nadu.",
  about_mission:
    "To bring warmth, cultural authenticity, creativity, and dependable coordination to every function—ensuring every guest feels genuinely welcomed and cared for.",
  about_vision:
    "To be Tamil Nadu's most trusted event support partner, admired for respectful hospitality, vibrant stalls, joyful entertainment, and seamless execution.",
  about_commitment:
    "We focus exclusively on event hospitality, traditional ceremony support, art and entertainment, stalls, and venue support manpower.",
  about_why_choose_us:
    "Courteous teams in traditional South Indian or formal dress codes, customizable service bundles, and reliable coverage across Tamil Nadu.",
  about_service_coverage:
    "Headquartered in Trichy (Tiruchirappalli), serving Chennai, Coimbatore, Madurai, Salem, Thanjavur, Kumbakonam, Erode, Tirunelveli, Vellore, Karur, Dindigul, Pudukkottai, and all of Tamil Nadu.",
};

export const WHATSAPP_PREFILL =
  "Hello S Malar's Events Supporters, I would like to enquire about your event services.";

export function getWhatsAppUrl(number = "917373502345", customMessage = WHATSAPP_PREFILL) {
  const digits = String(number || "917373502345").replace(/\D/g, "");
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(customMessage)}`;
}

export function getTelUrl(phone = "7373502345") {
  const digits = String(phone || "7373502345").replace(/\D/g, "");
  const normalized = digits.length === 10 ? `+91${digits}` : `+${digits}`;
  return `tel:${normalized}`;
}

export async function fetchSiteInfo() {
  try {
    const { data } = await api.get("/site-info/");
    return {
      ...DEFAULT_SITE_INFO,
      ...data,
      hero_image_url: resolveMediaUrl(data?.hero_image_url, "hero-tamil-wedding.jpg"),
    };
  } catch {
    return DEFAULT_SITE_INFO;
  }
}

export async function fetchServiceCategories() {
  try {
    const { data } = await api.get("/service-categories/");
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {
    // Fall back to bundled categories
  }
  return FALLBACK_SERVICE_CATEGORIES;
}

export async function fetchServices(params = {}) {
  try {
    const { data } = await api.get("/services/", { params });
    if (Array.isArray(data) && data.length > 0) {
      return data.map((svc) => ({
        ...svc,
        image_url: resolveMediaUrl(svc.image_url),
      }));
    }
  } catch {
    // Fall back to bundled services
  }

  let list = FALLBACK_SERVICES;
  if (params.category && params.category !== "all") {
    list = list.filter((s) => s.category_slug === params.category);
  }
  if (params.featured === "true") {
    list = list.filter((s) => s.is_featured);
  }
  return list;
}

export async function fetchServiceBySlug(slug) {
  try {
    const { data } = await api.get(`/services/${slug}/`);
    if (data) {
      return {
        ...data,
        image_url: resolveMediaUrl(data.image_url),
      };
    }
  } catch {
    const fallback = FALLBACK_SERVICES.find((s) => s.slug === slug);
    if (fallback) return fallback;
    throw new Error("Service not found");
  }
}

export async function fetchGalleryCategories() {
  try {
    const { data } = await api.get("/gallery-categories/");
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {
    // Fall back to bundled gallery categories
  }
  return FALLBACK_GALLERY_CATEGORIES;
}

export async function fetchGalleryImages(params = {}) {
  try {
    const { data } = await api.get("/gallery/", { params });
    if (Array.isArray(data) && data.length > 0) {
      return data.map((img) => ({
        ...img,
        image_url: resolveMediaUrl(img.image_url),
      }));
    }
  } catch {
    // Fall back to bundled gallery photographs
  }

  let list = FALLBACK_GALLERY_IMAGES;
  if (params.category && params.category !== "all") {
    list = list.filter((g) => g.category_slug === params.category);
  }
  if (params.featured === "true") {
    list = list.filter((g) => g.is_featured);
  }
  return list;
}

export async function submitCustomerEnquiry(payload) {
  const { data } = await api.post("/enquiries/", payload);
  return data;
}

export default api;
