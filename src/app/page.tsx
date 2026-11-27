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

export default function HomePage() {
  const [selectedCabin, setSelectedCabin] = useState<string>("");

  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-x-clip bg-[#092620]">
      <Navbar />
      <main
        id="main-content"
        className="relative z-10 w-full min-w-0 flex-1 bg-[#092620] shadow-[0_24px_60px_rgba(5,24,20,0.95)]"
      >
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
    </div>
  );
}
