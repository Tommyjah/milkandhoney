"use client";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Star } from "lucide-react";
import { siInstagram, siTripadvisor } from "simple-icons";
import SimpleIcon from "@/components/SimpleIcon";
import { BRANCHES } from "@/lib/branches";
import { BranchSelector } from "@/components/branch-selector";

// --- Social brand icons (official brand vector glyphs, 24x24 viewBox) ---


const FacebookIcon = (props: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" {...props}>
    <circle cx="12" cy="12" r="10" fill="#1877F2" />
    <path
      fill="#FFFFFF"
      d="M13.5 19v-6.2h2.1l.3-2.4h-2.4V8.9c0-.7.2-1.2 1.2-1.2h1.3V5.5c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.3v1.7H8.8v2.4h2.1V19h2.6z"
    />
  </svg>
);
const LinkedInIcon = (props: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" {...props}>
    <path
      fill="#0A66C2"
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    />
  </svg>
);

const contactInfo = [
  {
    icon: <MapPin size={32} />,
    title: "Address",
    desc: "DMC Holding Building, Ground/1st Floor, Lebu Mebrat, Addis Ababa, Ethiopia.",
  },
  {
    icon: <Phone size={32} />,
    title: "Phone",
    desc: "+251-902-69-33-69",
  },
  {
    icon: <Mail size={32} />,
    title: "Email",
    desc: "info@milkhoney.et",
  },
  {
    icon: <Clock size={32} />,
    title: "Hours",
    desc: "Mon - Fri: 8AM - 8PM | Sat: 9AM - 10PM | Sun: 9AM - 8PM",
  },
  {
    icon: <SimpleIcon icon={siTripadvisor} size={32} color="#34E0A1" />,
    title: "Tripadvisor",
    desc: (
      <a
        href="https://share.google/WM1ct2HlNkyj1vzkG"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-amber-400 transition-colors"
      >
        MILK & HONEY CAFE AND CATERING, Addis Ababa — Tripadvisor
      </a>
    ),
  },
];

const quickLinks = [
  { name: "Order Online", href: "/menu" },
  { name: "Our Menu", href: "/menu" },
  { name: "Gallery", href: "/gallery" },
  { name: "Locations", href: "/about" },
];

const testimonials = [
  { name: "Maria T.", text: "Best croissants in Addis Ababa! The flakiness is unmatched.", rating: 5 },
  { name: "James K.", text: "My go-to place for coffee in the city. Highly recommend.", rating: 5 },
  { name: "Abebe W.", text: "They delivered a birthday cake that was absolutely stunning!", rating: 5 },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("lebuMebrat");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  return (
    <main className="min-h-screen bg-[#FDFBF7] pt-20 pb-20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Have a question about our menu, want to place a wholesale order, or just want to say hello?
            We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-orange-50 p-8 md:p-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-amber-200 focus:border-amber-500 outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-amber-200 focus:border-amber-500 outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Phone (optional)</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-amber-200 focus:border-amber-500 outline-none transition-all"
                  placeholder="+251 9XX XXX XXX"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-4 border rounded-2xl focus:ring-2 focus:ring-amber-200 focus:border-amber-500 outline-none transition-all"
                  placeholder="Your message (catering, visit, wholesale, feedback...)"
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-amber-700 transition-all hover:scale-105 shadow-xl shadow-amber-200 flex items-center gap-2"
                >
                  <Send size={20} />
                  {isSubmitted ? "Sending..." : "Send Message"}
                </button>
                <button
                  type="button"
                  className="bg-gray-100 text-gray-600 px-8 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all"
                >
                  <MessageCircle size={20} /> Message
                </button>
              </div>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-8">
            {/* Contact Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              {contactInfo.map((item, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-[2rem] border border-orange-50 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-[2rem] border border-orange-50 p-8">
              <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
              <div className="grid grid-cols-2 gap-3">
                {quickLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="p-3 rounded-xl text-sm font-medium text-gray-600 hover:text-amber-600 hover:bg-amber-50 transition-all"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="bg-amber-50 rounded-[2rem] border border-orange-100 p-8">
              <h4 className="font-bold text-gray-900 mb-4">What Our Customers Say</h4>
              <div className="space-y-4">
                {testimonials.map((t, i) => (
                  <div key={i} className="bg-white rounded-xl p-4">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(t.rating)].map((_, j) => (
                        <Star key={j} size={16} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 italic">"{t.text}"</p>
                    <p className="text-sm font-bold text-gray-900 mt-2">{t.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Google Maps iframe + action buttons */}
        <div className="mt-12">
          <div
            className="w-full h-[380px] sm:h-[440px] rounded-3xl border-0 shadow-lg overflow-hidden"
            style={{
              aspectRatio: "16 / 9",
              background: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)",
            }}
          >
            <iframe
              title="Milk & Honey Location Map"
              src="https://www.google.com/maps?q=Milk+%26+Honey+Bakery+DMC+Holding+Building+Lebu+Mebrat+Addis+Ababa&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
            />
          </div>
          {/* Action buttons directly below the map */}
          <div className="mt-5 flex flex-wrap justify-center gap-4">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Milk+%26+Honey+Bakery+DMC+Holding+Building+Lebu+Mebrat+Addis+Ababa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-600 text-white font-semibold hover:bg-amber-700 transition-all shadow-md hover:shadow-lg"
            >
              <MapPin size={18} />
              Open in Google Maps
            </a>
            <a
              href="https://share.google/WM1ct2HlNkyj1vzkG"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-50 border border-amber-300 font-semibold hover:bg-amber-100 transition-all shadow-md hover:shadow-lg"
            >
              <SimpleIcon icon={siTripadvisor} size={20} />
              View on Tripadvisor
            </a>
          </div>
        </div>

        {/* Social */}
        <div className="text-center mt-12">
          <p className="text-gray-500 mb-6">Follow us on social media for daily updates</p>
          <div className="flex justify-center gap-6">
            {[
              { name: "Instagram", href: "https://www.instagram.com/milkandhoney.et?knvt=MTZnb210cG90b2gyZQ==", icon: <SimpleIcon icon={siInstagram} size={20} color="#FF3B70" /> },
              { name: "Facebook", href: "https://www.facebook.com/share/1HBrdTkzhc/", icon: <FacebookIcon size={20} color="#1877F2" /> },
              { name: "LinkedIn", href: "https://www.linkedin.com/company/milkandhoneyet/home/", icon: <LinkedInIcon size={20} color="#0A66C2" /> },
              { name: "Tripadvisor", href: "https://share.google/WM1ct2HlNkyj1vzkG", icon: <SimpleIcon icon={siTripadvisor} size={20} color="#34E0A1" /> },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="w-12 h-12 rounded-2xl bg-white border border-amber-100 flex items-center justify-center hover:bg-amber-50 hover:border-amber-300 transition-all hover:scale-110 shadow-sm"
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
