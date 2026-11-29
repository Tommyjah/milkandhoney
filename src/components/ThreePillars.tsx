"use client";
import React from "react";
import { motion } from "framer-motion";
import { Wheat, Coffee, Utensils, Sparkles } from "lucide-react";
import Link from "next/link";

interface Pillar {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  href: string;
  cta: string;
  highlights: string[];
  color: string;
  bgColor: string;
}

const pillars: Pillar[] = [
  {
    id: "bakery",
    title: "Artisan Bakery & Viennoiserie",
    description: "Heritage grains, 48-hour fermentation, and Ethiopian honey transform classic European techniques into something distinctly ours.",
    icon: <Wheat size={32} className="text-amber-600" />,
    image: "https://images.unsplash.com/photo-1691480162735-9b91238080f6?auto=format&fit=crop&q=80&w=800",
    href: "/menu?category=Pastries",
    cta: "Explore Pastries",
    highlights: ["Wild-yeast sourdough", "Laminated viennoiserie", "Daily fresh from 5AM"],
    color: "text-amber-700",
    bgColor: "bg-amber-50 border-amber-100",
  },
  {
    id: "cafe",
    title: "Specialty Coffee & All-Day Café",
    description: "Ethiopian Yirgacheffe, Sidamo, and Guji beans — roasted weekly, brewed with precision. Your daily ritual, elevated.",
    icon: <Coffee size={32} className="text-amber-600" />,
    image: "https://images.unsplash.com/photo-1624996370220-ff04d51d282d?auto=format&fit=crop&q=80&w=800",
    href: "/menu?category=Hot%20Drinks",
    cta: "View Coffee Menu",
    highlights: ["Single-origin Ethiopian beans", "Precision pour-over & espresso", "Honey-infused signatures"],
    color: "text-amber-700",
    bgColor: "bg-amber-50 border-amber-100",
  },
  {
    id: "catering",
    title: "Bespoke Event & Corporate Catering",
    description: "From boardroom coffee breaks to 500-guest weddings. Custom menus, flawless execution, and the same artisan quality at any scale.",
    icon: <Utensils size={32} className="text-amber-600" />,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800",
    href: "/catering",
    cta: "Request a Quote",
    highlights: ["Corporate & private events", "Custom menu design", "Full service & delivery"],
    color: "text-amber-700",
    bgColor: "bg-amber-50 border-amber-100",
  },
];

export default function ThreePillars() {
  return (
    <section className="py-28 bg-[#FDFBF7]" aria-labelledby="pillars-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-bold tracking-wide uppercase mb-6">
            <Sparkles size={16} className="inline-block mr-2" /> Crafted for Every Table
          </span>
          <h2 id="pillars-heading" className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
            Three Pillars, <span className="text-amber-600">One Standard</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every experience at Milk & Honey flows from the same commitment: exceptional ingredients, artisan craft, and warm Ethiopian hospitality.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className={`group relative rounded-3xl overflow-hidden border ${pillar.bgColor} bg-white hover:shadow-2xl hover:shadow-amber-100/50 transition-all duration-500`}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
                <div className="absolute top-6 left-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/90 backdrop-blur flex items-center justify-center shadow-lg">
                    {pillar.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{pillar.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{pillar.description}</p>

                {/* Highlights */}
                <ul className="space-y-3 mb-8" role="list">
                  {pillar.highlights.map((highlight, hi) => (
                    <li key={hi} className="flex items-center gap-3 text-gray-700">
                      <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <Sparkles size={14} className="text-amber-600" />
                      </span>
                      <span className="text-sm font-medium">{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={pillar.href}
                  className="inline-flex items-center gap-2 font-bold text-amber-600 hover:text-amber-700 transition-colors group"
                >
                  {pillar.cta}
                  <span className="w-8 h-8 rounded-full border border-amber-200 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600 transition-all">
                    →
                  </span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}