"use client";

import React, { useEffect } from "react";
import Hero from "@/components/Hero";
import AboutStats from "@/components/AboutStats";
import EngagementTrack from "@/components/EngagementTrack";
import Incentives from "@/components/Incentives";
import Testimonials from "@/components/Testimonials";
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";
import SocialSidebar from "@/components/SocialSidebar";

export default function Home() {
  // Prevent browser from restoring scroll position when navigating Back
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <main className="bg-[var(--color-background)] min-h-screen">
      <SocialSidebar />
      <Hero />
      <AboutStats />
      <EngagementTrack />
      <Incentives />
      <Partners />
      <Testimonials />
      <Footer />
    </main>
  );
}
