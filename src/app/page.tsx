import React from "react";
import HeroSection from "@/components/home/HeroSection";
import TrustStrip from "@/components/home/TrustStrip";
import CategorySection from "@/components/home/CategorySection";
import FeaturedSection from "@/components/home/FeaturedSection";
import CustomGiftingSection from "@/components/home/CustomGiftingSection";
import HowItWorks from "@/components/home/HowItWorks";
import OccasionsSection from "@/components/home/OccasionsSection";
import WhyMityshree from "@/components/home/WhyMityshree";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CorporateCTA from "@/components/home/CorporateCTA";
import InstagramGallery from "@/components/home/InstagramGallery";

export default function HomePage() {
  return (
    <>
      {/* Section 1: Hero Section */}
      <HeroSection />

      {/* Section 2: Trust / Value Strip */}
      <TrustStrip />

      {/* Section 3: Shop By Category */}
      <CategorySection />

      {/* Section 4: Featured Collection */}
      <FeaturedSection />

      {/* Section 5: Custom Corporate Gifting */}
      <CustomGiftingSection />

      {/* Section 6: How It Works */}
      <HowItWorks />

      {/* Section 7: Shop By Occasion */}
      <OccasionsSection />

      {/* Section 8: Why Mityshree */}
      <WhyMityshree />

      {/* Section 9: Testimonials */}
      <TestimonialsSection />

      {/* Section 10: Corporate CTA */}
      <CorporateCTA />

      {/* Section 11: Instagram / Gifting Inspiration */}
      <InstagramGallery />
    </>
  );
}
