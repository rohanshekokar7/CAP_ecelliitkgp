"use client";

import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;

    // Add background when scrolled
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    // Hide on scroll down, show on scroll up (keep visible while mobile menu is open)
    if (!mobileOpen && latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const closeMobile = () => setMobileOpen(false);

  return (
    <motion.nav
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0 }
      }}
      initial="visible"
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 w-full z-[100] pointer-events-auto transition-colors duration-300 ${isScrolled || mobileOpen ? "bg-black/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"}`}
    >
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-12 py-3 md:py-4">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" onClick={closeMobile}>
            <Image
              src="/e_cell_logo.png"
              alt="E-Cell Logo"
              width={260}
              height={56}
              className="h-9 sm:h-11 md:h-14 w-auto object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]"
            />
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          <Link href="/#about" className="text-white font-normal text-base hover:text-emerald-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]">About Us</Link>
          <Link href="/#why" className="text-white font-normal text-base hover:text-emerald-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]">Why Us</Link>
          <Link href="/#incentives" className="text-white font-normal text-base hover:text-emerald-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]">Incentives</Link>
          <Link href="/terms" className="text-white font-normal text-base hover:text-emerald-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]">FAQs and Terms</Link>
          <Link href="/contact" className="text-white font-normal text-base hover:text-emerald-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]">Contact Us</Link>

          <Link href="/register">
            <button className="bg-transparent border border-white/70 text-white font-medium text-base px-6 py-2 rounded-full hover:bg-emerald-500 hover:text-black hover:border-emerald-500 hover:scale-105 hover:shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-300 flex items-center gap-1 ml-2 cursor-pointer">
              Register <ArrowRight className="w-5 h-5 ml-1" />
            </button>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="md:hidden p-2 rounded-lg border border-white/20 bg-white/5 text-white hover:border-emerald-400/60 hover:text-emerald-400 transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-black/95 backdrop-blur-xl"
          >
            <div className="flex flex-col px-5 py-5 space-y-3">
              <Link href="/#about" onClick={closeMobile} className="text-slate-200 hover:text-emerald-400 py-2 text-base font-medium border-b border-white/5 transition-colors">About Us</Link>
              <Link href="/#why" onClick={closeMobile} className="text-slate-200 hover:text-emerald-400 py-2 text-base font-medium border-b border-white/5 transition-colors">Why Us</Link>
              <Link href="/#incentives" onClick={closeMobile} className="text-slate-200 hover:text-emerald-400 py-2 text-base font-medium border-b border-white/5 transition-colors">Incentives</Link>
              <Link href="/terms" onClick={closeMobile} className="text-slate-200 hover:text-emerald-400 py-2 text-base font-medium border-b border-white/5 transition-colors">FAQs and Terms</Link>
              <Link href="/contact" onClick={closeMobile} className="text-slate-200 hover:text-emerald-400 py-2 text-base font-medium border-b border-white/5 transition-colors">Contact Us</Link>

              <div className="flex gap-3 pt-3">
                <Link href="/login" onClick={closeMobile} className="flex-1 text-center border border-white/40 text-white font-medium py-2.5 rounded-full hover:border-emerald-400 hover:text-emerald-400 transition-colors">
                  Login
                </Link>
                <Link href="/register" onClick={closeMobile} className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-500 text-black font-semibold py-2.5 rounded-full hover:bg-emerald-400 transition-colors">
                  Register <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
