"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Building2, Users, Heart, Sparkles, ChevronRight, Check, Mail, Calendar, Coffee, Utensils, Loader2 } from "lucide-react";
import Link from "next/link";
import { buildWhatsAppUrl, buildMailtoUrl, type InquiryFields } from "@/lib/inquiry-links";

interface CateringTier {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  minGuests: number;
  maxGuests: number;
  priceRange: string;
  features: string[];
  bestFor: string[];
  color: string;
  bgColor: string;
}

const cateringTiers: CateringTier[] = [
  {
    id: "corporate",
    name: "Corporate Coffee Breaks & Boardrooms",
    description: "Elevate your meetings with artisan coffee service, fresh viennoiserie, and light bites. Perfect for team huddles, client presentations, and board sessions.",
    icon: <Building2 size={28} className="text-amber-600" />,
    image: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&q=80&w=800",
    minGuests: 8,
    maxGuests: 50,
    priceRange: "1,500–4,500 ETB",
    features: [
      "Specialty coffee bar (espresso, pour-over, cold brew)",
      "Assorted viennoiserie & pastries",
      "Savory breakfast & afternoon options",
      "Dietary accommodations (GF, V, DF)",
      "Setup & cleanup included",
    ],
    bestFor: ["Board meetings", "Team standups", "Client pitches", "Training sessions"],
    color: "text-amber-700",
    bgColor: "bg-amber-50 border-amber-100",
  },
  {
    id: "conference",
    name: "Conference Buffets & Packed Meals",
    description: "Scale effortlessly for conferences, workshops, and full-day events. Hot buffets, custom boxed lunches, and continuous beverage service.",
    icon: <Users size={28} className="text-amber-600" />,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
    minGuests: 30,
    maxGuests: 300,
    priceRange: "12,000–85,000 ETB",
    features: [
      "Hot & cold buffet stations",
      "Custom boxed lunch programs",
      "Continuous coffee/tea/hydration stations",
      "Branded packaging available",
      "On-site staffing & equipment",
      "Post-event cleanup",
    ],
    bestFor: ["Conferences", "Workshops", "Corporate retreats", "Product launches"],
    color: "text-amber-700",
    bgColor: "bg-amber-50 border-amber-100",
  },
  {
    id: "weddings",
    name: "Weddings & VIP Dessert Tables",
    description: "Your vision, our craft. Custom celebration cakes, artisan dessert tables, late-night snack stations, and full-service wedding catering.",
    icon: <Heart size={28} className="text-amber-600" />,
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=800",
    minGuests: 50,
    maxGuests: 500,
    priceRange: "45,000–250,000+ ETB",
    features: [
      "Custom celebration cake design",
      "Artisan dessert & viennoiserie tables",
      "Late-night snack stations (sliders, mini tacos)",
      "Signature cocktail & mocktail bar",
      "Full waitstaff & coordination",
      "Tasting session included",
      "Venue coordination",
    ],
    bestFor: ["Weddings", "Anniversaries", "Gala dinners", "VIP celebrations"],
    color: "text-amber-700",
    bgColor: "bg-amber-50 border-amber-100",
  },
];

const scaleHighlights = [
  { number: "500+", label: "Events Catered", icon: <Sparkles size={24} className="text-amber-600" /> },
  { number: "50k+", label: "Guests Served", icon: <Users size={24} className="text-amber-600" /> },
  { number: "98%", label: "Client Retention", icon: <Heart size={24} className="text-amber-600" /> },
  { number: "24h", label: "Quote Turnaround", icon: <Calendar size={24} className="text-amber-600" /> },
];

type EventType = "corporate" | "conference" | "wedding" | "private" | "other";

interface QuoteFormData {
  eventType: EventType;
  guestCount: string;
  preferredDate: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  message: string;
}

const initialFormData: QuoteFormData = {
  eventType: "corporate",
  guestCount: "",
  preferredDate: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  message: "",
};

export default function CateringSection() {
  const [activeTier, setActiveTier] = useState(0);
  const [formData, setFormData] = useState<QuoteFormData>(initialFormData);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setFormError("");

    // Validate all required fields before opening any external link.
    const errors: Record<string, string> = {};
    if (!formData.eventType) errors.eventType = "Please select an event type.";
    if (!formData.guestCount) {
      errors.guestCount = "Guest count is required.";
    } else if (!/^\d+$/.test(formData.guestCount)) {
      errors.guestCount = "Guest count must be a whole number.";
    } else if (Number(formData.guestCount) < 1) {
      errors.guestCount = "Guest count must be at least 1.";
    } else if (Number(formData.guestCount) > 500) {
      errors.guestCount = "Guest count cannot exceed 500.";
    } else {
      formData.guestCount = String(Number(formData.guestCount));
    }
    if (!formData.preferredDate) errors.preferredDate = "Please choose a preferred date.";
    if (!formData.contactName) errors.contactName = "Your name is required.";
    if (!formData.contactEmail) {
      errors.contactEmail = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      errors.contactEmail = "Enter a valid email address.";
    }
    if (!formData.contactPhone) {
      errors.contactPhone = "Phone number is required.";
    } else if (!/^[+\d][\d\s().-]{7,}$/.test(formData.contactPhone)) {
      errors.contactPhone = "Enter a valid phone number.";
    }
    if (!formData.message) errors.message = "Please add a few details about your event.";

    if (Object.keys(errors).length > 0) {
      setFormError(Object.values(errors).join(" "));
      setFormStatus("error");
      return;
    }

    setFormError("");
    setFormStatus("submitting");

    // Open the primary WhatsApp link with the structured inquiry.
    const openOutboundLink = (url: string) => {
      try {
        // @ts-ignore - window.open is available in the DOM lib.
        window.open(url, "_blank", "noopener,noreferrer");
      } catch (err) {
        setFormError(err instanceof Error ? err.message : String(err));
        setFormStatus("error");
      }
    };

    // Primary action: WhatsApp.
    openOutboundLink(buildWhatsAppUrl(formData));
    // Secondary/fallback action: mailto (shown beside the primary button).
    openOutboundLink(buildMailtoUrl(formData));

    setFormStatus("success");
    setFormData(initialFormData);
  };

  // Open outbound links (validated above).
  const openOutboundLink = (url: string) => {
    try {
      // @ts-ignore - window.open is available in the DOM lib.
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : String(err));
      setFormStatus("error");
    }
  };

  const handleChange = (field: keyof QuoteFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="catering" className="py-28 bg-[#FDFBF7]" aria-labelledby="catering-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          {/* Brand banner showcase */}
          <img
            src="/images/logo/bakery-banner.png"
            alt="Freshly Baked, Lovingly Made — Milk & Honey Bakery, Pastry & Catering"
            className="w-full max-h-72 rounded-2xl object-cover object-bottom shadow-lg mb-8"
          />
          <span className="inline-block px-5 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-bold tracking-wide uppercase mb-6">
            <Sparkles size={16} className="inline-block mr-2" /> Bespoke Catering & Events
          </span>
          <h2 id="catering-heading" className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
            From Boardrooms to <span className="text-amber-600">Ballrooms</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Three distinct catering tiers. One unwavering standard. Whether it's an 8-person strategy session
            or a 500-guest wedding, we bring the same artisan quality and warm hospitality to every table.
          </p>
        </motion.div>

        {/* Three Catering Tiers - Interactive Cards */}
        <div className="mb-24">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {cateringTiers.map((tier, i) => (
              <motion.button
                key={tier.id}
                onClick={() => setActiveTier(i)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className={`relative group rounded-3xl overflow-hidden border transition-all duration-300 ${
                  activeTier === i
                    ? "border-amber-400 shadow-xl shadow-amber-200/50 ring-2 ring-amber-200"
                    : "border-amber-100 hover:border-amber-300 hover:shadow-lg"
                } bg-white`}
                aria-pressed={activeTier === i}
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={tier.image}
                    alt={tier.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center shadow-lg">
                      {tier.icon}
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-sm font-semibold uppercase tracking-wide text-amber-300 mb-1">{tier.priceRange}</p>
                    <p className="text-sm opacity-90">{tier.minGuests}–{tier.maxGuests} guests</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{tier.description}</p>

                  {/* Best For Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tier.bestFor.slice(0, 3).map((item, bi) => (
                      <span
                        key={bi}
                        className={`px-3 py-1 text-xs font-medium rounded-full ${
                          activeTier === i
                            ? "bg-amber-100 text-amber-800"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-amber-600 font-bold group-hover:gap-3 transition-all">
                    View Details
                    <ChevronRight size={16} />
                  </div>
                </div>

                {/* Active indicator */}
                {activeTier === i && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    className="absolute bottom-0 left-0 right-0 h-1 bg-amber-500"
                  />
                )}
              </motion.button>
            ))}
          </div>

          {/* Active Tier Detail Panel */}
          <motion.div
            key={activeTier}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl bg-white border border-amber-100 p-8 md:p-12 shadow-lg"
          >
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                    {cateringTiers[activeTier].icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{cateringTiers[activeTier].name}</h3>
                </div>
                <p className="text-gray-600 mb-8 leading-relaxed">{cateringTiers[activeTier].description}</p>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
                    <p className="text-sm text-amber-700 font-semibold uppercase tracking-wide mb-1">Guest Range</p>
                    <p className="text-2xl font-bold text-gray-900">{cateringTiers[activeTier].minGuests}–{cateringTiers[activeTier].maxGuests}</p>
                  </div>
                  <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
                    <p className="text-sm text-amber-700 font-semibold uppercase tracking-wide mb-1">Investment Range</p>
                    <p className="text-2xl font-bold text-gray-900">{cateringTiers[activeTier].priceRange}</p>
                  </div>
                </div>

                <h4 className="font-bold text-gray-900 mb-4">What's Included</h4>
                <ul className="space-y-3" role="list">
                  {cateringTiers[activeTier].features.map((feature, fi) => (
                    <li key={fi} className="flex items-start gap-3 text-gray-700">
                      <Check size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 rounded-3xl p-8 border border-amber-100">
                <h4 className="font-bold text-gray-900 mb-6">Perfect For</h4>
                <div className="flex flex-wrap gap-3 mb-8">
                  {cateringTiers[activeTier].bestFor.map((item, bi) => (
                    <span
                      key={bi}
                      className="px-4 py-2 bg-white text-gray-700 rounded-xl border border-amber-100 font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <Link
                  href="/catering"
                  className="block w-full bg-amber-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-amber-200 hover:bg-amber-700 transition-all text-center"
                >
                  Request a Custom Quote →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scale & Quality Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24"
        >
          {scaleHighlights.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center p-6 bg-white rounded-3xl border border-amber-100 hover:shadow-xl hover:shadow-amber-100/50 transition-all duration-300"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-amber-100 flex items-center justify-center">
                {stat.icon}
              </div>
              <p className="text-4xl md:text-5xl font-extrabold text-amber-600 mb-1">{stat.number}</p>
              <p className="text-gray-600 font-medium uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Quick Catering Quote / Event Estimator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="rounded-3xl bg-white border border-amber-100 p-8 md:p-12 shadow-xl"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-block px-5 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-bold tracking-wide uppercase mb-6">
                <Sparkles size={16} className="inline-block mr-2" /> Quick Quote Estimator
              </span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-[1.2] mb-4">
                Get Your Preliminary Estimate in <span className="text-amber-600">60 Seconds</span>
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Select your event type, guest count, and preferred date. We'll email you a detailed proposal within 24 hours — no obligation.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                    <Coffee size={20} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Corporate Coffee Service</p>
                    <p className="text-sm text-gray-500">From 1,500 ETB for 8 guests</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                    <Utensils size={20} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Conference Buffets</p>
                    <p className="text-sm text-gray-500">From 400 ETB per person</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                    <Heart size={20} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Weddings & Celebrations</p>
                    <p className="text-sm text-gray-500">Custom pricing from 45,000 ETB</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-amber-50 rounded-3xl p-8 border border-amber-100" noValidate>
              <h4 className="text-2xl font-bold text-gray-900 mb-6">Request Your Quote</h4>

              {formStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6 p-4 bg-green-50 border border-green-200 rounded-2xl text-green-800"
                >
                  <div className="flex items-center gap-3">
                    <Check size={24} className="text-green-600" />
                    <div>
                      <p className="font-bold">Quote Request Sent!</p>
                      <p className="text-sm">We'll email your detailed proposal within 24 hours.</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {formStatus === "error" && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-800">
                  {formError}
                </div>
              )}

              <div className="space-y-4">
                {/* Event Type */}
                <div>
                  <label htmlFor="eventType" className="block text-sm font-semibold text-gray-700 mb-2">
                    Event Type <span className="text-amber-600">*</span>
                  </label>
                  <select
                    id="eventType"
                    value={formData.eventType}
                    onChange={(e) => handleChange("eventType", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="corporate">Corporate Coffee Break / Boardroom</option>
                    <option value="conference">Conference / Workshop Buffet</option>
                    <option value="wedding">Wedding / Celebration</option>
                    <option value="private">Private Dinner / Party</option>
                    <option value="other">Other / Custom Request</option>
                  </select>
                </div>

                {/* Guest Count & Date - side by side on larger screens */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="guestCount" className="block text-sm font-semibold text-gray-700 mb-2">
                      Guest Count <span className="text-amber-600">*</span>
                    </label>
                    <input
                      type="number"
                      id="guestCount"
                      min="1"
                      max="500"
                      value={formData.guestCount}
                      onChange={(e) => handleChange("guestCount", e.target.value)}
                      placeholder="e.g., 50"
                      className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="preferredDate" className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Date <span className="text-amber-600">*</span>
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      value={formData.preferredDate}
                      onChange={(e) => handleChange("preferredDate", e.target.value)}
                      min={minDate}
                      className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contactName" className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Name <span className="text-amber-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="contactName"
                      value={formData.contactName}
                      onChange={(e) => handleChange("contactName", e.target.value)}
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contactPhone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="contactPhone"
                      value={formData.contactPhone}
                      onChange={(e) => handleChange("contactPhone", e.target.value)}
                      placeholder="+251 9XX XXX XXX"
                      className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contactEmail" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-amber-600">*</span>
                  </label>
                  <input
                    type="email"
                    id="contactEmail"
                    value={formData.contactEmail}
                    onChange={(e) => handleChange("contactEmail", e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Details & Special Requests
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={4}
                    placeholder="Dietary requirements, theme, budget range, specific menu ideas..."
                    className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="w-full bg-amber-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-amber-200 hover:bg-amber-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {formStatus === "submitting" && <Loader2 size={20} className="animate-spin" />}
                  {formStatus === "submitting" ? "Preparing..." : "Get My Quote →"}
                </button>
                <button
                  type="button"
                  onClick={() => openOutboundLink(buildMailtoUrl(formData))}
                  className="w-full bg-white text-gray-700 py-4 rounded-2xl font-bold text-lg border-2 border-amber-200 hover:bg-amber-50 hover:border-amber-400 transition-all flex items-center justify-center gap-3"
                >
                  <Mail size={20} />
                  Email Me This Inquiry
                </button>
              </div>

              <p className="text-center text-sm text-gray-500 mt-6">
                By submitting, you agree to our <a href="#" className="text-amber-600 hover:underline">Privacy Policy</a>.
                We never share your details.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}