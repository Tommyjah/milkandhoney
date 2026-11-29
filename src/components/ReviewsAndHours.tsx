"use client";
import React from "react";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, Phone, Mail, ChevronRight, Check, Quote } from "lucide-react";
import Link from "next/link";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
  avatar: string;
  type: "cafe" | "catering" | "event";
}

const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Dr. Selam Tadesse",
    role: "Medical Director",
    company: "Addis Wellness Center",
    content: "We've ordered Milk & Honey's corporate breakfast service for our quarterly board meetings for three years. The coffee is exceptional — true Ethiopian single-origin — and the pastries are always fresh. Their team arrives early, sets up beautifully, and disappears silently. Professional excellence.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=selam",
    type: "catering",
  },
  {
    id: "t2",
    name: "Mekdes & Yohannes",
    role: "Newlyweds",
    company: "Wedding, November 2025",
    content: "Our wedding cake was the centerpiece everyone talked about. The Honey Layer Cake with tej-infused cheesecake tiers — our guests are still asking for the recipe. The dessert table was a work of art, and the late-night mini burger station saved the dance floor. They made our day seamless.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=mekdes",
    type: "event",
  },
  {
    id: "t3",
    name: "Ahmed Hassan",
    role: "Software Engineer",
    company: "Daily Regular",
    content: "This is my third place. The Signature Latte with honey drizzle is the best coffee in Bole, hands down. The almond croissant is flaky perfection. I've worked from their café three mornings a week for two years — WiFi is fast, staff remembers my order, and the atmosphere is calm productivity.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=ahmed",
    type: "cafe",
  },
  {
    id: "t4",
    name: "Rebecca Gebremedhin",
    role: "Event Coordinator",
    company: "Ethiopian Airlines Corporate Events",
    content: "We've partnered with Milk & Honey for 12+ corporate events — from 30-person workshops to 300-guest galas. Their conference buffets are thoughtfully designed for dietary diversity, and the coffee service keeps energy high all day. Reliable, delicious, and their team feels like an extension of ours.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=rebecca",
    type: "catering",
  },
  {
    id: "t5",
    name: "Fikirte Abebe",
    role: "Pastry Enthusiast",
    company: "Weekend Visitor",
    content: "The Honey Cinnamon Roll — warm, gooey, with that cream cheese frosting — is worth the drive from Saris. My kids ask for it by name. We also love the artisan sourdough for weekend toast. It's rare to find a place that nails both Viennese pastry AND Ethiopian coffee culture this well.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=fikirte",
    type: "cafe",
  },
  {
    id: "t6",
    name: "Tesfaye Lemma",
    role: "Founder & CEO",
    company: "Lemma Tech Solutions",
    content: "Our annual company retreat for 120 people — Milk & Honey catered breakfast, lunch, and the closing dinner. Custom menus for every dietary need, flawless timing, and the CEO tasting session beforehand meant zero surprises. They understand corporate hospitality at a level most don't.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=tesfaye",
    type: "catering",
  },
];

const typeLabels = {
  cafe: { label: "Café Guest", icon: <Star size={14} className="text-amber-600 fill-amber-600" />, color: "bg-amber-100 text-amber-800" },
  catering: { label: "Catering Client", icon: <Check size={14} className="text-amber-600" />, color: "bg-green-100 text-green-800" },
  event: { label: "Event Host", icon: <Quote size={14} className="text-amber-600" />, color: "bg-purple-100 text-purple-800" },
};

export default function ReviewsAndHours() {
  return (
    <>
      {/* Guest & Client Reviews */}
      <section className="py-28 bg-white" aria-labelledby="reviews-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-20"
          >
            <span className="inline-block px-5 py-2 rounded-full bg-amber-100 text-amber-800 text-sm font-bold tracking-wide uppercase mb-6">
              <Star size={16} className="inline-block mr-2 fill-amber-600" /> Trusted by Thousands
            </span>
            <h2 id="reviews-heading" className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              What Our <span className="text-amber-600">Guests Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From daily coffee rituals to milestone celebrations — real experiences from our community.
            </p>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, i) => (
              <motion.article
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-3xl p-8 border border-gray-100 hover:shadow-xl hover:shadow-amber-100/50 transition-all duration-500"
              >
                {/* Header */}
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={testimonial.avatar}
                    alt=""
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-100"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}{testimonial.company && `, ${testimonial.company}`}</p>
                  </div>
                </div>

                {/* Type Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-4"
                  style={{ backgroundColor: typeLabels[testimonial.type].color.split(" ")[0].replace("bg-", "bg-"), color: typeLabels[testimonial.type].color.split(" ")[1].replace("text-", "") }}>
                  {React.createElement('span', { dangerouslySetInnerHTML: { __html: typeLabels[testimonial.type].icon.props.children } })}
                  {typeLabels[testimonial.type].label}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} size={18} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-600 leading-relaxed text-base">"{testimonial.content}"</p>
              </motion.article>
            ))}
          </div>

          {/* Aggregate Rating */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="bg-amber-50 rounded-3xl p-8 md:p-12 border border-amber-100"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-center md:text-left">
                <p className="text-6xl md:text-7xl font-extrabold text-amber-600 mb-2">4.9</p>
                <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                  {[...Array(5)].map((_, si) => <Star key={si} size={24} className="fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-gray-600 font-medium">Based on 2,400+ Google & Facebook reviews</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {[
                  { label: "Food Quality", value: "4.9" },
                  { label: "Service", value: "4.8" },
                  { label: "Atmosphere", value: "4.9" },
                  { label: "Value", value: "4.7" },
                ].map((stat, i) => (
                  <div key={i} className="p-4 bg-white rounded-2xl border border-amber-100">
                    <p className="text-3xl font-extrabold text-amber-600">{stat.value}</p>
                    <p className="text-sm text-gray-500 uppercase tracking-wide">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Café Visit & Hours Strip */}
      <section className="py-16 bg-[#1a1a1a] text-white" aria-labelledby="visit-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="grid lg:grid-cols-3 gap-12 items-center"
          >
            {/* Visit Info */}
            <div className="lg:col-span-2">
              <h2 id="visit-heading" className="text-3xl md:text-4xl font-extrabold mb-6 flex items-center gap-3">
                <MapPin size={28} className="text-amber-400" />
                Visit Us in Lebu Mebrat
              </h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed max-w-xl">
                DMC Holding Building, Ground Floor — just off the main ring road. Ample parking, wheelchair accessible,
                and a quiet corner perfect for working or meeting friends.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-2xl border border-gray-700">
                  <div className="w-12 h-12 rounded-xl bg-amber-600/20 flex items-center justify-center">
                    <Clock size={24} className="text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wide">Hours</p>
                    <p className="font-bold text-white">Mon–Fri: 8:00 AM – 8:00 PM</p>
                    <p className="font-bold text-white">Sat–Sun: 9:00 AM – 8:00 PM</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-2xl border border-gray-700">
                  <div className="w-12 h-12 rounded-xl bg-amber-600/20 flex items-center justify-center">
                    <MapPin size={24} className="text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wide">Location</p>
                    <p className="font-bold text-white">DMC Holding Building</p>
                    <p className="text-gray-400 text-sm">Lebu Mebrat, Addis Ababa</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-2xl border border-gray-700">
                  <div className="w-12 h-12 rounded-xl bg-amber-600/20 flex items-center justify-center">
                    <Phone size={24} className="text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wide">Reservations</p>
                    <a href="tel:+251902693369" className="font-bold text-white hover:text-amber-400 transition-colors">+251-902-69-33-69</a>
                    <p className="text-gray-400 text-sm">Call or WhatsApp</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-2xl border border-gray-700">
                  <div className="w-12 h-12 rounded-xl bg-amber-600/20 flex items-center justify-center">
                    <Mail size={24} className="text-amber-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wide">Catering Inquiries</p>
                    <a href="mailto:catering@milkhoney.et" className="font-bold text-white hover:text-amber-400 transition-colors">catering@milkhoney.et</a>
                    <p className="text-gray-400 text-sm">24-hour response guarantee</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <Link
                href="/menu"
                className="block w-full bg-amber-600 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-amber-200/30 hover:bg-amber-700 transition-all text-center"
              >
                Browse Full Menu
              </Link>
              <Link
                href="/catering"
                className="block w-full bg-white text-gray-900 border-2 border-amber-200 py-5 rounded-2xl font-bold text-lg hover:bg-amber-50 transition-all text-center"
              >
                Book Catering Consultation
              </Link>
              <Link
                href="/contact"
                className="block w-full bg-gray-800 text-white border-2 border-gray-700 py-5 rounded-2xl font-bold text-lg hover:border-amber-500 hover:bg-gray-700 transition-all text-center"
              >
                Get Directions & Parking Info
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}