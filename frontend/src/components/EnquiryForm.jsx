import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Send,
  Users,
} from "lucide-react";
import {
  fetchServices,
  getTelUrl,
  getWhatsAppUrl,
  submitCustomerEnquiry,
} from "../services/api";
import { useSiteInfo } from "../hooks/useSiteInfo";

const EVENT_TYPES = [
  "Wedding",
  "Reception",
  "Engagement",
  "Birthday",
  "Baby Shower",
  "Corporate Event",
  "College Function",
  "Cultural Event",
  "Other",
];

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function EnquiryForm({
  preselectedServiceIds = [],
  compact = false,
}) {
  const { siteInfo } = useSiteInfo();
  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);

  const [formData, setFormData] = useState({
    customer_name: "",
    mobile_number: "",
    email: "",
    event_type: "Wedding",
    event_date: "",
    event_location: "",
    number_of_guests: "",
    additional_requirements: "",
    website: "", // Honeypot anti-spam field
  });

  const [selectedIds, setSelectedIds] = useState(preselectedServiceIds);
  const [customServiceInput, setCustomServiceInput] = useState("");
  const [customServices, setCustomServices] = useState([]);

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (preselectedServiceIds.length > 0) {
      setSelectedIds((prev) => {
        const merged = new Set([...prev, ...preselectedServiceIds]);
        return Array.from(merged);
      });
    }
  }, [preselectedServiceIds]);

  useEffect(() => {
    let active = true;
    fetchServices()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setServices(data);
        }
      })
      .catch(() => {
        // Handled gracefully
      })
      .finally(() => {
        if (active) setLoadingServices(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const groupedServices = useMemo(() => {
    const groups = {};
    for (const svc of services) {
      const cat = svc.category_name || "Event Services";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(svc);
    }
    return groups;
  }, [services]);

  const toggleService = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const addCustomService = () => {
    const trimmed = customServiceInput.trim();
    if (!trimmed) return;
    if (!customServices.includes(trimmed)) {
      setCustomServices((prev) => [...prev, trimmed]);
    }
    setCustomServiceInput("");
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const removeCustomService = (name) => {
    setCustomServices((prev) => prev.filter((item) => item !== name));
  };

  const validate = () => {
    const newErrors = {};
    if (formData.customer_name.trim().length < 2) {
      newErrors.customer_name = "Please enter your full name.";
    }
    const digits = formData.mobile_number.replace(/\D/g, "");
    const normalized =
      digits.length === 12 && digits.startsWith("91")
        ? digits.slice(2)
        : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;
    if (!/^[6-9]\d{9}$/.test(normalized)) {
      newErrors.mobile_number = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!formData.event_date) {
      newErrors.event_date = "Please choose your event date.";
    } else if (formData.event_date < getTodayDateString()) {
      newErrors.event_date = "Event date cannot be in the past.";
    }
    if (formData.event_location.trim().length < 2) {
      newErrors.event_location = "Please enter your event city or venue location.";
    }
    if (selectedIds.length === 0 && customServices.length === 0) {
      newErrors.services = "Please select at least one required service.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    if (!validate()) return;

    setSubmitting(true);
    try {
      const payload = {
        customer_name: formData.customer_name.trim(),
        mobile_number: formData.mobile_number.trim(),
        email: formData.email.trim(),
        event_type: formData.event_type,
        event_date: formData.event_date,
        event_location: formData.event_location.trim(),
        number_of_guests: formData.number_of_guests
          ? Number(formData.number_of_guests)
          : null,
        additional_requirements: formData.additional_requirements.trim(),
        selected_service_ids: selectedIds,
        selected_service_names: customServices,
        website: formData.website,
      };
      const result = await submitCustomerEnquiry(payload);
      setSubmitResult(result);
    } catch (err) {
      const data = err?.response?.data;
      if (data && typeof data === "object") {
        const fieldErrs = {};
        if (data.customer_name) fieldErrs.customer_name = [].concat(data.customer_name)[0];
        if (data.mobile_number) fieldErrs.mobile_number = [].concat(data.mobile_number)[0];
        if (data.email) fieldErrs.email = [].concat(data.email)[0];
        if (data.event_date) fieldErrs.event_date = [].concat(data.event_date)[0];
        if (data.event_location) fieldErrs.event_location = [].concat(data.event_location)[0];
        if (data.selected_service_ids) {
          fieldErrs.services = [].concat(data.selected_service_ids)[0];
        }
        setErrors((prev) => ({ ...prev, ...fieldErrs }));
        setServerError(
          data.detail ||
            "Please review the highlighted fields and try submitting again."
        );
      } else {
        setServerError(
          "We could not submit your enquiry right now. Please try again or call/WhatsApp us directly on 7373502345."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitResult(null);
    setFormData({
      customer_name: "",
      mobile_number: "",
      email: "",
      event_type: "Wedding",
      event_date: "",
      event_location: "",
      number_of_guests: "",
      additional_requirements: "",
      website: "",
    });
    setSelectedIds([]);
    setCustomServices([]);
    setErrors({});
    setServerError("");
  };

  if (submitResult) {
    return (
      <div className="rounded-3xl border border-[#BAE6FD] bg-gradient-to-br from-[#F0F9FF] via-white to-[#E0F2FE] p-6 sm:p-10 text-center card-elevated">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#0C4A6E]">
          Enquiry Submitted Successfully!
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#0C4A6E]/80">
          {submitResult.message}
        </p>
        <p className="mt-2 text-xs font-semibold text-[#0284C7]">
          Reference ID: #{submitResult.enquiry_id}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={getWhatsAppUrl(
              siteInfo.whatsapp_number,
              `Hello S Malar's Events Supporters, I just submitted Enquiry #${submitResult.enquiry_id} for ${formData.event_type} on ${formData.event_date} at ${formData.event_location}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-emerald-600 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
          <a
            href={getTelUrl(siteInfo.phone)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#BAE6FD] bg-white px-6 py-2.5 text-sm font-semibold text-[#0C4A6E] hover:bg-[#E0F2FE] transition-colors"
          >
            <Phone className="h-4 w-4 text-[#0284C7]" />
            Call {siteInfo.phone}
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center rounded-full px-5 py-2.5 text-sm font-semibold text-[#0284C7] hover:underline"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#E0F2FE] bg-white p-5 sm:p-8 card-elevated"
    >
      {/* Hidden anti-spam honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website-hp">Website</label>
        <input
          id="website-hp"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Customer Name */}
        <div>
          <label
            htmlFor="customer_name"
            className="block text-sm font-semibold text-[#0C4A6E] mb-1.5"
          >
            Customer Name <span className="text-rose-500">*</span>
          </label>
          <input
            id="customer_name"
            type="text"
            required
            placeholder="Your full name"
            value={formData.customer_name}
            onChange={(e) => {
              setFormData({ ...formData, customer_name: e.target.value });
              if (errors.customer_name) setErrors({ ...errors, customer_name: undefined });
            }}
            className={`w-full min-h-[46px] rounded-xl border px-4 py-2.5 text-sm text-[#0C4A6E] outline-none transition-colors ${
              errors.customer_name
                ? "border-rose-400 bg-rose-50/40 focus:border-rose-500"
                : "border-[#BAE6FD] bg-[#F8FAFC] focus:border-[#38BDF8] focus:bg-white"
            }`}
          />
          {errors.customer_name && (
            <p className="mt-1 text-xs text-rose-600">{errors.customer_name}</p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label
            htmlFor="mobile_number"
            className="block text-sm font-semibold text-[#0C4A6E] mb-1.5"
          >
            Mobile Number <span className="text-rose-500">*</span>
          </label>
          <input
            id="mobile_number"
            type="tel"
            required
            placeholder="e.g. 9876543210"
            value={formData.mobile_number}
            onChange={(e) => {
              setFormData({ ...formData, mobile_number: e.target.value });
              if (errors.mobile_number) setErrors({ ...errors, mobile_number: undefined });
            }}
            className={`w-full min-h-[46px] rounded-xl border px-4 py-2.5 text-sm text-[#0C4A6E] outline-none transition-colors ${
              errors.mobile_number
                ? "border-rose-400 bg-rose-50/40 focus:border-rose-500"
                : "border-[#BAE6FD] bg-[#F8FAFC] focus:border-[#38BDF8] focus:bg-white"
            }`}
          />
          {errors.mobile_number && (
            <p className="mt-1 text-xs text-rose-600">{errors.mobile_number}</p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-[#0C4A6E] mb-1.5"
          >
            Email Address <span className="text-rose-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            className={`w-full min-h-[46px] rounded-xl border px-4 py-2.5 text-sm text-[#0C4A6E] outline-none transition-colors ${
              errors.email
                ? "border-rose-400 bg-rose-50/40 focus:border-rose-500"
                : "border-[#BAE6FD] bg-[#F8FAFC] focus:border-[#38BDF8] focus:bg-white"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
          )}
        </div>

        {/* Event Type */}
        <div>
          <label
            htmlFor="event_type"
            className="block text-sm font-semibold text-[#0C4A6E] mb-1.5"
          >
            Event Type <span className="text-rose-500">*</span>
          </label>
          <select
            id="event_type"
            value={formData.event_type}
            onChange={(e) => setFormData({ ...formData, event_type: e.target.value })}
            className="w-full min-h-[46px] rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#38BDF8] focus:bg-white transition-colors"
          >
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Event Date */}
        <div>
          <label
            htmlFor="event_date"
            className="block text-sm font-semibold text-[#0C4A6E] mb-1.5"
          >
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#0284C7]" />
              Event Date <span className="text-rose-500">*</span>
            </span>
          </label>
          <input
            id="event_date"
            type="date"
            min={getTodayDateString()}
            required
            value={formData.event_date}
            onChange={(e) => {
              setFormData({ ...formData, event_date: e.target.value });
              if (errors.event_date) setErrors({ ...errors, event_date: undefined });
            }}
            className={`w-full min-h-[46px] rounded-xl border px-4 py-2.5 text-sm text-[#0C4A6E] outline-none transition-colors ${
              errors.event_date
                ? "border-rose-400 bg-rose-50/40 focus:border-rose-500"
                : "border-[#BAE6FD] bg-[#F8FAFC] focus:border-[#38BDF8] focus:bg-white"
            }`}
          />
          {errors.event_date && (
            <p className="mt-1 text-xs text-rose-600">{errors.event_date}</p>
          )}
        </div>

        {/* Event Location */}
        <div>
          <label
            htmlFor="event_location"
            className="block text-sm font-semibold text-[#0C4A6E] mb-1.5"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#0284C7]" />
              Event Location (City / Venue) <span className="text-rose-500">*</span>
            </span>
          </label>
          <input
            id="event_location"
            type="text"
            required
            placeholder="e.g. Trichy, Madurai, Thanjavur, Chennai"
            value={formData.event_location}
            onChange={(e) => {
              setFormData({ ...formData, event_location: e.target.value });
              if (errors.event_location) setErrors({ ...errors, event_location: undefined });
            }}
            className={`w-full min-h-[46px] rounded-xl border px-4 py-2.5 text-sm text-[#0C4A6E] outline-none transition-colors ${
              errors.event_location
                ? "border-rose-400 bg-rose-50/40 focus:border-rose-500"
                : "border-[#BAE6FD] bg-[#F8FAFC] focus:border-[#38BDF8] focus:bg-white"
            }`}
          />
          {errors.event_location && (
            <p className="mt-1 text-xs text-rose-600">{errors.event_location}</p>
          )}
        </div>

        {/* Number of Guests (Optional) */}
        <div className="sm:col-span-2">
          <label
            htmlFor="number_of_guests"
            className="block text-sm font-semibold text-[#0C4A6E] mb-1.5"
          >
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-[#0284C7]" />
              Expected Number of Guests{" "}
              <span className="text-xs font-normal text-[#0C4A6E]/60">(Optional)</span>
            </span>
          </label>
          <input
            id="number_of_guests"
            type="number"
            min="1"
            placeholder="e.g. 300"
            value={formData.number_of_guests}
            onChange={(e) =>
              setFormData({ ...formData, number_of_guests: e.target.value })
            }
            className="w-full min-h-[46px] rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0C4A6E] outline-none focus:border-[#38BDF8] focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Required Services Multi-Select */}
      <div className="mt-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label className="text-sm font-semibold text-[#0C4A6E]">
            Required Services (Select one or more){" "}
            <span className="text-rose-500">*</span>
          </label>
          <span className="rounded-full bg-[#E0F2FE] px-3 py-0.5 text-xs font-bold text-[#0284C7]">
            {selectedIds.length + customServices.length} Selected
          </span>
        </div>

        {loadingServices ? (
          <div className="flex items-center gap-2 rounded-2xl border border-[#E0F2FE] bg-[#F8FAFC] p-4 text-sm text-[#0C4A6E]/70">
            <Loader2 className="h-4 w-4 animate-spin text-[#0284C7]" />
            <span>Loading available services...</span>
          </div>
        ) : (
          <div
            className={`space-y-4 rounded-2xl border p-4 ${
              errors.services ? "border-rose-400 bg-rose-50/20" : "border-[#E0F2FE] bg-[#F8FAFC]/70"
            } ${compact ? "max-h-72 overflow-y-auto" : ""}`}
          >
            {Object.entries(groupedServices).map(([categoryName, items]) => (
              <div key={categoryName}>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7] mb-2">
                  {categoryName}
                </p>
                <div className="flex flex-wrap gap-2">
                  {items.map((svc) => {
                    const active = selectedIds.includes(svc.id);
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => toggleService(svc.id)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                          active
                            ? "border-[#0284C7] bg-[#0284C7] text-white shadow-sm"
                            : "border-[#BAE6FD] bg-white text-[#0C4A6E] hover:border-[#38BDF8] hover:bg-[#E0F2FE]/70"
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5 text-[#E0F2FE]" />}
                        <span>{svc.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Custom customer-requested service / stall input */}
            <div className="pt-3 border-t border-[#E0F2FE]">
              <p className="text-xs font-semibold text-[#0C4A6E]/80 mb-2">
                Looking for another custom game stall, snack stall, or support? Add it here:
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Mehendi Return Gift Stall, Balloon Arch Support"
                  value={customServiceInput}
                  onChange={(e) => setCustomServiceInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomService();
                    }
                  }}
                  className="flex-1 min-h-[40px] rounded-xl border border-[#BAE6FD] bg-white px-3.5 text-xs sm:text-sm text-[#0C4A6E] outline-none focus:border-[#38BDF8]"
                />
                <button
                  type="button"
                  onClick={addCustomService}
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-[#E0F2FE] px-3.5 text-xs sm:text-sm font-semibold text-[#0C4A6E] hover:bg-[#BAE6FD] transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  Add
                </button>
              </div>
              {customServices.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {customServices.map((name) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-semibold text-[#0369A1]"
                    >
                      {name}
                      <button
                        type="button"
                        onClick={() => removeCustomService(name)}
                        className="text-[#0C4A6E]/70 hover:text-rose-600 font-bold"
                        aria-label={`Remove ${name}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {errors.services && (
          <p className="mt-1.5 text-xs text-rose-600">{errors.services}</p>
        )}
      </div>

      {/* Additional Requirements */}
      <div className="mt-5">
        <label
          htmlFor="additional_requirements"
          className="block text-sm font-semibold text-[#0C4A6E] mb-1.5"
        >
          Additional Requirements / Timings
        </label>
        <textarea
          id="additional_requirements"
          rows={3}
          placeholder="Tell us about your event timing, number of welcome staff or stalls needed, dress code preferences, or any special requests..."
          value={formData.additional_requirements}
          onChange={(e) =>
            setFormData({ ...formData, additional_requirements: e.target.value })
          }
          className="w-full rounded-xl border border-[#BAE6FD] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0C4A6E] outline-none focus:border-[#38BDF8] focus:bg-white transition-colors"
        />
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-xs text-[#0C4A6E]/65">
          No account or login needed. We respect your privacy and respond quickly across Tamil Nadu.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#38BDF8] px-8 py-3 text-sm sm:text-base font-bold text-white shadow-lg hover:brightness-105 disabled:opacity-60 transition-all"
        >
          {submitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Sending Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Enquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
