"use client";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Sparkles, Users, Award } from "lucide-react";

// Social media icons as inline SVGs
const InstagramIcon = (props: any) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.163c3.266 0 3.641.015 4.85.07 1.113.05 1.89.217 2.437.465.535.24.97.507 1.313.83.32.3.55.63.72.995.153.35.25.74.25.995 0 .255-.098.475-.293.64-.178.17-.41.26-.65.26H12.45a3.33 3.33 0 0 1-2.48-1.09v-6.45a3.33 3.33 0 0 1-2.48-1.09 3.33 3.33 0 0 1-2.48-1.09v-6.45A3.33 3.33 0 0 1 9.55 2.163H2.45a.49.49 0 0 1 0-.98h.03c-.58 0-1.05.5-1.05 1.11v6.04A3.33 3.33 0 0 1 3.55 6.26h.02a3.33 3.33 0 0 1-2.48 1.09v6.45a3.33 3.33 0 0 1-2.48 1.09 3.33 3.33 0 0 1-2.48 1.09H2.45a.49.49 0 0 1 0 .98h.03c-.24 0-.44.18-.44.43 0 .29.14.54.39.67.22.12.47.19.72.19.43 0 .72-.1.91-.26.19-.15.3-.34.35-.55zm-2.29 6.56c.83 0 1.41-.2 1.73-.46.26-.21.39-.46.39-.73 0-.33-.13-.62-.39-1.08-.26-.51-.71-.86-1.31-.86-.58 0-.95.24-1.22.64-.25.38-.38.81-.38 1.22 0 .33.09.63.27.85.16.21.37.31.6.31h.01c.23 0 .42-.1.54-.28.13-.19.2-1.09.21-2.09h-.42c.32 1.88 1.78 3.18 3.75 3.18 2.66 0 3.12-.84 3.75-2.11h.01a2.67 2.67 0 0 1 .63-1.08c0-.44-.13-.86-.39-1.15-.25-.29-.66-.44-1.15-.44-1.47 0-2.5.79-2.5 2.4 0 .88.48 1.46 1.17 1.78.68.33 1.33.49 1.95.49h.01c.24 0 .44-.07.58-.22.12-.14.19-.4.19-.75 0-.16-.03-.36-.19-.67-.17-.3-.43-.75-.74-1.3z"/>
  </svg>
);
const FacebookIcon = (props: any) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
const LinkedInIcon = (props: any) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const TwitterIcon = (props: any) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-1.444 2.337c-.126.205-.33.29-.525.201-.306-.146-.68-.234-1.172-.234-.655 0-1.052.226-1.33 1.03-.289.803-.209 1.657.026 2.04 1.036.212 2.02.688 2.33 1.516l1.221-1.221c-.662-1.616-1.636-2.807-2.887-3.341zM4.83 9.331c0-.793.36-1.335.92-1.335.48 0 .79.32.909.736l1.022-1.022c-.265-.34-.794-.489-1.305-.489-.696 0-1.189.27-1.584.741l-1.022 1.022c.31.365.76.69 1.38.69 1.06 0 1.74-.66 1.74-1.62 0-.96-.68-1.663-1.74-1.663l-1.022-1.022c.34-.36.608-.8.69-1.32zm-1.218 3.042c-.539 0-.86-.395-.86-.904s.321-.904.86-.904.86.395.86.904-.319.904-.86.904zM12.002 4.5c0 .338.023.506.07.72.048.22.157.42.32.565.22.218.303.586.303.859 0 .267-.07.487-.21.652-.14.165-.34.247-.56.247-.193 0-.365-.075-.496-.225l-1.153 1.152c.237.32.566.55 1.05.55.522 0 .933-.31 1.067-.77l.977 2.914c-.237.165-.44.34-.588.55-.18.24-.27.51-.27.802 0 .363.115.653.318.86.18.18.4.271.663.271.255 0 .482-.105.643-.335l1.564-1.563z"/>
  </svg>
);
const TikTokIcon = (props: any) => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.03c.56 0 1.04.09 1.46.23.9.31 1.64.79 2.11 1.46.44.63.69 1.3.79 2.04v.1c-.01.31-.05.62-.12.92-.1.46-.25.88-.45 1.26-.42.98-1.06 1.78-1.86 2.28-.68.43-1.45.73-2.25.83-.76.09-1.48.27-2.12.53-.55.24-.9.53-1.15.84-.06.08-.1.16-.13.25h-.01c.01.01.03.03.05.04.54.42 1.18.72 1.89.87.56.13 1.13.2 1.71.2.79 0 1.39-.26 1.73-.71.11-.13.2-.28.27-.45.01-.06.02-.12.01-.18v-.02c-.03.14-.05.28-.05.43 0 .15.02.29.07.42.06.15.17.32.34.5.23.24.56.46 1.02.65.56.24 1.07.35 1.25.36.01 0 1.78 0 3.89-.01.24.02.48.06.72.13.79.21 1.57.52 2.34.92.18.1.37.2.55.32.36.25.73.55 1.08.91.35.36.65.79.87 1.27.16.35.25.72.25.11.05-1.44-.77-2.71-2.24-3.25-.4-.1-1.09-.11-1.56-.07-.52.04-.98.24-1.3.61-.33.38-.49.85-.46 1.39.02.2.05.42.11.64.15.53.32 1.07.52 1.61.36.93.93 1.76 1.56 2.42.59.6 1.3 1.05 2.14 1.3 1.07.33 2.14.39 3.16.22.45-.06.86-.19 1.23-.43.18-.11.34-.24.46-.39v.02h.01c.12-.11.25-.2.39-.29.88-.56 1.64-1.31 2.15-2.2.1-.19.18-.41.17-.64V3.1c.02-.06-.01-.13-.07-.14z"/>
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
