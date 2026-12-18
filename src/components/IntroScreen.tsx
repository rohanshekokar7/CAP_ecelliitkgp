"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface IntroScreenProps {
  onEnter: () => void;
}

export default function IntroScreen({ onEnter }: IntroScreenProps) {
  const [isEntering, setIsEntering] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const handleEnter = () => {
    if (isEntering) return;
    setIsEntering(true);

    // Show the E-Cell logo animation briefly, then fade into the website
    setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => onEnter(), 700);
    }, 1400);
  };

  return (
    <div
      onClick={handleEnter}
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center transition-all duration-700 overflow-hidden cursor-pointer ${
        isExiting ? "opacity-0 pointer-events-none scale-105" : "opacity-100"
      }`}
    >
      {/* Background image */}
      <div className="absolute inset-0 bg-[url('/submit-to-dom.webp')] bg-cover bg-center bg-no-repeat z-0"></div>

      {/* Dark gradient overlay */}
      <div
        className={`absolute inset-0 transition-colors duration-700 pointer-events-none z-0 ${
          isEntering
            ? "bg-black/85 backdrop-blur-sm"
            : "bg-gradient-to-b from-black/40 via-transparent to-black/80"
        }`}
      ></div>

      <AnimatePresence mode="wait">
        {isEntering ? (
          <motion.div
            key="logo-animation"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 flex flex-col items-center justify-center px-6"
          >
            {/* Ambient Emerald Glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0.3, 0.7, 0.45], scale: [0.85, 1.15, 1] }}
              transition={{ duration: 1.3, ease: "easeOut" }}
              className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-emerald-500/25 blur-3xl pointer-events-none"
            />

            {/* E-Cell Logo */}
            <motion.div
              initial={{ y: 12, filter: "brightness(0.8)" }}
              animate={{ y: 0, filter: "brightness(1.1)" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative"
            >
              <Image
                src="/e_cell_logo.png"
                alt="Entrepreneurship Cell IIT Kharagpur"
                width={420}
                height={92}
                priority
                className="w-64 sm:w-80 md:w-[400px] h-auto object-contain drop-shadow-[0_0_25px_rgba(16,185,129,0.55)]"
              />
            </motion.div>

            {/* Animated Underline Accent */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
              className="mt-5 h-0.5 w-48 sm:w-64 origin-center bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#10b981]"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-3 text-emerald-300/90 font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em]"
            >
              Campus Ambassador Program
            </motion.p>
          </motion.div>
        ) : (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center justify-center select-none">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleEnter();
              }}
              className="group relative flex flex-col items-center justify-center focus:outline-none cursor-pointer"
              aria-label="Tap to Enter"
            >
              {/* Green Circle Ring */}
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-[3px] border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.6)] group-hover:bg-emerald-500/15 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.9)] transition-all duration-300 flex items-center justify-center relative">
                <div className="absolute inset-0 rounded-full animate-ping opacity-30 bg-emerald-500 duration-1000"></div>
              </div>

              {/* Green Text */}
              <span className="mt-4 text-emerald-500 font-extrabold tracking-[0.2em] text-xs md:text-sm uppercase drop-shadow-[0_0_10px_rgba(16,185,129,0.9)] group-hover:text-emerald-400 transition-colors whitespace-nowrap">
                TAP TO ENTER
              </span>
            </button>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
