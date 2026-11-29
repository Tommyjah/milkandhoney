"use client";
import React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: "Hot Drinks" | "Cold Drinks" | "Pastries" | "Cakes" | "Desserts" | "Breads";
  desc?: string;
  badge?: string;
}

// 8 Flagship items - one hero per category + specialties
const featuredProducts: Product[] = [
  // Drinks - 2 items
  { 
    id: "hot-latte", 
    name: "Signature Latte", 
    price: 75, 
    image: "https://images.unsplash.com/photo-1624996370220-ff04d51d282d?auto=format&fit=crop&q=80&w=600", 
    category: "Hot Drinks",
    desc: "Ethiopian Yirgacheffe espresso, silky steamed milk, honey drizzle",
    badge: "Best Seller"
  },
  { 
    id: "cold-icedmacchiato", 
    name: "Strawberry Smoothie", 
    price: 95, 
    image: "https://images.unsplash.com/photo-1575159249868-df58bf5e09ec?auto=format&fit=crop&q=80&w=600", 
    category: "Cold Drinks",
    desc: "Cold brew, vanilla, caramel, local honey swirl",
    badge: "Signature"
  },
  
  // Pastries - 2 items
  { 
    id: "past-almond", 
    name: "Almond Croissant", 
    price: 95, 
    image: "https://images.unsplash.com/photo-1705856987588-1e6ae0b6061f?auto=format&fit=crop&q=80&w=600", 
    category: "Pastries",
    desc: "Buttery layers, almond frangipane, toasted flaked almonds",
    badge: "Artisan"
  },
  { 
    id: "past-cinnamon-roll", 
    name: "Chocolate Glazed Doughnut", 
    price: 150, 
    image: "https://images.unsplash.com/photo-1609873539821-3b46e00a0313?auto=format&fit=crop&q=80&w=600", 
    category: "Pastries",
    desc: "Soft dough, Ceylon cinnamon, cream cheese frosting, honey glaze",
    badge: "Warm & Fresh"
  },
  
  // Cakes - 2 items
  { 
    id: "cake-honey-layer", 
    name: "Honey Layer Cake", 
    price: 450, 
    image: "https://images.unsplash.com/photo-1625103709790-c95ce0198937?auto=format&fit=crop&q=80&w=600", 
    category: "Cakes",
    desc: "Vanilla sponge, acacia honey buttercream, caramelized honey drizzle, edible flowers",
    badge: "Flagship"
  },
  { 
    id: "cake-cheesecake", 
    name: "Ethiopian Honey Cheesecake", 
    price: 380, 
    image: "https://images.unsplash.com/photo-1693059740560-21151639561f?auto=format&fit=crop&q=80&w=600", 
    category: "Cakes",
    desc: "Cream cheese, tej-infused honey, graham crust, berry compote",
    badge: "Local Twist"
  },
  
  // Breads - 2 items
  { 
    id: "bread-sourdough", 
    name: "Artisan Sourdough", 
    price: 120, 
    image: "https://images.unsplash.com/photo-1753012247961-feb139675068?auto=format&fit=crop&q=80&w=600", 
    category: "Breads",
    desc: "48hr fermented, wild yeast, crisp crust, open crumb",
    badge: "Daily Bake"
  },
  { 
    id: "bread-brioche", 
    name: "Honey Butter Brioche", 
    price: 110, 
    image: "https://images.unsplash.com/photo-1620921568790-c1cf8984624c?auto=format&fit=crop&q=80&w=600", 
    category: "Breads",
    desc: "Enriched dough, Ethiopian honey, cultured butter, golden crown",
    badge: "Morning Favorite"
  },
];

export default function FeaturedProducts() {
  const { addToCart } = useCart();

  return (
    <section className="py-24 bg-white" aria-labelledby="featured-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              id="featured-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              Curated Signature Favorites
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-500 text-lg max-w-xl"
            >
              Hand-selected flagship items across every category — our most loved creations.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-amber-600 font-bold flex items-center gap-2 group hover:text-amber-700 transition-colors"
          >
            <Link href="/menu" className="flex items-center gap-2">
              View Full Menu <span className="w-10 h-10 rounded-full border border-amber-100 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-all">→</span>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-gray-100 mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-amber-600 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
                    {product.badge}
                  </span>
                )}
                <button
                  onClick={() => addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1,
                    category: product.category,
                  })}
                  className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-2xl shadow-xl flex items-center justify-center text-amber-600 opacity-0 transform translate-y-4 transition-all group-hover:opacity-100 group-hover:translate-y-0 hover:bg-amber-600 hover:text-white"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <Plus size={24} />
                </button>
              </div>
              {product.desc && (
                <p className="text-sm text-gray-500 mb-2 line-clamp-2">{product.desc}</p>
              )}
              <h3 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
              <p className="text-amber-600 font-bold text-lg">{product.price} ETB</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-amber-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-amber-200 hover:bg-amber-700 transition-all hover:scale-105"
          >
            <Link href="/menu" className="block">View Full Product Catalog →</Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
