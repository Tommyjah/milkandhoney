"use client";
import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ChevronRight } from "lucide-react";

// Social media icons as inline SVGs
const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg className={`w-5 h-5 ${props.className || ""}`} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.163c3.266 0 3.641.015 4.85.07 1.113.05 1.89.217 2.437.465.535.24.97.507 1.313.83.32.3.55.63.72.995.153.35.25.74.25.995 0 .255-.098.475-.293.64-.178.17-.41.26-.65.26H12.45a3.33 3.33 0 0 1-2.48-1.09v-6.45a3.33 3.33 0 0 1-2.48-1.09 3.33 3.33 0 0 1-2.48-1.09v-6.45A3.33 3.33 0 0 1 9.55 2.163H2.45a.49.49 0 0 1 0-.98h.03c-.58 0-1.05.5-1.05 1.11v6.04A3.33 3.33 0 0 1 3.55 6.26h.02a3.33 3.33 0 0 1-2.48 1.09v6.45a3.33 3.33 0 0 1-2.48 1.09 3.33 3.33 0 0 1-2.48 1.09H2.45a.49.49 0 0 1 0 .98h.03c-.24 0-.44.18-.44.43 0 .29.14.54.39.67.22.12.47.19.72.19.43 0 .72-.1.91-.26.19-.15.3-.34.35-.55zm-2.29 6.56c.83 0 1.41-.2 1.73-.46.26-.21.39-.46.39-.73 0-.33-.13-.62-.39-1.08-.26-.51-.71-.86-1.31-.86-.58 0-.95.24-1.22.64-.25.38-.38.81-.38 1.22 0 .33.09.63.27.85.16.21.37.31.6.31h.01c.23 0 .42-.1.54-.28.13-.19.2-1.09.21-2.09h-.42c.32 1.88 1.78 3.18 3.75 3.18 2.66 0 3.12-.84 3.75-2.11h.01a2.67 2.67 0 0 1 .63-1.08c0-.44-.13-.86-.39-1.15-.25-.29-.66-.44-1.15-.44-1.47 0-2.5.79-2.5 2.4 0 .88.48 1.46 1.17 1.78.68.33 1.33.49 1.95.49h.01c.24 0 .44-.07.58-.22.12-.14.19-.4.19-.75 0-.16-.03-.36-.19-.67-.17-.3-.43-.75-.74-1.3z"/>
  </svg>
);
const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg className={`w-5 h-5 ${props.className || ""}`} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg className={`w-5 h-5 ${props.className || ""}`} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-1.444 2.337c-.126.205-.33.29-.525.201-.306-.146-.68-.234-1.172-.234-.655 0-1.052.226-1.33 1.03-.289.803-.209 1.657.026 2.04 1.036.212 2.02.688 2.33 1.516l1.221-1.221c-.662-1.616-1.636-2.807-2.887-3.341zM4.83 9.331c0-.793.36-1.335.92-1.335.48 0 .79.32.909.736l1.022-1.022c-.265-.34-.794-.489-1.305-.489-.696 0-1.189.27-1.584.741l-1.022 1.022c.31.365.76.69 1.38.69 1.06 0 1.74-.66 1.74-1.62 0-.96-.68-1.663-1.74-1.663l-1.022-1.022c.34-.36.608-.8.69-1.32zm-1.218 3.042c-.539 0-.86-.395-.86-.904s.321-.904.86-.904.86.395.86.904-.319.904-.86.904zM12.002 4.5c0 .338.023.506.07.72.048.22.157.42.32.565.22.218.303.586.303.859 0 .267-.07.487-.21.652-.14.165-.34.247-.56.247-.193 0-.365-.075-.496-.225l-1.153 1.152c.237.32.566.55 1.05.55.522 0 .933-.31 1.067-.77l.977 2.914c-.237.165-.44.34-.588.55-.18.24-.27.51-.27.802 0 .363.115.653.318.86.18.18.4.271.663.271.255 0 .482-.105.643-.335l1.564-1.563z"/>
  </svg>
);
const LinkedInIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg className={`w-5 h-5 ${props.className || ""}`} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export default function Footer() {
  const socialLinks = [
    { name: "Instagram", href: "#", icon: <InstagramIcon className="w-5 h-5" /> },
    { name: "Facebook", href: "#", icon: <FacebookIcon className="w-5 h-5" /> },
    { name: "Twitter", href: "#", icon: <TwitterIcon className="w-5 h-5" /> },
    { name: "LinkedIn", href: "#", icon: <LinkedInIcon className="w-5 h-5" /> },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Catering", href: "/catering" },
    { name: "Gallery", href: "/gallery" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="bg-[#1a1a1a] text-white pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-6 text-amber-400 flex items-center gap-2">
              <img
                src="/images/logo/milk-and-honey-logo.png"
                alt="Milk & Honey Logo"
                className="h-14 w-auto object-contain rounded-lg bg-white/95 p-1.5"
              />
              MILK & HONEY
            </h2>
            <p className="text-gray-400 leading-relaxed max-w-xs mb-8">
              Artisanal bakery and café in the heart of Addis Ababa.
              Freshly baked every morning with love and passion.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all text-gray-400"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block py-2 px-2 rounded-lg text-gray-400 hover:text-amber-400 transition-all hover:bg-gray-800 flex items-center gap-2"
                  >
                    <ChevronRight size={14} className="text-amber-600" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 text-lg">Contact Info</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-amber-400 shrink-0 mt-0.5" />
                <span>DMC Holding Building, Lebu Mebrat<br />Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-amber-400 shrink-0" />
                <a href="tel:+251902693369" className="hover:text-amber-400 transition-colors">+251-902-69-33-69</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-amber-400 shrink-0" />
                <a href="mailto:info@milkhoney.et" className="hover:text-amber-400 transition-colors">info@milkhoney.et</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-amber-400 shrink-0" />
                <span>Mon-Fri: 8AM - 8PM | Sat-Sun: 9AM - 8PM</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-6 text-lg">Hours</h3>
            <div className="space-y-4 text-gray-400">
              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span className="font-medium text-amber-400">8:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="font-medium text-amber-400">9:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="font-medium text-amber-400">9:00 AM - 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Milk and Honey Pastry & Bakery. Addis Ababa, Ethiopia.
          </p>
          <div className="flex gap-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}