"use client";

import React, { useState, useEffect } from "react";
import Hero from "@/components/Hero";
import AboutStats from "@/components/AboutStats";
import EngagementTrack from "@/components/EngagementTrack";
import Incentives from "@/components/Incentives";
import Testimonials from "@/components/Testimonials";
import Partners from "@/components/Partners";
import Footer from "@/components/Footer";
import IntroScreen from "@/components/IntroScreen";
import SocialSidebar from "@/components/SocialSidebar";

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isClient, setIsClient] = useState(false);

  // Prevent browser from restoring scroll position when navigating Back
  // and check if the user has already passed the Intro screen
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);

      if (localStorage.getItem("hasEnteredSite") === "true") {
        // eslint-disable-next-line
        setHasEntered(true);
      }
      setIsClient(true);
    }
  }, []);

  const handleEnter = () => {
    setHasEntered(true);
    if (typeof window !== "undefined") {
      localStorage.setItem("hasEnteredSite", "true");
    }
  };

  // Only render content after client-side hydration to prevent mismatch flashes
  if (!isClient) return null;

  return (
    <main className="bg-[var(--color-background)] min-h-screen">
      {!hasEntered && <IntroScreen onEnter={handleEnter} />}

      <div className={`transition-opacity duration-1000 ${hasEntered ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
        <SocialSidebar />
        <Hero />
        <AboutStats />
        <EngagementTrack />
        <Incentives />
        <Partners />
        <Testimonials />
        <Footer />
      </div>
    </main>
  );
}
