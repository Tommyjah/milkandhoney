"use client";
import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Star, MapPin, Clock, Award } from "lucide-react";
import Link from "next/link";

export default function SignatureCakeSpotlight() {
  const tastingNotes = [
    { note: "Acacia Honey Buttercream", desc: "Silky, floral, not cloying" },
    { note: "Vanilla Bean Sponge", desc: "48hr fermented, impossibly light" },
    { note: "Caramelized Honey Drizzle", desc: "Deep amber, crisp edges" },
    { note: "Edible Flower Garnish", desc: "Seasonal, local, beautiful" },
  ];

  const craftStory = [
    "Our flagship Honey Layer Cake began as a love letter to Ethiopia's liquid gold — the acacia honey harvested from the Rift Valley.",
    "Each layer is brushed with a honey-soaking syrup, then filled with a buttercream whipped for 20 minutes until it clouds.",
    "The signature drizzle? Honey caramelized to 160°C, poured in a single continuous motion — no two cakes are ever identical.",
    "This is celebration cake elevated to art. Ordered for weddings, anniversaries, and 'just because' Tuesdays alike.",
  ];

  return (
    <section className="py-28 bg-white" aria-labelledby="spotlight-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual Side - Asymmetric layout */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            {/* Main cake image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-amber-200/50 aspect-[3/4]">
              <img
                src="https://images.unsplash.com/photo-1625103709790-c95ce0198937?auto=format&fit=crop&q=80&w=1000"
                alt="Honey Layer Cake - vanilla sponge with acacia honey buttercream and caramelized honey drizzle"
                className="w-full h-full object-cover hover:scale-[1.01] transition-transform duration-1000"
              />
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-white/95 backdrop-blur p-5 rounded-2xl shadow-xl border border-amber-100"
            >
              <p className="text-3xl font-extrabold text-amber-600">★★★★★</p>
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Flagship Since 2018</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
              className="absolute -bottom-4 -left-4 bg-amber-600 text-white p-5 rounded-2xl shadow-xl"
            >
              <p className="text-2xl font-extrabold">450 ETB</p>
              <p className="text-sm font-semibold uppercase tracking-wide">Whole Cake (12 slices)</p>
            </motion.div>

            {/* Decorative accent */}
            <div className="absolute top-8 left-8 w-24 h-24 border-2 border-amber-200 rounded-full opacity-50" />
            <div className="absolute bottom-8 right-8 w-32 h-32 border-2 border-amber-200 rounded-full opacity-30" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
          >
            <span className="inline-block px-5 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-bold tracking-wide uppercase mb-6">
              <Sparkles size={16} className="inline-block mr-2" /> Signature Spotlight
            </span>

            <h2 id="spotlight-heading" className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              The <span className="text-amber-600">Honey Layer Cake</span>
            </h2>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Our most beloved creation. Vanilla sponge kissed with acacia honey syrup, layered with cloud-light honey buttercream,
              finished with a caramelized honey drizzle that crackles at first touch.
            </p>

            {/* Tasting Notes */}
            <div className="mb-10">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Star size={20} className="text-amber-600 fill-amber-600" /> Tasting Notes
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {tastingNotes.map((note, i) => (
                  <motion.div
                    key={note.note}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="bg-amber-50 rounded-2xl p-5 border border-amber-100"
                  >
                    <p className="font-bold text-gray-900 mb-1">{note.note}</p>
                    <p className="text-sm text-gray-600">{note.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Craft Story */}
            <div className="mb-10 space-y-3">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Award size={20} className="text-amber-600" /> The Craft Story
              </h3>
              {craftStory.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="text-gray-600 leading-relaxed text-base"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/menu?category=Cakes"
                className="bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-amber-200 hover:bg-amber-700 transition-all flex items-center justify-center gap-2"
              >
                Order This Cake
              </Link>
              <Link
                href="/catering"
                className="bg-white text-gray-800 border-2 border-amber-200 px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-amber-50 transition-colors"
              >
                Custom Celebration Cakes
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}