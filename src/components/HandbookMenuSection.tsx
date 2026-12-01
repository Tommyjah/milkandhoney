"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { CardImage } from "./CardImage";

type Category =
  | "Hot Drinks"
  | "Cold Drinks"
  | "Pastries"
  | "Cakes & Desserts"
  | "Breads";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: Category;
  desc: string;
}

const menuData: MenuItem[] = [
  // Hot Drinks (8)
  {
    id: "hot-espresso",
    name: "Espresso",
    price: 50,
    image: "/images/menu/Espresso.jpg",
    category: "Hot Drinks",
    desc: "Rich and bold shot of pure espresso",
  },
  {
    id: "hot-americano",
    name: "Americano",
    price: 65,
    image: "https://images.unsplash.com/photo-1648038063007-85c70af2ce64?auto=format&fit=crop&q=80&w=400",
    category: "Hot Drinks",
    desc: "Espresso with hot water, smooth and bold",
  },
  {
    id: "hot-latte",
    name: "Latte",
    price: 75,
    image: "https://images.unsplash.com/photo-1624996370220-ff04d51d282d?auto=format&fit=crop&q=80&w=400",
    category: "Hot Drinks",
    desc: "Silky steamed milk with a light espresso base",
  },
  {
    id: "hot-cappuccino",
    name: "Cappuccino",
    price: 80,
    image: "https://images.unsplash.com/photo-1563311977-d285756282dc?auto=format&fit=crop&q=80&w=400",
    category: "Hot Drinks",
    desc: "Equal parts espresso, steamed milk, and foam",
  },
  {
    id: "hot-mocha",
    name: "Mocha",
    price: 85,
    image: "https://images.unsplash.com/photo-1533651441215-d01c13c8c4ad?auto=format&fit=crop&q=80&w=400",
    category: "Hot Drinks",
    desc: "Espresso with chocolate and steamed milk",
  },
  {
    id: "hot-hotchoc",
    name: "Hot Chocolate",
    price: 60,
    image: "https://images.unsplash.com/photo-1700488629510-bf60790ff9fc?auto=format&fit=crop&q=80&w=400",
    category: "Hot Drinks",
    desc: "Rich and creamy chocolate drink",
  },
  {
    id: "hot-chai",
    name: "Chai Latte",
    price: 70,
    image: "/images/menu/Chai Latte.jpg",
    category: "Hot Drinks",
    desc: "Spiced black tea with steamed milk",
  },
  {
    id: "hot-macchiato",
    name: "Caramel Macchiato",
    price: 90,
    image: "/images/menu/Caramel Macchiato.jpg",
    category: "Hot Drinks",
    desc: "Vanilla syrup, espresso, and caramel",
  },

  // Cold Drinks (8)
  {
    id: "cold-icedlatte",
    name: "Iced Latte",
    price: 80,
    image: "/images/menu/Iced Latte.jpg",
    category: "Cold Drinks",
    desc: "Espresso over ice with cold milk",
  },
  {
    id: "cold-icedmacchiato",
    name: "Iced Caramel Macchiato",
    price: 95,
    image: "/images/menu/Iced Caramel Macchiato.jpg",
    category: "Cold Drinks",
    desc: "Vanilla syrup, espresso, and caramel sauce",
  },
  {
    id: "cold-coldbrew",
    name: "Cold Brew",
    price: 75,
    image: "https://images.unsplash.com/photo-1649882453742-c93c481edb77?auto=format&fit=crop&q=80&w=400",
    category: "Cold Drinks",
    desc: "Smooth, low-acid steeped coffee",
  },
  {
    id: "cold-frappé",
    name: "Frappe",
    price: 90,
    image: "/images/menu/Frappe.jpg",
    category: "Cold Drinks",
    desc: "Iced coffee blended with ice and milk",
  },
  {
    id: "cold-milkshake",
    name: "Vanilla Milkshake",
    price: 85,
    image: "/images/menu/Vanilla Milkshake.jpg",
    category: "Cold Drinks",
    desc: "Creamy vanilla shake with ice cream",
  },
  {
    id: "cold-strawberry",
    name: "Strawberry Smoothie",
    price: 70,
    image: "https://images.unsplash.com/photo-1631901009402-0b6891d8c2ed?auto=format&fit=crop&q=80&w=400",
    category: "Cold Drinks",
    desc: "Fresh strawberries blended with yogurt",
  },
  {
    id: "cold-mango",
    name: "Mango Smoothie",
    price: 75,
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&q=80&w=400",
    category: "Cold Drinks",
    desc: "Sweet tropical mango blend",
  },
  {
    id: "cold-orange",
    name: "Fresh Orange Juice",
    price: 50,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=400",
    category: "Cold Drinks",
    desc: "Freshly squeezed oranges",
  },

  // Pastries (8)
  {
    id: "past-croissant",
    name: "Classic Croissant",
    price: 76,
    image: "https://images.unsplash.com/photo-1691480162735-9b91238080f6?auto=format&fit=crop&q=80&w=400",
    category: "Pastries",
    desc: "Buttery, flaky, and perfectly golden",
  },
  {
    id: "past-pain-au-chocolat",
    name: "Pain au Chocolat",
    price: 85,
    image: "https://images.unsplash.com/photo-1681072368184-a5a906887cf2?auto=format&fit=crop&q=80&w=400",
    category: "Pastries",
    desc: "Layered pastry with rich chocolate",
  },
  {
    id: "past-almond",
    name: "Almond Croissant",
    price: 95,
    image: "https://images.unsplash.com/photo-1705856987588-1e6ae0b6061f?auto=format&fit=crop&q=80&w=400",
    category: "Pastries",
    desc: "Almond frangipane and flaked almonds",
  },
  {
    id: "past-danish",
    name: "Cinnamon Danish",
    price: 120,
    image: "https://images.unsplash.com/photo-1623246087269-b8dcd05552c0?auto=format&fit=crop&q=80&w=400",
    category: "Pastries",
    desc: "Cinnamon sugar swirl with glazed top",
  },
  {
    id: "past-apple-danish",
    name: "Apple Danish",
    price: 130,
    image: "/images/menu/Apple Danish.jpg",
    category: "Pastries",
    desc: "Sweet apple filling in a golden pastry",
  },
  {
    id: "past-chocolate-danish",
    name: "Chocolate Danish",
    price: 135,
    image: "/images/menu/Chocolate Danish.jpg",
    category: "Pastries",
    desc: "Rich chocolate in a buttery swirl",
  },
  {
    id: "past-cinnamon-roll",
    name: "Cinnamon Roll",
    price: 150,
    image: "/images/menu/Cinnamon Roll.jpg",
    category: "Pastries",
    desc: "Soft dough with spiced filling and cream cheese",
  },
  {
    id: "past-eclair",
    name: "Vanilla Éclair",
    price: 110,
    image: "/images/menu/Vanilla Éclair.jpg",
    category: "Pastries",
    desc: "Cream-filled choux pastry",
  },

  // Cakes & Desserts (10 = 7 cakes + 3 desserts)
  {
    id: "cake-tiramisu",
    name: "Tiramisu",
    price: 245,
    image: "https://images.unsplash.com/photo-1625103709790-c95ce0198937?auto=format&fit=crop&q=80&w=400",
    category: "Cakes & Desserts",
    desc: "Classic espresso and mascarpone",
  },
  {
    id: "cake-cheesecake",
    name: "New York Cheesecake",
    price: 280,
    image: "https://images.unsplash.com/photo-1693059740560-21151639561f?auto=format&fit=crop&q=80&w=400",
    category: "Cakes & Desserts",
    desc: "Creamy vanilla cheesecake with graham crust",
  },
  {
    id: "cake-chocolate",
    name: "Chocolate Fudge Cake",
    price: 220,
    image: "https://images.unsplash.com/photo-1693040743049-71cd4630ab5a?auto=format&fit=crop&q=80&w=400",
    category: "Cakes & Desserts",
    desc: "Rich, moist, and fudgy",
  },
  {
    id: "cake-red-velvet",
    name: "Red Velvet Cake",
    price: 250,
    image: "/images/menu/Red Velvet Cake.jpg",
    category: "Cakes & Desserts",
    desc: "Cream-cheese frosting with red velvet",
  },
  {
    id: "cake-black-forest",
    name: "Black Forest Cake",
    price: 320,
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=400",
    category: "Cakes & Desserts",
    desc: "Chocolate, cherries, and cream",
  },
  {
    id: "cake-fruit",
    name: "Fruit Cake",
    price: 350,
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=400",
    category: "Cakes & Desserts",
    desc: "Dried fruits and nuts in a spiced cake",
  },
  {
    id: "cake-macaron",
    name: "Macaron Box (6pc)",
    price: 200,
    image: "/images/menu/Macaron Box (6pc).jpg",
    category: "Cakes & Desserts",
    desc: "Assorted colorful macarons",
  },
  {
    id: "dessert-panna-cotta",
    name: "Panna Cotta",
    price: 140,
    image: "https://images.unsplash.com/photo-1602563388144-9a37442e6e42?auto=format&fit=crop&q=80&w=600",
    category: "Cakes & Desserts",
    desc: "Creamy Italian custard with berry compote",
  },
  {
    id: "dessert-brownie",
    name: "Chocolate Brownie",
    price: 120,
    image: "https://images.unsplash.com/photo-1732105094945-a22182f23169?auto=format&fit=crop&q=80&w=400",
    category: "Cakes & Desserts",
    desc: "Rich, fudgy, and served warm",
  },
  {
    id: "dessert-cookies",
    name: "Cookie Jar",
    price: 180,
    image: "/images/menu/Cookie Jar.jpg",
    category: "Cakes & Desserts",
    desc: "Assorted chocolate chip cookies",
  },

  // Breads (4)
  {
    id: "bread-sourdough",
    name: "Artisan Sourdough",
    price: 120,
    image: "https://images.unsplash.com/photo-1753012247961-feb139675068?auto=format&fit=crop&q=80&w=400",
    category: "Breads",
    desc: "Long-fermented crusty sourdough",
  },
  {
    id: "bread-wholewheat",
    name: "Whole Wheat Bread",
    price: 90,
    image: "/images/menu/Whole Wheat Bread.jpg",
    category: "Breads",
    desc: "Hearty whole grain bread",
  },
  {
    id: "bread-brioche",
    name: "Butter Brioche",
    price: 110,
    image: "https://images.unsplash.com/photo-1620921568790-c1cf8984624c?auto=format&fit=crop&q=80&w=400",
    category: "Breads",
    desc: "Rich, buttery, golden brioche",
  },
  {
    id: "bread-focaccia",
    name: "Focaccia",
    price: 85,
    image: "/images/menu/Focaccia.jpg",
    category: "Breads",
    desc: "Olive oil, herbs, and sea salt",
  },
];

const CATEGORIES: Category[] = [
  "Hot Drinks",
  "Cold Drinks",
  "Pastries",
  "Cakes & Desserts",
  "Breads",
];

const categoryCounts: Record<Category, number> = {
  "Hot Drinks": 8,
  "Cold Drinks": 8,
  Pastries: 8,
  "Cakes & Desserts": 10,
  Breads: 4,
};

const Section = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-[2.5rem] bg-[#FDFBF7] p-8 sm:p-12 shadow-[0_18px_50px_rgba(60,40,20,0.18)] border border-amber-200/70 relative overflow-visible">
    {children}
  </div>
);

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="relative">
    {/* Amber book-vignette band (originally the "book cover"). This is the one
     * absolute anchor in the frame, so its height is locked to the page-content
     * height and it can never be taller or wider than the page. */}
    <div
      className="absolute left-1/2 top-0 bottom-0 w-px pointer-events-none"
      style={{
        background:
          "linear-gradient(to right, rgba(245,158,11,0.10) 0%, rgba(245,158,11,0.35) 45%, rgba(245,158,11,0.35) 55%, rgba(245,158,11,0.10) 95%, transparent 100%)",
        transform: "translateX(-50%)",
        borderRadius: "60% 40% 60% 40% / 10% 10% 10% 10%",
        boxShadow:
          "inset 0 0 0 1px rgba(245,158,11,0.25), inset 0 0 30px rgba(245,158,11,0.15)",
      }}
    />
    <div className="relative z-10">{children}</div>
  </div>
);const BookmarkSidebar = ({
  category,
  total,
  onSelect,
}: {
  category: Category;
  total: number;
  onSelect: (category: Category) => void;
}) => (
  <div className="max-w-xl mx-auto sm:mx-0 sm:px-0 mb-8">
    <div className="w-72 h-96 rounded-[2.5rem] bg-amber-50/70 border-2 border-amber-300/60 shadow-[0_12px_30px_rgba(245,158,11,0.18)] relative overflow-hidden flex items-end p-8">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-100/60 to-transparent" />
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-700/80">
          Handbook
        </p>
        <p className="text-5xl font-extrabold text-amber-900 mt-2 leading-tight">
          {category}
        </p>
        <p className="text-sm text-amber-700/70 font-medium">
          {total} menu items
        </p>
      </div>
      <div className="absolute top-6 left-6 right-6 h-1 rounded-full bg-amber-200/60" />
      <div className="absolute top-12 left-6 right-6 h-0.5 rounded-full bg-amber-200/40" />
      <div className="absolute bottom-6 left-6 right-6 h-0.5 rounded-full bg-amber-200/40" />
    </div>
    <div className="w-full max-w-xs space-y-3 text-center">
      {CATEGORIES.map((cat) => {
        const isSelected = cat === category;
        const count = categoryCounts[cat];
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            className={`relative w-full px-5 py-4 rounded-[2rem] text-left font-bold transition-all duration-300 cursor-pointer ${
              isSelected
                ? "bg-amber-600 text-white shadow-lg shadow-amber-200/70"
                : "bg-amber-50 text-amber-800 hover:bg-amber-100 hover:text-amber-700"
            }`}
          >
            {cat}
            <span className="ml-3 text-xs opacity-70">({count})</span>
          </button>
        );
      })}
    </div>
  </div>
);

const ItemCard = ({ item }: { item: MenuItem }) => {
  const { addToCart } = useCart();

  const handleAddToCart = useCallback(() => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
      quantity: 1,
    });
  }, [addToCart, item]);

  return (
    <div className="flex flex-col overflow-visible rounded-2xl bg-white border border-amber-200/70 shadow-sm hover:shadow-md hover:shadow-amber-100/60 transition-all duration-300 group">
      {/* Thumbnail area — constrained to its own height so nothing in the card
       * (title, description, price, + button) can overlap it. */}
      <div className="relative w-full overflow-visible bg-amber-50">
        <CardImage
          src={item.image}
          alt={item.name}
          className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
          width={320}
          height={192}
        />
        <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold uppercase tracking-wider text-amber-800">
          {item.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 pt-5">
        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug">
          {item.name}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">
          {item.desc}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-amber-100">
          <span className="text-xl font-bold text-amber-600">
            {item.price} ETB
          </span>
          <button
            type="button"
            onClick={handleAddToCart}
            className="p-3 rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-all hover:scale-105 shadow-sm shadow-amber-200 cursor-pointer"
            aria-label={`Add ${item.name} to cart`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

const LeaderDots = ({ total, activeCategory, onSelectCategory }: {
  total: number;
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
}) => {
  return (
    <div className="flex items-center justify-center gap-3 mt-8">
      {CATEGORIES.map((cat) => {
        const isSelected = cat === activeCategory;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory(cat)}
            className={`flex flex-col items-center gap-1.5 px-4 py-2 rounded-full transition-all cursor-pointer ${
              isSelected
                ? "bg-amber-100 text-amber-800 font-bold"
                : "bg-white text-gray-600 border border-amber-200/60 hover:bg-amber-50 hover:text-amber-700"
            }`}
          >
            <span className="text-xs opacity-70">{CATEGORIES.indexOf(cat) + 1}</span>
            <span className="text-sm">{cat}</span>
          </button>
        );
      })}
    </div>
  );
};

export default function HandbookMenuSection() {
  const [activePage, setActivePage] = useState(0);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const handleOpenEvent = () => {
      setIsExpanded(true);
      setIsCollapsed(false);
      const section = document.getElementById("handbook-menu");
      if (section) {
        section.classList.add("handbook-expanded");
        section.removeAttribute("data-collapsed");
        section.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("open-handbook-menu", handleOpenEvent);
    if (window.location.hash === "#handbook-menu") {
      handleOpenEvent();
    }
    return () => window.removeEventListener("open-handbook-menu", handleOpenEvent);
  }, []);

  const handleCategorySelect = useCallback((category: Category) => {
    setActivePage(CATEGORIES.indexOf(category));
  }, []);

  const totalPages = CATEGORIES.length;

  const handleCollapse = useCallback(() => {
    setIsExpanded(false);
    setIsCollapsed(true);
    const section = document.getElementById("handbook-menu");
    if (section) {
      section.classList.remove("handbook-expanded");
      section.setAttribute("data-collapsed", "true");
      // Smoothly scroll back to the top of the handbook menu instead of letting
      // the section's own fixed height lap over the control button.
      section.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        section.scrollTo({ top: 0, behavior: "smooth" });
      }, 50);
    }
  }, []);

  const handleExpand = useCallback(() => {
    setIsExpanded(true);
    setIsCollapsed(false);
    const section = document.getElementById("handbook-menu");
    if (section) {
      section.classList.add("handbook-expanded");
      section.removeAttribute("data-collapsed");
      section.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const currentItems = menuData.filter((item) =>
    item.category === CATEGORIES[activePage]
  );

  return (
    <section
      id="handbook-menu"
      className="w-full min-h-[70vh] bg-[#FDFBF7] px-4 pt-24 pb-20 sm:px-6 lg:px-8 lg:pt-28 lg:pb-28 scroll-mt-28 handbook-expanded"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-0 lg:gap-0 relative">
          {/* Collapsed: full-width café banner. Expanded: two-column spread with
           * sidebar + menu page content. */}
          {isCollapsed ? (
            <div
              className="w-full lg:w-auto overflow-hidden rounded-3xl bg-amber-900 shadow-2xl shadow-amber-900/20 lg:rounded-r-none"
              data-collapsed
              aria-label="Collapsed café handbook banner. Use Expand Handbook to view the full menu."
            >
              <img
                src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/0d/9c/1f/a-warm-and-modern-view.jpg?w=1000&h=-1&s=1"
                alt="A warm and modern café interior with natural light, wooden accents, and cozy seating"
                className="w-full h-full object-cover"
                loading="eager"
                onError={(e) => {
                  // Clean fallback when the photo fails to load: swap to a warm
                  // amber gradient so the white/honey-gold text stays legible.
                  const target = e.currentTarget;
                  target.style.background =
                    "linear-gradient(135deg, #1c1917 0%, #292524 55%, #403021 100%)";
                  target.style.objectFit = "cover";
                  target.style.objectPosition = "center";
                }}
              />
              {/* Subtle bottom-only gradient to keep the "MILK & HONEY" badge,
               * heading, and "> Expand Handbook" button legible over the photo,
               * while leaving the photo itself natural and unshaded. */}
              <div className="absolute inset-0 bg-gradient-to-t from-amber-950/30 via-amber-950/15 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-950/10 to-amber-950/45" />

              {/* Milk & Honey badge */}
              <div
                className="absolute top-5 left-5 flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20"
                aria-label="Milk and Honey badge"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
                <span className="text-xs font-bold uppercase tracking-[0.28em] text-white/90">
                  Milk &amp; Honey
                </span>
              </div>

              {/* Centered text content */}
              <div className="relative z-10 px-4 pb-6 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300/80 mb-2">
                  Café Handbook
                </p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-[1.1] mb-3">
                  Explore Our Café Handbook
                </h2>
                <p className="text-sm sm:text-base text-amber-50/90 max-w-xl mx-auto leading-relaxed">
                  38 handcrafted hot &amp; cold drinks, pastries, cakes, and
                  artisan breads
                </p>
              </div>

              {/* Expand Handbook button */}
                            <div className="relative z-10 text-center pb-5">
                              <button
                                type="button"
                                onClick={handleExpand}
                                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-amber-500 text-white font-bold text-base hover:bg-amber-400 transition-all hover:scale-105 shadow-lg shadow-amber-500/30 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 focus:ring-offset-amber-950"
                              >
                                <svg
                                  width="18"
                                  height="18"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <polyline points="9 18 15 12 9 6" />
                                </svg>
                                Expand Handbook
                              </button>
                            </div>
            </div>
          ) : (
            <>
              {/* Expanded: left bookmark sidebar + right page content */}
              <aside className="order-2 lg:order-1 w-full lg:w-80 xl:w-96 flex-shrink-0 hidden lg:block">
                              <BookmarkSidebar
                                category={CATEGORIES[activePage]}
                                total={categoryCounts[CATEGORIES[activePage]]}
                                onSelect={handleCategorySelect}
                              />
                            </aside>

              {/* Right page content */}
              <div className="order-1 lg:order-2 flex-1 min-w-0 handbook-menu__content">
                <PageWrapper>
                  <div
                    className="handbook-menu__page"
                    style={{ minHeight: "calc(100% - 32px)" }}
                  >
                    <div className="text-center mb-10 lg:mb-14">
                      <p className="text-xs font-bold uppercase tracking-[0.32em] text-amber-600 mb-3">
                        Café Handbook
                      </p>
                      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-[1.05] mb-4">
                        {CATEGORIES[activePage]}
                      </h1>
                      <p className="text-base sm:text-lg text-gray-500 max-w-xl mx-auto">
                        {categoryCounts[CATEGORIES[activePage]]} handcrafted
                        treats, carefully presented — flip through the spread.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-3 sm:gap-4 mb-8">
                      <button
                        onClick={() =>
                          setActivePage((p) => (p - 1 + totalPages) % totalPages)
                        }
                        className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-gray-700 border border-amber-200/70 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-300 transition-all shadow-sm"
                        type="button"
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="15 18 9 12 15 6" />
                        </svg>
                        Previous
                      </button>
                      <span className="text-sm font-bold text-gray-500 bg-white px-5 py-3 rounded-2xl border border-amber-200/70 shadow-sm">
                        Page {activePage + 1} of {totalPages}
                      </span>
                      <button
                        onClick={() =>
                          setActivePage((p) => (p + 1) % totalPages)
                        }
                        className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-600 text-white hover:bg-amber-700 transition-all shadow-lg shadow-amber-200/60"
                        type="button"
                      >
                        Next
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 mb-10">
                      <LeaderDots
                                              total={CATEGORIES.length}
                                              activeCategory={CATEGORIES[activePage]}
                                              onSelectCategory={handleCategorySelect}
                                            />
                                          </div>

                                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 max-w-5xl mx-auto items-start">
                      {currentItems.map((item, i) => (
                        <ItemCard key={item.id} item={item} />
                      ))}
                    </div>

                    <div className="text-center mt-10">
                      <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-400/80">
                        {currentItems.length} items on this page
                      </p>
                    </div>
                  </div>
                </PageWrapper>
              </div>
            </>
          )}
        </div>

        {/* Collapsible fold control — always above everything, never blocked by
                 * the section's own layout, an overlay, or a fixed height. */}
                {!isCollapsed ? (
                  <div className="mt-8 text-center relative z-20">
                    <button
                      type="button"
                      onClick={handleCollapse}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gray-100 text-gray-700 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 transition-all font-semibold cursor-pointer"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                      Collapse Handbook
                    </button>
                  </div>
                ) : (
                  <div className="mt-8 text-center relative z-20">
                    <button
                      type="button"
                      onClick={handleExpand}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-amber-100 text-amber-800 hover:bg-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 transition-all font-semibold cursor-pointer"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                      Expand Handbook
                    </button>
                  </div>
                )}

                {/* Collapsible fold control — always above everything, never blocked by
                 * the section's own layout, an overlay, or a fixed height. */}
                <div className="handbook-fold-control mt-8 text-center">
          <a
            href="/menu"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-amber-700 transition-colors tracking-wide"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <polyline points="8 12 12 8 12 16 16 12" />
            </svg>
            Explore Menu
          </a>
        </div>
      </div>
    </section>
  );
}