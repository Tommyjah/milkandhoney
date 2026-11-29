"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HandbookMenuSection from "@/components/HandbookMenuSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import ThreePillars from "@/components/ThreePillars";
import SignatureCakeSpotlight from "@/components/SignatureCakeSpotlight";
import CateringSection from "@/components/CateringSection";
import ReviewsAndHours from "@/components/ReviewsAndHours";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <HandbookMenuSection />
      <ThreePillars />
      <FeaturedProducts />
      <SignatureCakeSpotlight />
      <CateringSection />
      <ReviewsAndHours />
      <Footer />
    </main>
  );
}