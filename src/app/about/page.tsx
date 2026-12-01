"use client";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Sparkles, Users, Award } from "lucide-react";

// Social media icons as inline SVGs

const FacebookIcon = (props: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" {...props}>
    <circle cx="12" cy="12" r="10" fill="#1877F2" />
    <path
      fill="#FFFFFF"
      d="M13.5 19v-6.2h2.1l.3-2.4h-2.4V8.9c0-.7.2-1.2 1.2-1.2h1.3V5.5c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.3v1.7H8.8v2.4h2.1V19h2.6z"
    />
  </svg>
);
const LinkedInIcon = (props: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" {...props}>
    <path
      fill="#0A66C2"
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    />
  </svg>
);

const storySteps = [
  {
    icon: "🥐",
    title: "The Vision",
    description: "Inspired by the rich flavors of Ethiopian honey and European baking traditions, our founder began with a small bakery in the heart of Addis Ababa.",
    stats: "12+ Years of Craft",
  },
  {
    icon: "🌾",
    title: "The Ingredients",
    description: "We source only the finest fresh milk, organic honey, and premium flours. Every ingredient is carefully selected and ethically sourced from local partners.",
    stats: "100% Natural",
  },
  {
    icon: "👩‍🍳",
    title: "The Craft",
    description: "Our skilled bakers spend hours perfecting each recipe. From the first lick of dough to the final glaze, every step is handmade with love and precision.",
    stats: "24h Fresh Bake",
  },
];

const values = [
  { icon: "🌍", title: "Sustainability", description: "We believe in reducing waste and sourcing ethically. Our operations are carbon-conscious and community-focused." },
  { icon: "❤️", title: "Community", description: "We support local farmers and bring people together through the universal language of food and sweet treats." },
  { icon: "🎨", title: "Innovation", description: "We continuously experiment with new flavors, techniques, and experiences to surprise and delight our customers." },
];

const experiences = [
  { time: "8:00 AM", label: "Morning Bake", emoji: "🌅", desc: "Morning bake starts fresh with our signature sourdough" },
  { time: "10:00 AM", label: "Fresh Brew", emoji: "☕", desc: "A perfect Ethiopian coffee paired with warm pastries" },
  { time: "12:00 PM", label: "Lunch Rush", emoji: "🥐", desc: "Lunch rush and brunch service" },
  { time: "3:00 PM", label: "Pastry Prep", emoji: "🍰", desc: "Afternoon pastry prep and evening preparations" },
];

const team = [
  { name: "Sabrina", role: "Head Baker", img: "https://i.pravatar.cc/150?u=sabrina" },
  { name: "Abraham", role: "Lead Pastry Chef", img: "https://i.pravatar.cc/150?u=abrahim" },
  { name: "Helen", role: "Operations Manager", img: "https://i.pravatar.cc/150?u=helen" },
  { name: "Daniel", role: "Marketing & Sales", img: "https://i.pravatar.cc/150?u=Daniel" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FDFBF7]">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
            About <span className="text-amber-600">Milk & Honey</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Where tradition meets taste, and every bite is a sweet memory.
          </p>
        </motion.div>

        {/* Story Steps */}
        <div className="grid md:grid-cols-3 gap-10 mb-20">
          {storySteps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative bg-white p-8 rounded-[2.5rem] shadow-sm border border-orange-50 hover:shadow-xl transition-shadow hover:-translate-y-2"
            >
              <div className="text-6xl mb-6">{step.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-4">{step.description}</p>
              <div className="inline-block mt-auto bg-amber-50 px-4 py-2 rounded-xl text-sm font-bold text-amber-700">
                {step.stats}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-10 mb-20">
          {values.map((val, i) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative bg-amber-50 p-8 rounded-[2.5rem] border border-orange-100"
            >
              <div className="text-6xl mb-6">{val.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{val.title}</h3>
              <p className="text-gray-600 leading-relaxed">{val.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Daily Experiences */}
        <div className="grid md:grid-cols-2 gap-10 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-orange-50"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-8">Our Day</h3>
            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <div key={i} className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-amber-50 flex flex-col items-center justify-center text-amber-600 font-bold">
                    <span className="text-sm font-normal text-gray-500">{exp.time}</span>
                    <span className="text-lg">{exp.emoji}</span>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-gray-900">{exp.label}</p>
                    <p className="text-gray-500 text-sm">{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-orange-50"
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-8">Our Team</h3>
            <div className="flex flex-wrap gap-8">
              {team.map((member) => (
                <div key={member.name} className="text-center">
                  <div className="w-28 h-28 rounded-full bg-amber-100 overflow-hidden mx-auto mb-4">
                    <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <h4 className="font-bold text-gray-900">{member.name}</h4>
                  <p className="text-gray-500 text-sm">{member.role}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-amber-50 to-orange-50 p-10 rounded-[2.5rem] border border-orange-100 text-center"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Ready to Visit Us?</h3>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Come taste our creations. We're located in the heart of Addis Ababa, ready to serve you.
          </p>
          <a href="/contact">
            <button className="bg-amber-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-amber-700 transition-all hover:scale-105 shadow-xl shadow-amber-200">
              Contact Us
            </button>
          </a>
        </motion.div>
      </div>
    </main>
  );
}
