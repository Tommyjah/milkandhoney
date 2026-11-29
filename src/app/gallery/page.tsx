"use client";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { useState } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";

interface GalleryImage {
  id: string;
  src: string;
  caption: string;
}

const defaultImages: GalleryImage[] = [
  { id: "1", src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600", caption: "Fresh Pastries" },
  { id: "2", src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600", caption: "Honey Croissant" },
  { id: "3", src: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=600", caption: "Tiramisu Delight" },
  { id: "4", src: "https://images.unsplash.com/photo-1585478259715-876a6a81fc08?auto=format&fit=crop&q=80&w=600", caption: "Artisan Sourdough" },
  { id: "5", src: "https://images.unsplash.com/photo-1531441802565-2948024f1b22?auto=format&fit=crop&q=80&w=600", caption: "Espresso Latte" },
  { id: "6", src: "https://images.unsplash.com/photo-1686638745403-d21193f16b2f?auto=format&fit=crop&q=80&w=600", caption: "Vanilla Milkshake" },
  { id: "7", src: "https://images.unsplash.com/photo-1533651441215-d01c13c8c4ad?auto=format&fit=crop&q=80&w=600", caption: "Classic Mocha" },
  { id: "8", src: "https://images.unsplash.com/photo-1485293992701-967314a7c495?auto=format&fit=crop&q=80&w=600", caption: "Strawberry Smoothie" },
];

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>(defaultImages);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [tempSrc, setTempSrc] = useState("");

  const addImage = () => {
    if (tempSrc) {
      const newImage: GalleryImage = {
        id: Date.now().toString(),
        src: tempSrc,
        caption: "New Upload",
      };
      setImages([...images, newImage]);
      setTempSrc("");
      setIsUploadOpen(false);
    }
  };

  const removeImage = (id: string) => {
    setImages(images.filter(img => img.id !== id));
  };

  return (
    <main className="min-h-screen bg-[#FDFBF7] pt-20 pb-20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">Gallery</h1>
          <p className="text-xl text-gray-500 max-w-xl mx-auto">
            Capturing the joy of every bite, the scent of every pastry, and the warmth of our kitchen.
          </p>
        </motion.div>

        {/* Upload Section */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-orange-50 mb-12">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1 w-full">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Share Your Moment</h3>
              <p className="text-gray-500 mb-6">Upload an image of your favorite moment at Milk & Honey</p>
              <button
                onClick={() => setIsUploadOpen(true)}
                className="bg-amber-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-amber-700 transition-all hover:shadow-lg"
              >
                <Upload size={22} /> Upload Image
              </button>
            </div>
            <div className="flex gap-4">
              {[600, 700, 800].map(w => (
                <button
                  key={w}
                  onClick={() => {}}
                  className="w-24 h-24 rounded-2xl border-2 border-dashed border-gray-200 hover:border-amber-400 hover:bg-amber-50 transition-colors flex items-center justify-center"
                >
                  <ImageIcon size={32} className="text-gray-400" />
                </button>
              ))}
            </div>
          </div>

          {isUploadOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 p-6 bg-amber-50 rounded-2xl"
            >
              <input
                type="text"
                placeholder="Paste image URL here..."
                className="w-full p-4 border rounded-xl mb-4 text-lg font-mono"
                value={tempSrc}
                onChange={(e) => setTempSrc(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addImage()}
              />
              <div className="flex gap-4">
                <button
                  onClick={addImage}
                  className="bg-amber-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-amber-700"
                >
                  Confirm
                </button>
                <button
                  onClick={() => { setIsUploadOpen(false); setTempSrc(""); }}
                  className="bg-white text-gray-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, i) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl shadow-lg"
            >
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all">
                <button
                  onClick={() => removeImage(image.id)}
                  className="w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center text-red-500 hover:bg-red-50 transition-all"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-gray-800">
                {image.caption}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
