"use client";
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, ShoppingBag, MapPin, Phone, ChevronRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, openCheckout, isCheckoutOpen } = useCart();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
        { name: "Home", href: "/" },
        { name: "Menu", href: "/#handbook-menu" },
        { name: "Catering", href: "/catering" },
        { name: "Gallery", href: "/gallery" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
      ];

    const handleMenuLinkClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
      if (window.location.pathname === "/" && window.location.hash === "#handbook-menu") {
        e.preventDefault();
        window.dispatchEvent(new Event("open-handbook-menu"));
      }
    }, []);

    return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-amber-100" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0"
          >
            <Link href="/" className="flex items-center gap-2 group">
              {/* Honeycomb Badge */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-200">
                <span className="text-white font-extrabold text-lg">M&H</span>
              </div>
              <span className="text-xl font-bold text-gray-900 tracking-tight">
                <span className="text-amber-600">MILK & HONEY</span>
              </span>
            </Link>
          </motion.div>

          {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                      {navLinks.map((link, i) => (
                        <motion.div
                          key={link.name}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <Link
                            href={link.href}
                            className="px-4 py-2 rounded-xl text-gray-700 hover:text-amber-600 hover:bg-amber-50 transition-all relative group"
                            onClick={link.name === "Menu" ? handleMenuLinkClick : undefined}
                          >
                            {link.name}
                            <span className="absolute -bottom-1 left-3 w-0 h-0.5 bg-amber-600 transition-all group-hover:w-full" />
                          </Link>
                        </motion.div>
                      ))}
                    </div>

          {/* Right Side */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => router.push("/checkout")}
                        className="hidden md:flex items-center gap-2 bg-amber-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-amber-200 hover:bg-amber-700 transition-all hover:scale-105 whitespace-nowrap"
                      >
                        <ShoppingBag size={18} /> Order Now
                      </button>

            {/* Cart Button */}
            <button
              onClick={openCheckout}
              className="relative p-2.5 rounded-xl hover:bg-amber-50 transition-all"
              aria-label={`Open cart, ${cartCount()} items`}
            >
              <ShoppingBag size={24} className="text-gray-700" />
              {cartCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount()}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-700">
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="md:hidden bg-white border-b border-orange-100 overflow-hidden"
                >
                  <div className="px-4 py-4 space-y-2">
                    {navLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-3 text-xl font-semibold text-gray-800 hover:bg-gray-50 rounded-xl transition-all"
                      >
                        {link.name}
                      </Link>
                    ))}
                    <div className="pt-4 border-t border-gray-100 space-y-3">
                      <Link
                        href="/contact"
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-3 text-lg font-medium text-gray-700 flex items-center gap-2"
                      >
                        <Phone size={20} />
                        <span>+251-902-69-33-69</span>
                      </Link>
                      <button onClick={() => router.push("/checkout")} className="w-full bg-amber-600 text-white py-4 rounded-xl font-bold hover:bg-amber-700 transition-all">
                        Order Online
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
    </nav>
  );
};

export default Navbar;
