"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { StoryExperienceSection } from "@/components/sections/StoryExperienceSection";
import { JourneyRoutesSection } from "@/components/sections/JourneyRoutesSection";
import { CabinsSection } from "@/components/sections/CabinsSection";
import { FacilitiesSection } from "@/components/sections/FacilitiesSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { StandardsFaqSection } from "@/components/sections/StandardsFaqSection";
import { InquirySection } from "@/components/sections/InquirySection";
import { Footer } from "@/components/sections/Footer";
import { FloatingWhatsApp } from "@/components/sections/FloatingWhatsApp";

export default function HomePage() {
  const [selectedCabin, setSelectedCabin] = useState<string>("");

  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-x-clip bg-[#092620]">
      <Navbar />
      <main id="main-content" className="w-full min-w-0 flex-1">
        <HeroSection />
        <StoryExperienceSection />
        <JourneyRoutesSection />
        <CabinsSection onSelectCabin={(name) => setSelectedCabin(name)} />
        <FacilitiesSection />
        <GallerySection />
        <StandardsFaqSection />
        <InquirySection preselectedCabin={selectedCabin} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
