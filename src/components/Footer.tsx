"use client";
import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ChevronRight } from "lucide-react";
import { siInstagram, siTripadvisor } from "simple-icons";
import SimpleIcon from "@/components/SimpleIcon";
import { BRANCHES } from "@/lib/branches";

// Social brand icons
const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg className={`w-5 h-5 ${props.className || ""}`} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
const LinkedInIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg className={`w-5 h-5 ${props.className || ""}`} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export default function Footer() {
  const socialLinks = [
    { name: "Instagram", href: "https://www.instagram.com/milkandhoney.et", icon: <SimpleIcon icon={siInstagram} className="w-5 h-5" color="#FF3B70" /> },
    { name: "Facebook", href: "https://www.facebook.com/milkandhoney", icon: <FacebookIcon className="w-5 h-5" color="#1877F2" /> },
    { name: "Tripadvisor", href: "https://share.google/WM1ct2HlNkyj1vzkG", icon: <SimpleIcon icon={siTripadvisor} className="w-5 h-5" color="#34E0A1" /> },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/milkandhoneyet/home", icon: <LinkedInIcon className="w-5 h-5" color="#0A66C2" /> },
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
                  className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all"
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
                <span>
                  {BRANCHES.lebuMebrat.address}<br />
                  {BRANCHES.summit.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-amber-400 shrink-0" />
                <a href="tel:+251****3369" className="hover:text-amber-400 transition-colors">+251-902-69-33-69</a>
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
