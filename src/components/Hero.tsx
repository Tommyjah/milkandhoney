"use client";
import React, { useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Play, Star } from "lucide-react";
import Link from "next/link";
import { useRef, type RefObject } from "react";
import { useRouter } from "next/navigation";

const Hero = () => {
  const handbookRef = useRef<HTMLAnchorElement>(null) as RefObject<HTMLAnchorElement>;
  const router = useRouter();

  const scrollToHandbook = useCallback((e?: React.MouseEvent) => {
      if (e) e.preventDefault();
      const section = document.getElementById("handbook-menu");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        window.dispatchEvent(new Event("open-handbook-menu"));
      } else {
        router.push("/#handbook-menu");
      }
    }, [router]);

  return (
    <div className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden bg-[#FDFBF7]">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[900px] h-[900px] bg-amber-50 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-orange-50 rounded-full blur-3xl opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-100 rounded-full blur-2xl opacity-30" />

      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 border-t-2 border-b-2 border-amber-600 rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 border-l-2 border-r-2 border-amber-600 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-700 text-sm font-bold tracking-wide uppercase mb-6"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
                Artisanal Bakery & Café
              </span>
            </motion.span>

            <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              Sweetening Your <br />
              <span className="text-amber-600">Daily Rituals.</span>
            </h1>

            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
              Experience the perfect blend of organic honey, fresh milk, and artisanal craft.
              From our ovens to your heart, every bite tells a story.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#handbook-menu"
                className="bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-amber-200 hover:bg-amber-700 transition-all flex items-center justify-center gap-2 relative z-20 cursor-pointer"
                ref={handbookRef}
                aria-label="Explore the café handbook — Hot Drinks, Cold Drinks, Pastries, Cakes & Desserts, and Breads"
                onClick={scrollToHandbook}
              >
                Explore Menu <ChevronRight size={20} />
              </Link>
              <Link
                href="/about"
                className="bg-white text-gray-800 border-2 border-gray-100 px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
              >
                <Play size={18} className="fill-current" />
                Our Story
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex items-center gap-8">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-14 h-14 rounded-full border-4 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Customer" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-3xl font-bold text-amber-600 flex items-center gap-2">
                  <Star size={28} className="fill-amber-600" />
                  4.9 <span className="text-lg font-semibold text-gray-600">(2.4k+)</span>
                </p>
                <p className="text-gray-500 font-medium">Happy Customers</p>
                <p className="text-gray-400 text-sm mt-1">Rated 4.9/5 by 2,400+ happy customers</p>
              </div>
            </div>
          </motion.div>

          {/* Image with Floating Elements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-amber-200/50">
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800"
                alt="Fresh Bread"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating rating badge */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 z-20 bg-white p-6 rounded-3xl shadow-xl border border-amber-50"
            >
              <p className="text-4xl font-extrabold text-amber-600">4.9 ★</p>
              <p className="text-sm text-gray-500 font-semibold uppercase">Rating</p>
            </motion.div>

            {/* Floating organic badge */}
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-3xl shadow-xl border border-amber-50"
            >
              <p className="text-2xl font-bold text-gray-900">100% Organic</p>
              <p className="text-sm text-amber-600 font-semibold uppercase">Ingredients</p>
            </motion.div>

            {/* Floating baking badge */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -right-6 z-20 bg-white p-6 rounded-3xl shadow-xl border border-amber-50"
            >
              <p className="text-2xl font-bold text-gray-900">24h</p>
              <p className="text-sm text-amber-600 font-semibold uppercase">Bake Time</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
