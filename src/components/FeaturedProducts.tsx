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
  { id: "hot-espresso", name: "Espresso", price: 50, image: "https://images.unsplash.com/photo-1647987766377-9b888a197369?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-americano", name: "Americano", price: 65, image: "https://images.unsplash.com/photo-1648038063007-85c70af2ce64?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-latte", name: "Latte", price: 75, image: "https://images.unsplash.com/photo-1624996370220-ff04d51d282d?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-cappuccino", name: "Cappuccino", price: 80, image: "https://images.unsplash.com/photo-1563311977-d285756282dc?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-mocha", name: "Mocha", price: 85, image: "https://images.unsplash.com/photo-1533651441215-d01c13c8c4ad?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-hotchoc", name: "Hot Chocolate", price: 60, image: "https://images.unsplash.com/photo-1700488629510-bf60790ff9fc?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-chai", name: "Chai Latte", price: 70, image: "https://images.unsplash.com/photo-1648236382411-ff84a05cd3ce?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },
  { id: "hot-macchiato", name: "Caramel Macchiato", price: 90, image: "https://images.unsplash.com/photo-1648236321851-977d5956c165?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks" },

  // Cold Drinks
  { id: "cold-icedlatte", name: "Iced Latte", price: 80, image: "https://images.unsplash.com/photo-1592083809134-edd367f82340?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-icedmacchiato", name: "Iced Caramel Macchiato", price: 95, image: "https://images.unsplash.com/photo-1575159249868-df58bf5e09ec?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-coldbrew", name: "Cold Brew", price: 75, image: "https://images.unsplash.com/photo-1649882453742-c93c481edb77?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-frappé", name: "Frappe", price: 90, image: "https://images.unsplash.com/photo-1622818426027-8909055faae8?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-milkshake", name: "Vanilla Milkshake", price: 85, image: "https://images.unsplash.com/photo-1547087283-aaab4f632675?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-strawberry", name: "Strawberry Smoothie", price: 70, image: "https://images.unsplash.com/photo-1631901009402-0b6891d8c2ed?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-mango", name: "Mango Smoothie", price: 75, image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },
  { id: "cold-orange", name: "Fresh Orange Juice", price: 50, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks" },

  // Pastries
  { id: "past-croissant", name: "Classic Croissant", price: 76, image: "https://images.unsplash.com/photo-1691480162735-9b91238080f6?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-pain-au-chocolat", name: "Pain au Chocolat", price: 85, image: "https://images.unsplash.com/photo-1681072368184-a5a906887cf2?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-almond", name: "Almond Croissant", price: 95, image: "https://images.unsplash.com/photo-1705856987588-1e6ae0b6061f?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-danish", name: "Cinnamon Danish", price: 120, image: "https://images.unsplash.com/photo-1623246087269-b8dcd05552c0?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-apple-danish", name: "Apple Danish", price: 130, image: "https://images.unsplash.com/photo-1575549595260-623d27ba5e44?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-chocolate-danish", name: "Chocolate Danish", price: 135, image: "https://images.unsplash.com/photo-1605090932359-cc0642272eeb?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-cinnamon-roll", name: "Cinnamon Roll", price: 150, image: "https://images.unsplash.com/photo-1609873539821-3b46e00a0313?auto=format&fit=crop&q=80&w=400", category: "Pastries" },
  { id: "past-eclair", name: "Vanilla Éclair", price: 110, image: "https://images.unsplash.com/photo-1513519683267-4ee6761728ac?auto=format&fit=crop&q=80&w=400", category: "Pastries" },

  // Cakes
  { id: "cake-tiramisu", name: "Tiramisu", price: 245, image: "https://images.unsplash.com/photo-1625103709790-c95ce0198937?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "cake-cheesecake", name: "New York Cheesecake", price: 280, image: "https://images.unsplash.com/photo-1693059740560-21151639561f?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "cake-chocolate", name: "Chocolate Fudge Cake", price: 220, image: "https://images.unsplash.com/photo-1693040743049-71cd4630ab5a?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "cake-red-velvet", name: "Red Velvet Cake", price: 250, image: "https://images.unsplash.com/photo-1706966371542-42c5c3267b99?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "cake-black-forest", name: "Black Forest Cake", price: 320, image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "cake-fruit", name: "Fruit Cake", price: 350, image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "cake-macaron", name: "Macaron Box (6pc)", price: 200, image: "https://images.unsplash.com/photo-1671223756763-abd0bee7d249?auto=format&fit=crop&q=80&w=400", category: "Cakes" },
  { id: "dessert-panna-cotta", name: "Panna Cotta", price: 140, image: "https://images.unsplash.com/photo-1602563388144-9a37442e6e42?auto=format&fit=crop&q=80&w=600", category: "Desserts" },
  { id: "dessert-brownie", name: "Chocolate Brownie", price: 120, image: "https://images.unsplash.com/photo-1732105094945-a22182f23169?auto=format&fit=crop&q=80&w=400", category: "Desserts" },
  { id: "dessert-cookies", name: "Cookie Jar", price: 180, image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&q=80&w=400", category: "Desserts" },

  // Breads
  { id: "bread-sourdough", name: "Artisan Sourdough", price: 120, image: "https://images.unsplash.com/photo-1753012247961-feb139675068?auto=format&fit=crop&q=80&w=400", category: "Breads" },
  { id: "bread-wholewheat", name: "Whole Wheat Bread", price: 90, image: "https://images.unsplash.com/photo-1505575156881-dd15ae275636?auto=format&fit=crop&q=80&w=400", category: "Breads" },
  { id: "bread-brioche", name: "Butter Brioche", price: 110, image: "https://images.unsplash.com/photo-1620921568790-c1cf8984624c?auto=format&fit=crop&q=80&w=400", category: "Breads" },
  { id: "bread-focaccia", name: "Focaccia", price: 85, image: "https://images.unsplash.com/photo-1599940778173-e276d4acb2bb?auto=format&fit=crop&q=80&w=400", category: "Breads" },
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
