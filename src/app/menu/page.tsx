"use client";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Plus } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: "Hot Drinks" | "Cold Drinks" | "Pastries" | "Cakes" | "Desserts" | "Breads";
  desc: string;
}

const menuData: MenuItem[] = [
  { id: "hot-espresso", name: "Espresso", price: 50, image: "https://images.unsplash.com/photo-1647987766377-9b888a197369?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks", desc: "Rich and bold shot of pure espresso" },
  { id: "hot-americano", name: "Americano", price: 65, image: "https://images.unsplash.com/photo-1648038063007-85c70af2ce64?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks", desc: "Espresso with hot water, smooth and bold" },
  { id: "hot-latte", name: "Latte", price: 75, image: "https://images.unsplash.com/photo-1624996370220-ff04d51d282d?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks", desc: "Silky steamed milk with a light espresso base" },
  { id: "hot-cappuccino", name: "Cappuccino", price: 80, image: "https://images.unsplash.com/photo-1563311977-d285756282dc?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks", desc: "Equal parts espresso, steamed milk, and foam" },
  { id: "hot-mocha", name: "Mocha", price: 85, image: "https://images.unsplash.com/photo-1533651441215-d01c13c8c4ad?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks", desc: "Espresso with chocolate and steamed milk" },
  { id: "hot-hotchoc", name: "Hot Chocolate", price: 60, image: "https://images.unsplash.com/photo-1700488629510-bf60790ff9fc?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks", desc: "Rich and creamy chocolate drink" },
  { id: "hot-chai", name: "Chai Latte", price: 70, image: "https://images.unsplash.com/photo-1648236382411-ff84a05cd3ce?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks", desc: "Spiced black tea with steamed milk" },
  { id: "hot-macchiato", name: "Caramel Macchiato", price: 90, image: "https://images.unsplash.com/photo-1648236321851-977d5956c165?auto=format&fit=crop&q=80&w=400", category: "Hot Drinks", desc: "Vanilla syrup, espresso, and caramel" },
  { id: "cold-icedlatte", name: "Iced Latte", price: 80, image: "https://images.unsplash.com/photo-1592083809134-edd367f82340?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks", desc: "Espresso over ice with cold milk" },
  { id: "cold-icedmacchiato", name: "Iced Caramel Macchiato", price: 95, image: "https://images.unsplash.com/photo-1575159249868-df58bf5e09ec?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks", desc: "Vanilla syrup, espresso, and caramel sauce" },
  { id: "cold-coldbrew", name: "Cold Brew", price: 75, image: "https://images.unsplash.com/photo-1649882453742-c93c481edb77?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks", desc: "Smooth, low-acid steeped coffee" },
  { id: "cold-frappé", name: "Frappe", price: 90, image: "https://images.unsplash.com/photo-1622818426027-8909055faae8?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks", desc: "Iced coffee blended with ice and milk" },
  { id: "cold-milkshake", name: "Vanilla Milkshake", price: 85, image: "https://images.unsplash.com/photo-1547087283-aaab4f632675?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks", desc: "Creamy vanilla shake with ice cream" },
  { id: "cold-strawberry", name: "Strawberry Smoothie", price: 70, image: "https://images.unsplash.com/photo-1631901009402-0b6891d8c2ed?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks", desc: "Fresh strawberries blended with yogurt" },
  { id: "cold-mango", name: "Mango Smoothie", price: 75, image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks", desc: "Sweet tropical mango blend" },
  { id: "cold-orange", name: "Fresh Orange Juice", price: 50, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=400", category: "Cold Drinks", desc: "Freshly squeezed oranges" },
  { id: "past-croissant", name: "Classic Croissant", price: 76, image: "https://images.unsplash.com/photo-1691480162735-9b91238080f6?auto=format&fit=crop&q=80&w=400", category: "Pastries", desc: "Buttery, flaky, and perfectly golden" },
  { id: "past-pain-au-chocolat", name: "Pain au Chocolat", price: 85, image: "https://images.unsplash.com/photo-1681072368184-a5a906887cf2?auto=format&fit=crop&q=80&w=400", category: "Pastries", desc: "Layered pastry with rich chocolate" },
  { id: "past-almond", name: "Almond Croissant", price: 95, image: "https://images.unsplash.com/photo-1705856987588-1e6ae0b6061f?auto=format&fit=crop&q=80&w=400", category: "Pastries", desc: "Almond frangipane and flaked almonds" },
  { id: "past-danish", name: "Cinnamon Danish", price: 120, image: "https://images.unsplash.com/photo-1623246087269-b8dcd05552c0?auto=format&fit=crop&q=80&w=400", category: "Pastries", desc: "Cinnamon sugar swirl with glazed top" },
  { id: "past-apple-danish", name: "Apple Danish", price: 130, image: "https://images.unsplash.com/photo-1575549595260-623d27ba5e44?auto=format&fit=crop&q=80&w=400", category: "Pastries", desc: "Sweet apple filling in a golden pastry" },
  { id: "past-chocolate-danish", name: "Chocolate Danish", price: 135, image: "https://images.unsplash.com/photo-1605090932359-cc0642272eeb?auto=format&fit=crop&q=80&w=400", category: "Pastries", desc: "Rich chocolate in a buttery swirl" },
  { id: "past-cinnamon-roll", name: "Cinnamon Roll", price: 150, image: "https://images.unsplash.com/photo-1609873539821-3b46e00a0313?auto=format&fit=crop&q=80&w=400", category: "Pastries", desc: "Soft dough with spiced filling and cream cheese" },
  { id: "past-eclair", name: "Vanilla Éclair", price: 110, image: "https://images.unsplash.com/photo-1513519683267-4ee6761728ac?auto=format&fit=crop&q=80&w=400", category: "Pastries", desc: "Cream-filled choux pastry" },
  { id: "cake-tiramisu", name: "Tiramisu", price: 245, image: "https://images.unsplash.com/photo-1625103709790-c95ce0198937?auto=format&fit=crop&q=80&w=400", category: "Cakes", desc: "Classic espresso and mascarpone" },
  { id: "cake-cheesecake", name: "New York Cheesecake", price: 280, image: "https://images.unsplash.com/photo-1693059740560-21151639561f?auto=format&fit=crop&q=80&w=400", category: "Cakes", desc: "Creamy vanilla cheesecake with graham crust" },
  { id: "cake-chocolate", name: "Chocolate Fudge Cake", price: 220, image: "https://images.unsplash.com/photo-1693040743049-71cd4630ab5a?auto=format&fit=crop&q=80&w=400", category: "Cakes", desc: "Rich, moist, and fudgy" },
  { id: "cake-red-velvet", name: "Red Velvet Cake", price: 250, image: "https://images.unsplash.com/photo-1706966371542-42c5c3267b99?auto=format&fit=crop&q=80&w=400", category: "Cakes", desc: "Cream-cheese frosting with red velvet" },
  { id: "cake-black-forest", name: "Black Forest Cake", price: 320, image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=400", category: "Cakes", desc: "Chocolate, cherries, and cream" },
  { id: "cake-fruit", name: "Fruit Cake", price: 350, image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=400", category: "Cakes", desc: "Dried fruits and nuts in a spiced cake" },
  { id: "cake-macaron", name: "Macaron Box (6pc)", price: 200, image: "https://images.unsplash.com/photo-1671223756763-abd0bee7d249?auto=format&fit=crop&q=80&w=400", category: "Cakes", desc: "Assorted colorful macarons" },
  { id: "dessert-panna-cotta", name: "Panna Cotta", price: 140, image: "https://images.unsplash.com/photo-1602563388144-9a37442e6e42?auto=format&fit=crop&q=80&w=600", category: "Desserts", desc: "Creamy Italian custard with berry compote" },
  { id: "dessert-brownie", name: "Chocolate Brownie", price: 120, image: "https://images.unsplash.com/photo-1732105094945-a22182f23169?auto=format&fit=crop&q=80&w=400", category: "Desserts", desc: "Rich, fudgy, and served warm" },
  { id: "dessert-cookies", name: "Cookie Jar", price: 180, image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&q=80&w=400", category: "Desserts", desc: "Assorted chocolate chip cookies" },
  { id: "bread-sourdough", name: "Artisan Sourdough", price: 120, image: "https://images.unsplash.com/photo-1753012247961-feb139675068?auto=format&fit=crop&q=80&w=400", category: "Breads", desc: "Long-fermented crusty sourdough" },
  { id: "bread-wholewheat", name: "Whole Wheat Bread", price: 90, image: "https://images.unsplash.com/photo-1505575156881-dd15ae275636?auto=format&fit=crop&q=80&w=400", category: "Breads", desc: "Hearty whole grain bread" },
  { id: "bread-brioche", name: "Butter Brioche", price: 110, image: "https://images.unsplash.com/photo-1620921568790-c1cf8984624c?auto=format&fit=crop&q=80&w=400", category: "Breads", desc: "Rich, buttery, golden brioche" },
  { id: "bread-focaccia", name: "Focaccia", price: 85, image: "https://images.unsplash.com/photo-1599940778173-e276d4acb2bb?auto=format&fit=crop&q=80&w=400", category: "Breads", desc: "Olive oil, herbs, and sea salt" },
];

const categories = ["All", "Hot Drinks", "Cold Drinks", "Pastries", "Cakes", "Desserts", "Breads"];

export default function MenuPage() {
  const { addToCart } = useCart();
  const [filter, setFilter] = useState("All");

  const filteredItems = filter === "All"
    ? menuData
    : menuData.filter(item => item.category === filter);

  return (
    <main className="min-h-screen bg-[#FDFBF7] pt-20 pb-20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">Our Menu</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            A world of flavors in every bite. From classic pastries to signature beverages,
            we've got your cravings covered.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-2xl font-bold transition-all ${
                filter === cat
                  ? "bg-amber-600 text-white shadow-lg shadow-amber-200"
                  : "bg-white text-gray-600 hover:bg-amber-50 hover:text-amber-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-[2rem] shadow-sm border border-orange-50 overflow-hidden hover:shadow-xl hover:shadow-amber-100/50 transition-all group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold uppercase tracking-wider text-amber-800">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{item.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-amber-600">{item.price} ETB</span>
                  <button
                    onClick={() => addToCart({
                      id: item.id,
                      name: item.name,
                      price: item.price,
                      image: item.image,
                      quantity: 1,
                      category: item.category,
                    })}
                    className="bg-amber-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-amber-700 transition-all hover:scale-105 shadow-lg shadow-amber-200"
                  >
                    <span className="flex items-center gap-2">
                      <Plus size={18} /> Add
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
