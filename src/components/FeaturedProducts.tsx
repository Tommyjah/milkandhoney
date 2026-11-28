"use client";
import React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: "Hot Drinks" | "Cold Drinks" | "Pastries" | "Cakes" | "Desserts" | "Breads";
}

const products: Product[] = [
  // Hot Drinks
  { id: "hot-espresso", name: "Espresso", price: 50, image: "https://images.unsplash.com/photo-1510591504578-4aac0779cd10?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-americano", name: "Americano", price: 65, image: "https://images.unsplash.com/photo-1572442388513-9b18b9hawk?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-latte", name: "Latte", price: 75, image: "https://images.unsplash.com/photo-1512582875111-e0c198e2f5b2?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-cappuccino", name: "Cappuccino", price: 80, image: "https://images.unsplash.com/photo-1511285525531-434f7125225c?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-mocha", name: "Mocha", price: 85, image: "https://images.unsplash.com/photo-1512315037489-e6dc6f10e3c0?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-hotchoc", name: "Hot Chocolate", price: 60, image: "https://images.unsplash.com/photo-1572443580863-cc327e694b5d?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-chai", name: "Chai Latte", price: 70, image: "https://images.unsplash.com/photo-1626082927044-3b81fa838c4a?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-macchiato", name: "Caramel Macchiato", price: 90, image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },

  // Cold Drinks
  { id: "cold-icedlatte", name: "Iced Latte", price: 80, image: "https://images.unsplash.com/photo-1622685183824-5a5b5d4f1f4e?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-icedmacchiato", name: "Iced Caramel Macchiato", price: 95, image: "https://images.unsplash.com/photo-1517248135467-4c7edcad3296?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-coldbrew", name: "Cold Brew", price: 75, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-frappé", name: "Frappe", price: 90, image: "https://images.unsplash.com/photo-1565299585323-78ecdb907e55?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-milkshake", name: "Vanilla Milkshake", price: 85, image: "https://images.unsplash.com/photo-1565299624786-5293732fre?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-strawberry", name: "Strawberry Smoothie", price: 70, image: "https://images.unsplash.com/photo-1590502073095-3f83e3ae9207?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-mango", name: "Mango Smoothie", price: 75, image: "https://images.unsplash.com/photo-1590502073095-3f83e3ae9207?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-orange", name: "Fresh Orange Juice", price: 50, image: "https://images.unsplash.com/photo-1501431178-50f960a47f52?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },

  // Pastries
  { id: "past-croissant", name: "Classic Croissant", price: 76, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-pain-au-chocolat", name: "Pain au Chocolat", price: 85, image: "https://images.unsplash.com/photo-1514211777158-e418181d47a1?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-almond", name: "Almond Croissant", price: 95, image: "https://images.unsplash.com/photo-1514211777158-e418181d47a1?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-danish", name: "Cinnamon Danish", price: 120, image: "https://images.unsplash.com/photo-1623118600239-9a38f1a8e2d0?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-apple-danish", name: "Apple Danish", price: 130, image: "https://images.unsplash.com/photo-1620916566398-39f487268c2d?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-chocolate-danish", name: "Chocolate Danish", price: 135, image: "https://images.unsplash.com/photo-1604176573404-248e944a1e49?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-cinnamon-roll", name: "Cinnamon Roll", price: 150, image: "https://images.unsplash.com/photo-1611162617215-401b3c1d0b6d?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-eclair", name: "Vanilla Éclair", price: 110, image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=400", category: "Pastries" },

  // Cakes
  { id: "cake-tiramisu", name: "Tiramisu", price: 245, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "cake-cheesecake", name: "New York Cheesecake", price: 280, image: "https://images.unsplash.com/photo-1551504760-04cater?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "cake-chocolate", name: "Chocolate Fudge Cake", price: 220, image: "https://images.unsplash.com/photo-1512582875111-e0c198e2f5b2?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "cake-red-velvet", name: "Red Velvet Cake", price: 250, image: "https://images.unsplash.com/photo-1514362503083-03060dd3cc7e?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "cake-black-forest", name: "Black Forest Cake", price: 320, image: "https://images.unsplash.com/photo-1533779183027-5062a6c84wings?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "cake-fruit", name: "Fruit Cake", price: 350, image: "https://images.unsplash.com/photo-1533779183027-5062a6c84wings", category: "Cakes" },
  { id: "cake-macaron", name: "Macaron Box (6pc)", price: 200, image: "https://images.unsplash.com/photo-1565299585308-73a76fd8e912?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "dessert-panna-cotta", name: "Panna Cotta", price: 140, image: "https://images.unsplash.com/photo-1551171211-389e31ac4e6e?auto=format&fit=crop&q=80&w=400", category: "Desserts" },
  { id: "dessert-brownie", name: "Chocolate Brownie", price: 120, image: "https://images.unsplash.com/photo-1551171211-389e31ac4e6e?auto=format&fit=crop&q=80&w=400", category: "Desserts" },
  { id: "dessert-cookies", name: "Cookie Jar", price: 180, image: "https://images.unsplash.com/photo-1612518226951-afabea5496f0?auto=format&fit=crop&q=80&w=400", category: "Desserts" },

  // Breads
  { id: "bread-sourdough", name: "Artisan Sourdough", price: 120, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400", category: "Breads" },
  { id: "bread-wholewheat", name: "Whole Wheat Bread", price: 90, image: "https://images.unsplash.com/photo-1509367658616-9026f2f40470?auto=format&fit=crop&q=80&w=400", category: "Breads" },
  { id: "bread-brioche", name: "Butter Brioche", price: 110, image: "https://images.unsplash.com/photo-1488459585391-6b50b4920efc?auto=format&fit=crop&q=80&w=400", category: "Breads" },
  { id: "bread-focaccia", name: "Focaccia", price: 85, image: "https://images.unsplash.com/photo-1509367658616-9026f2f40470?auto=format&fit=crop&q=80&w=400", category: "Breads" },
];

export default function FeaturedProducts() {
  const { addToCart } = useCart();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Selection</h2>
            <p className="text-gray-500 text-lg max-w-xl">
              Hand-picked goodies, freshly baked and locally sourced. Freshly prepared every single morning.
            </p>
          </div>
          <button className="text-amber-600 font-bold flex items-center gap-2 group">
            View Full Menu <span className="w-10 h-10 rounded-full border border-amber-100 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-all">→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: (i / products.length) * 0.3 }}
              className="group"
            >
              <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-gray-100 mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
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
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur shadow-sm rounded-full text-xs font-bold uppercase tracking-wider text-amber-800">
                    {product.category}
                  </span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
              <p className="text-amber-600 font-bold text-lg">{product.price} ETB</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="bg-amber-600 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-amber-200 hover:bg-amber-700 transition-all hover:scale-105">
            View Full Product Catalog
          </button>
        </div>
      </div>
    </section>
  );
}
