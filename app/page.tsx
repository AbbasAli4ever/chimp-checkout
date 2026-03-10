"use client";

import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProblemSection } from "@/components/ProblemSection";
import { ServicesSection } from "@/components/ServicesSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { WhyUsSection } from "@/components/WhyUsSection";
import { PricingSection } from "@/components/PricingSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-['Inter',sans-serif] selection:bg-[#004EFF] selection:text-white overflow-x-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-blue-100/60 blur-[150px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute top-[20%] right-0 w-[600px] h-[600px] bg-sky-100/50 blur-[150px] rounded-full pointer-events-none translate-x-1/2" />

      <Navbar />
       <HeroSection />
      <ProblemSection />
      <ServicesSection />
      <FeaturesSection />
      <WhyUsSection />
      <PricingSection />
     <CTASection />
      <Footer />
    </div>
  );
}
