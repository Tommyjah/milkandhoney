"use client";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Star } from "lucide-react";

// Social media icons as inline SVGs
const InstagramIcon = (props: any) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.163c3.266 0 3.641.015 4.85.07 1.113.05 1.89.217 2.437.465.535.24.97.507 1.313.83.32.3.55.63.72.995.153.35.25.74.25.995 0 .255-.098.475-.293.64-.178.17-.41.26-.65.26H12.45a3.33 3.33 0 0 1-2.48-1.09v-6.45a3.33 3.33 0 0 1-2.48-1.09 3.33 3.33 0 0 1-2.48-1.09v-6.45A3.33 3.33 0 0 1 9.55 2.163H2.45a.49.49 0 0 1 0-.98h.03c-.58 0-1.05.5-1.05 1.11v6.04A3.33 3.33 0 0 1 3.55 6.26h.02a3.33 3.33 0 0 1-2.48 1.09v6.45a3.33 3.33 0 0 1-2.48 1.09 3.33 3.33 0 0 1-2.48 1.09H2.45a.49.49 0 0 1 0 .98h.03c-.24 0-.44.18-.44.43 0 .29.14.54.39.67.22.12.47.19.72.19.43 0 .72-.1.91-.26.19-.15.3-.34.35-.55zm-2.29 6.56c.83 0 1.41-.2 1.73-.46.26-.21.39-.46.39-.73 0-.33-.13-.62-.39-1.08-.26-.51-.71-.86-1.31-.86-.58 0-.95.24-1.22.64-.25.38-.38.81-.38 1.22 0 .33.09.63.27.85.16.21.37.31.6.31h.01c.23 0 .42-.1.54-.28.13-.19.2-1.09.21-2.09h-.42c.32 1.88 1.78 3.18 3.75 3.18 2.66 0 3.12-.84 3.75-2.11h.01a2.67 2.67 0 0 1 .63-1.08c0-.44-.13-.86-.39-1.15-.25-.29-.66-.44-1.15-.44-1.47 0-2.5.79-2.5 2.4 0 .88.48 1.46 1.17 1.78.68.33 1.33.49 1.95.49h.01c.24 0 .44-.07.58-.22.12-.14.19-.4.19-.75 0-.16-.03-.36-.19-.67-.17-.3-.43-.75-.74-1.3z"/>
  </svg>
);
const FacebookIcon = (props: any) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
const LinkedInIcon = (props: any) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const TwitterIcon = (props: any) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-1.444 2.337c-.126.205-.33.29-.525.201-.306-.146-.68-.234-1.172-.234-.655 0-1.052.226-1.33 1.03-.289.803-.209 1.657.026 2.04 1.036.212 2.02.688 2.33 1.516l1.221-1.221c-.662-1.616-1.636-2.807-2.887-3.341zM4.83 9.331c0-.793.36-1.335.92-1.335.48 0 .79.32.909.736l1.022-1.022c-.265-.34-.794-.489-1.305-.489-.696 0-1.189.27-1.584.741l-1.022 1.022c.31.365.76.69 1.38.69 1.06 0 1.74-.66 1.74-1.62 0-.96-.68-1.663-1.74-1.663l-1.022-1.022c.34-.36.608-.8.69-1.32zm-1.218 3.042c-.539 0-.86-.395-.86-.904s.321-.904.86-.904.86.395.86.904-.319.904-.86.904zM12.002 4.5c0 .338.023.506.07.72.048.22.157.42.32.565.22.218.303.586.303.859 0 .267-.07.487-.21.652-.14.165-.34.247-.56.247-.193 0-.365-.075-.496-.225l-1.153 1.152c.237.32.566.55 1.05.55.522 0 .933-.31 1.067-.77l.977 2.914c-.237.165-.44.34-.588.55-.18.24-.27.51-.27.802 0 .363.115.653.318.86.18.18.4.271.663.271.255 0 .482-.105.643-.335l1.564-1.563z"/>
  </svg>
);
const TikTokIcon = (props: any) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.03c.56 0 1.04.09 1.46.23.9.31 1.64.79 2.11 1.46.44.63.69 1.3.79 2.04v.1c-.01.31-.05.62-.12.92-.1.46-.25.88-.45 1.26-.42.98-1.06 1.78-1.86 2.28-.68.43-1.45.73-2.25.83-.76.09-1.48.27-2.12.53-.55.24-.9.53-1.15.84-.06.08-.1.16-.13.25h-.01c.01.01.03.03.05.04.54.42 1.18.72 1.89.87.56.13 1.13.2 1.71.2.79 0 1.39-.26 1.73-.71.11-.13.2-.28.27-.45.01-.06.02-.12.01-.18v-.02c-.03.14-.05.28-.05.43 0 .15.02.29.07.42.06.15.17.32.34.5.23.24.56.46 1.02.65.56.24 1.07.35 1.25.36.01 0 1.78 0 3.89-.01.24.02.48.06.72.13.79.21 1.57.52 2.34.92.18.1.37.2.55.32.36.25.73.55 1.08.91.35.36.65.79.87 1.27.16.35.25.72.25.11.05-1.44-.77-2.71-2.24-3.25-.4-.1-1.09-.11-1.56-.07-.52.04-.98.24-1.3.61-.33.38-.49.85-.46 1.39.02.2.05.42.11.64.15.53.32 1.07.52 1.61.36.93.93 1.76 1.56 2.42.59.6 1.3 1.05 2.14 1.3 1.07.33 2.14.39 3.16.22.45-.06.86-.19 1.23-.43.18-.11.34-.24.46-.39v.02h.01c.12-.11.25-.2.39-.29.88-.56 1.64-1.31 2.15-2.2.1-.19.18-.41.17-.64V3.1c.02-.06-.01-.13-.07-.14z"/>
  </svg>
);

const contactInfo = [
  {
    icon: <MapPin size={32} className="text-amber-600" />,
    title: "Address",
    desc: "DMC Holding Building, Ground/1st Floor, Lebu Mebrat, Addis Ababa, Ethiopia.",
  },
  {
    icon: <Phone size={32} className="text-amber-600" />,
    title: "Phone",
    desc: "+251-902-69-33-69",
  },
  {
    icon: <Mail size={32} className="text-amber-600" />,
    title: "Email",
    desc: "info@milkhoney.et",
  },
  {
    icon: <Clock size={32} className="text-amber-600" />,
    title: "Hours",
    desc: "Mon - Fri: 8AM - 8PM | Sat: 9AM - 10PM | Sun: 9AM - 8PM",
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

        {/* Map Placeholder */}
        <div className="mt-12 bg-gray-200 rounded-[2.5rem] h-[400px] flex items-center justify-center">
          <div className="text-center">
            <MapPin size={48} className="text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">Our Location Map</p>
            <p className="text-gray-400 text-sm">DMC Holding Building, Lebu Mebrat, Addis Ababa</p>
          </div>
        </div>

        {/* Social */}
        <div className="text-center mt-12">
          <p className="text-gray-500 mb-6">Follow us on social media for daily updates</p>
          <div className="flex justify-center gap-6">
            {[
              { name: "Instagram", href: "#", icon: <InstagramIcon size={20} /> },
              { name: "Facebook", href: "#", icon: <FacebookIcon size={20} /> },
              { name: "Twitter", href: "#", icon: <TwitterIcon size={20} /> },
              { name: "TikTok", href: "#", icon: <TikTokIcon size={20} /> },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="w-12 h-12 rounded-2xl bg-white border border-amber-100 flex items-center justify-center text-amber-600 hover:bg-amber-50 hover:border-amber-300 transition-all hover:scale-110 shadow-sm"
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
