"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building2, Users, Heart, Sparkles, Check, ChevronRight, Mail, Phone, Calendar, Coffee, Utensils, Loader2, ArrowRight, Shield, Truck, Star } from "lucide-react";
import Link from "next/link";

interface CateringPackage {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  minGuests: number;
  maxGuests: number;
  priceRange: string;
  pricePerPerson?: string;
  features: string[];
  menuHighlights: string[];
  bestFor: string[];
  color: string;
  bgColor: string;
}

const cateringPackages: CateringPackage[] = [
  {
    id: "corporate",
    name: "Corporate Coffee Breaks & Boardrooms",
    description: "Elevate your meetings with artisan coffee service, fresh viennoiserie, and light bites. Perfect for team huddles, client presentations, and board sessions.",
    icon: <Building2 size={28} className="text-amber-600" />,
    image: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&q=80&w=800",
    minGuests: 8,
    maxGuests: 50,
    priceRange: "1,500–4,500 ETB",
    pricePerPerson: "180–250 ETB",
    features: [
      "Specialty coffee bar (espresso, pour-over, cold brew)",
      "Assorted viennoiserie & pastries (croissants, danish, muffins)",
      "Savory breakfast & afternoon options (mini sandwiches, quiches)",
      "Dietary accommodations (GF, V, DF, nut-free)",
      "Setup, service & cleanup included",
      "Compostable or ceramic serviceware",
      "Dedicated event coordinator",
    ],
    menuHighlights: [
      "Ethiopian Yirgacheffe pour-over & signature honey latte",
      "Almond croissants & honey cinnamon rolls",
      "Herb & goat cheese mini quiches",
      "Seasonal fruit & yogurt parfaits",
      "Dark chocolate & sea salt cookies",
    ],
    bestFor: ["Board meetings", "Team standups", "Client pitches", "Training sessions", "Morning strategy sessions"],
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
    pricePerPerson: "350–550 ETB",
    features: [
      "Hot & cold buffet stations with chafing dishes",
      "Custom boxed lunch programs (corporate branding available)",
      "Continuous coffee/tea/hydration stations all day",
      "Branded packaging & signage available",
      "On-site staffing & equipment (tables, linens, chafers)",
      "Post-event cleanup & breakdown",
      "Dedicated event manager on-site",
      "Real-time dietary tracking & labeling",
    ],
    menuHighlights: [
      "Build-your-own salad & grain bowl station",
      "Ethiopian-inspired: tibs, injera, vegetarian wot",
      "International: herb-roasted chicken, grilled vegetables",
      "Artisan bread basket with whipped honey butter",
      "Dessert: honey layer cake slices, baklava, fresh fruit",
      "Afternoon: coffee, tea, cookies, energy bars",
    ],
    bestFor: ["Conferences", "Workshops", "Corporate retreats", "Product launches", "All-day seminars", "Training academies"],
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
    pricePerPerson: "750–1,200 ETB",
    features: [
      "Custom celebration cake design & tasting session",
      "Artisan dessert & viennoiserie tables (15+ items)",
      "Late-night snack stations (sliders, mini tacos, fries)",
      "Signature cocktail & mocktail bar with local spirits",
      "Full waitstaff & coordination (1:15 ratio)",
      "Complimentary tasting session for 4",
      "Venue coordination & timeline management",
      "Cake cutting & champagne service",
      "Leftover packaging for guests",
    ],
    menuHighlights: [
      "Honey Layer Cake (custom design & flavors)",
      "Ethiopian Honey Cheesecake with berry compote",
      "Macaron towers in wedding colors",
      "Petit fours & chocolate truffles",
      "Viennoiserie display: croissants, danish, brioche",
      "Gelato cart with Ethiopian coffee & honey flavors",
      "Late-night: beef sliders, chicken tacos, loaded fries",
      "Signature cocktails: Addis Old Fashioned, Honey Gimlet",
    ],
    bestFor: ["Weddings", "Anniversaries", "Gala dinners", "VIP celebrations", "Engagement parties", "Milestone birthdays"],
    color: "text-amber-700",
    bgColor: "bg-amber-50 border-amber-100",
  },
];

const sampleMenus = {
  corporate: [
    { category: "Coffee & Tea", items: ["Ethiopian Yirgacheffe Pour-Over", "Signature Honey Latte", "Cold Brew", "Herbal Tea Selection", "Sparkling Water"] },
    { category: "Viennoiserie & Pastries", items: ["Classic Butter Croissant", "Almond Croissant", "Honey Cinnamon Roll", "Blueberry Danish", "Chocolate Danish"] },
    { category: "Savory Bites", items: ["Herb & Goat Cheese Mini Quiche", "Smoked Salmon & Cream Cheese Bagel Bites", "Spinach & Feta Phyllo Triangles", "Mini Avocado Toast"] },
    { category: "Healthy Options", items: ["Greek Yogurt Parfaits with Granola & Honey", "Seasonal Fruit Skewers", "Chia Seed Pudding", "Gluten-Free Banana Bread"] },
  ],
  conference: [
    { category: "Morning Coffee Service", items: ["Espresso Bar", "Pour-Over Station", "Cold Brew Dispenser", "Assorted Teas", "Oat/Almond Milk"] },
    { category: "Buffet Lunch", items: ["Build-Your-Own Grain Bowl Station", "Herb-Roasted Chicken Thighs", "Roasted Seasonal Vegetables", "Ethiopian Tibs & Injera (Veg Option)", "Artisan Bread Basket with Whipped Honey Butter"] },
    { category: "Salads & Sides", items: ["Kale & Quinoa Salad with Lemon-Tahini", "Ethiopian Lentil Salad (Azifa)", "Cucumber & Tomato with Red Wine Vinaigrette", "Herb Couscous"] },
    { category: "Dessert & Afternoon", items: ["Honey Layer Cake Slices", "Baklava & Petit Fours", "Fresh Fruit Platter", "Dark Chocolate Cookies", "Coffee & Tea Service"] },
  ],
  weddings: [
    { category: "Welcome Reception", items: ["Passed Canapés (4 varieties)", "Signature Welcome Cocktail", "Sparkling Water & Juices"] },
    { category: "Dessert Table", items: ["Custom Celebration Cake (3-tier minimum)", "Ethiopian Honey Cheesecake", "Macaron Tower (100+ pcs)", "Petit Fours & Chocolate Truffles", "Viennoiserie Display", "Gelato Cart (2 flavors)"] },
    { category: "Late-Night Station", items: ["Beef Sliders with Caramelized Onions", "Chicken Tacos with Slaw", "Loaded Truffle Fries", "Veggie Spring Rolls"] },
    { category: "Bar Service", items: ["Addis Old Fashioned (Tej-infused)", "Honey Gimlet", "Virgin Honey Mojito", "Ethiopian Coffee Ceremony"] },
  ],
};

const faqs = [
  {
    question: "How far in advance should I book catering?",
    answer: "We recommend 2–4 weeks for corporate events, 4–8 weeks for conferences, and 3–6 months for weddings. However, we often accommodate shorter timelines — contact us to check availability.",
  },
  {
    question: "Do you offer tasting sessions?",
    answer: "Yes! Complimentary tasting sessions for 4 guests are included with wedding packages. Corporate and conference clients can schedule a paid tasting (credited toward final booking).",
  },
  {
    question: "Can you accommodate dietary restrictions?",
    answer: "Absolutely. We regularly cater for gluten-free, vegan, dairy-free, nut-free, halal, and other requirements. All items are clearly labeled, and our team tracks dietary needs per guest.",
  },
  {
    question: "What's included in the price?",
    answer: "Prices include food, professional staffing, setup, serviceware (compostable or ceramic), linens, equipment (chafing dishes, beverage dispensers), and cleanup. Delivery within Addis Ababa is included; outside city limits may incur a fee.",
  },
  {
    question: "Do you provide alcohol service?",
    answer: "We provide signature cocktails, mocktails, wine, and beer service with certified bartenders. We can work with your preferred liquor provider or source premium Ethiopian and international selections.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "Corporate: 48 hours notice for full refund. Conferences: 7 days for 50% refund. Weddings: 30 days for deposit refund (minus tasting costs). We're flexible — talk to us about your situation.",
  },
  {
    question: "Can you cater outside Addis Ababa?",
    answer: "Yes, we cater events within a 100km radius of Addis Ababa (Bishoftu, Modjo, Sendafa, Sululta). Travel fees apply beyond city limits. Contact us for a custom quote.",
  },
  {
    question: "How does the quote process work?",
    answer: "Submit the inquiry form → We'll call/email within 24 hours → Custom proposal with menu options & pricing → Tasting (if applicable) → Contract & deposit → Final details 2 weeks before → Flawless execution.",
  },
];

type EventType = "corporate" | "conference" | "wedding" | "private" | "other";

import {
  buildWhatsAppUrl,
  buildMailtoUrl,
  type InquiryFields,
} from "@/lib/inquiry-links";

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

export default function CateringPage() {
  const [activePackage, setActivePackage] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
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

    // Open the outbound links (validated above).
    const openOutboundLink = (url: string) => {
      try {
        // @ts-ignore - window.open is available in the DOM lib.
        window.open(url, "_blank", "noopener,noreferrer");
      } catch (err) {
        setFormError(err instanceof Error ? err.message : String(err));
        setFormStatus("error");
      }
    };

    openOutboundLink(buildWhatsAppUrl(formData));
    openOutboundLink(buildMailtoUrl(formData));

    setFormStatus("success");
    setFormData(initialFormData);
  };

  const handleChange = (field: keyof QuoteFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Open outbound links (validated above). Used by the secondary email button and by handleSubmit.
  const openOutboundLink = (url: string) => {
    try {
      // @ts-ignore - window.open is available in the DOM lib.
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) {
      setFormError(err instanceof Error ? err.message : String(err));
      setFormStatus("error");
    }
  };

  const currentPackage = cateringPackages[activePackage];

  return (
    <main className="min-h-screen bg-[#FDFBF7]">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center pt-20 pb-16 overflow-hidden bg-[#FDFBF7]">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[900px] h-[900px] bg-amber-100/50 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-orange-100/50 rounded-full blur-3xl opacity-40" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-block px-5 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-bold tracking-wide uppercase mb-6">
              <Sparkles size={16} className="inline-block mr-2" /> Bespoke Catering & Events
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-gray-900 leading-[1.05] mb-8 tracking-tight">
              From Boardrooms to <span className="text-amber-600">Ballrooms</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
              Three distinct catering tiers. One unwavering standard. Artisan quality, warm hospitality,
              and flawless execution — whether it's 8 guests or 500.
            </p>
            <Link
              href="#quote"
              className="inline-flex items-center gap-2 bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-amber-200 hover:bg-amber-700 transition-all"
            >
              Get Your Quote <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Three Catering Packages - Interactive */}
      <section className="py-28 bg-white" aria-labelledby="packages-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-20"
          >
            <h2 id="packages-heading" className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              Choose Your <span className="text-amber-600">Experience Tier</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Each tier is designed for a specific scale and occasion. Click to explore details and sample menus.
            </p>
          </motion.div>

          {/* Package Selector Tabs */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {cateringPackages.map((pkg, i) => (
              <motion.button
                key={pkg.id}
                onClick={() => setActivePackage(i)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`px-6 py-3 rounded-2xl font-bold transition-all ${
                  activePackage === i
                    ? "bg-amber-600 text-white shadow-lg shadow-amber-200"
                    : "bg-white text-gray-600 hover:bg-amber-50 hover:text-amber-600 border border-amber-100"
                }`}
                aria-pressed={activePackage === i}
              >
                {pkg.name}
              </motion.button>
            ))}
          </div>

          {/* Active Package Detail */}
          <motion.div
            key={activePackage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl bg-white border border-amber-100 overflow-hidden shadow-xl"
          >
            {/* Hero Image */}
            <div className="relative aspect-[16/9] md:aspect-[2/1] overflow-hidden">
              <img
                src={currentPackage.image}
                alt={currentPackage.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <div className="flex flex-wrap items-center gap-4 md:gap-8">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center shadow-lg">
                      {currentPackage.icon}
                    </div>
                    <div>
                      <p className="text-2xl font-extrabold">{currentPackage.name}</p>
                      <p className="text-amber-300">{currentPackage.priceRange} • {currentPackage.minGuests}–{currentPackage.maxGuests} guests</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 border-l border-white/20 pl-8">
                    <div className="text-center">
                      <p className="text-3xl font-extrabold">{currentPackage.pricePerPerson}</p>
                      <p className="text-sm text-amber-300 uppercase tracking-wide">per person</p>
                    </div>
                    <div className="text-center border-l border-white/20 pl-8">
                      <p className="text-3xl font-extrabold">{currentPackage.features.length}+</p>
                      <p className="text-sm text-amber-300 uppercase tracking-wide">inclusions</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Tabs */}
            <div className="p-8 md:p-12">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - Description & Features */}
                <div className="lg:col-span-2 space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{currentPackage.name}</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">{currentPackage.description}</p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Shield size={20} className="text-amber-600" /> What's Included
                    </h4>
                    <ul className="grid sm:grid-cols-2 gap-3" role="list">
                      {currentPackage.features.map((feature, fi) => (
                        <li key={fi} className="flex items-start gap-3 text-gray-700 p-3 bg-amber-50 rounded-xl border border-amber-100">
                          <Check size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Star size={20} className="text-amber-600 fill-amber-600" /> Perfect For
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {currentPackage.bestFor.map((item, bi) => (
                        <span
                          key={bi}
                          className="px-4 py-2 bg-white text-gray-700 rounded-xl border border-amber-100 font-medium hover:border-amber-300 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column - Sample Menu */}
                <div>
                  <div className="bg-amber-50 rounded-3xl p-8 border border-amber-100 sticky top-24">
                    <h4 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <Utensils size={20} className="text-amber-600" /> Sample Menu Highlights
                    </h4>
                    {sampleMenus[currentPackage.id as keyof typeof sampleMenus].map((section, si) => (
                      <div key={si} className="mb-6 last:mb-0">
                        <p className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wide text-amber-700">{section.category}</p>
                        <ul className="space-y-2" role="list">
                          {section.items.map((item, ii) => (
                            <li key={ii} className="flex items-center gap-2 text-gray-700 text-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0 mt-1.5" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link
                      href="#quote"
                      className="block w-full mt-8 bg-amber-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-amber-200 hover:bg-amber-700 transition-all text-center"
                    >
                      Request Custom Proposal →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scale & Quality Stats */}
      <section className="py-20 bg-[#FDFBF7]" aria-labelledby="stats-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="stats-heading" className="sr-only">Our Catering Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Events Executed", icon: <Sparkles size={24} className="text-amber-600" /> },
              { number: "50k+", label: "Guests Served", icon: <Users size={24} className="text-amber-600" /> },
              { number: "98%", label: "Client Retention", icon: <Heart size={24} className="text-amber-600" /> },
              { number: "24h", label: "Quote Turnaround", icon: <Calendar size={24} className="text-amber-600" /> },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-white rounded-3xl border border-amber-100 hover:shadow-xl hover:shadow-amber-100/50 transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-amber-100 flex items-center justify-center">
                  {stat.icon}
                </div>
                <p className="text-4xl md:text-5xl font-extrabold text-amber-600 mb-1">{stat.number}</p>
                <p className="text-gray-600 font-medium uppercase tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-28 bg-white" aria-labelledby="faq-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-20"
          >
            <h2 id="faq-heading" className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              Frequently Asked <span className="text-amber-600">Questions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Everything you need to know about our catering process, policies, and possibilities.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.05 }}
                className="border border-amber-100 rounded-2xl overflow-hidden mb-4 bg-white"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
                  aria-expanded={activeFaq === i}
                >
                  <span className="font-bold text-gray-900 text-lg pr-4">{faq.question}</span>
                  <ChevronRight
                    size={24}
                    className={`text-amber-600 transition-transform ${activeFaq === i ? "rotate-90" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: activeFaq === i ? "auto" : 0, opacity: activeFaq === i ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-6 border-t border-amber-100">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section id="quote" className="py-28 bg-[#FDFBF7]" aria-labelledby="quote-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                <h2 id="quote-heading" className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-[1.2] mb-4">
                  Get Your Preliminary Estimate in <span className="text-amber-600">60 Seconds</span>
                </h2>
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

                <div className="mt-8 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <Truck size={20} className="text-amber-600" /> Delivery & Service Area
                  </p>
                  <p className="text-gray-600 text-sm">
                    We serve all of Addis Ababa and up to 100km radius (Bishoftu, Modjo, Sendafa, Sululta, Holeta).
                    Travel fees may apply outside city limits.
                  </p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="bg-amber-50 rounded-3xl p-8 border border-amber-100" noValidate>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Request Your Custom Quote</h3>

                {formStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 bg-green-50 border border-green-200 rounded-2xl text-green-800"
                  >
                    <div className="flex items-center gap-3">
                      <Check size={24} className="text-green-600" />
                      <div>
                        <p className="font-bold">Quote Request Sent Successfully!</p>
                        <p className="text-sm">Our catering team will email your detailed proposal within 24 hours.</p>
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
                      <option value="corporate">Corporate Coffee Break / Boardroom (8–50 guests)</option>
                      <option value="conference">Conference / Workshop Buffet (30–300 guests)</option>
                      <option value="wedding">Wedding / Celebration (50–500 guests)</option>
                      <option value="private">Private Dinner / Party (20–100 guests)</option>
                      <option value="other">Other / Custom Request</option>
                    </select>
                  </div>

                  {/* Guest Count & Date */}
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
                      placeholder="Dietary requirements, theme, budget range, specific menu ideas, venue details..."
                      className="w-full px-4 py-3 rounded-xl border border-amber-200 bg-white text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === "submitting"}
                    className="w-full bg-amber-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-amber-200 hover:bg-amber-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {formStatus === "submitting" && <Loader2 size={20} className="animate-spin" />}
                    {formStatus === "submitting" ? "Preparing..." : "Get My Detailed Proposal →"}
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
                  We never share your details. <a href="mailto:catering@milkhoney.et" className="text-amber-600 hover:underline ml-2">Prefer email?</a>
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 bg-gray-900 text-white" aria-labelledby="final-cta-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 id="final-cta-heading" className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
              Ready to Plan Something <span className="text-amber-400">Extraordinary</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              Let's create a catering experience your guests will talk about for years.
              Fill out the form above, or reach out directly — we respond within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#quote"
                className="bg-amber-500 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-amber-500/30 hover:bg-amber-400 transition-all"
              >
                Start My Quote
              </Link>
              <a
                href="mailto:catering@milkhoney.et"
                className="bg-white text-gray-900 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all"
              >
                Email Us Directly
              </a>
              <a
                href="tel:+251902693369"
                className="bg-gray-800 text-white border-2 border-gray-700 px-10 py-4 rounded-2xl font-bold text-lg hover:border-amber-500 hover:bg-gray-700 transition-all"
              >
                Call: +251-902-69-33-69
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}