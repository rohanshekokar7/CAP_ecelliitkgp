"use client";

import React from "react";
import Image from "next/image";

const PARTNERS = [
  { name: "Beyoung", logo: "/sponsors/Beyoung.png" },
  { name: "AbhiBus", logo: "/sponsors/abhibus.png" },
  { name: "BookMyMentor", logo: "/sponsors/bookmymentor.jpeg" },
  { name: "DojoWorks", logo: "/sponsors/dojoworks.jpeg" },
  { name: "GreenSale", logo: "/sponsors/greensale.jpeg" },
  { name: "Motovolt", logo: "/sponsors/motovolt.png" },
  { name: "pTron", logo: "/sponsors/ptron.jpeg" },
  { name: "Redoq", logo: "/sponsors/redoq.png" },
  { name: "StockEdge", logo: "/sponsors/stockedge.png" },
  { name: "V2A", logo: "/sponsors/v2a.png" },
  { name: "VoiceOwl", logo: "/sponsors/voiceowl.png" },
];

export default function Partners() {
  return (
    <section className="py-16 bg-black relative overflow-hidden border-t border-b border-emerald-900/30">
      <style>{`
        @keyframes partners-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-partners-marquee {
          animation: partners-marquee 45s linear infinite;
        }
        .animate-partners-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Edge gradient masks for smooth fade-in and fade-out */}
      <div className="absolute top-0 bottom-0 left-0 w-24 md:w-48 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
      <div className="absolute top-0 bottom-0 right-0 w-24 md:w-48 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-center gap-4 md:gap-6 mb-16 relative z-20">
        <div className="hidden md:flex flex-1 flex-col gap-1 items-end">
          <div className="h-2 w-full bg-emerald-500 shadow-[0_0_10px_#10b981] skew-x-[-30deg]"></div>
          <div className="h-[2px] w-3/4 bg-emerald-500 skew-x-[-30deg]"></div>
        </div>
        <h2 className="text-3xl md:text-5xl font-black text-emerald-400 uppercase tracking-widest text-center font-mono drop-shadow-[0_0_15px_rgba(16,185,129,0.8)]">
          PREVIOUS PARTNERS
        </h2>
        <div className="hidden md:flex flex-1 flex-col gap-1 items-start">
          <div className="h-2 w-full bg-emerald-500 shadow-[0_0_10px_#10b981] skew-x-[30deg]"></div>
          <div className="h-[2px] w-3/4 bg-emerald-500 skew-x-[30deg]"></div>
        </div>
      </div>

      <div className="flex overflow-hidden">
        <div className="flex whitespace-nowrap gap-8 md:gap-12 px-4 md:px-6 items-center w-max animate-partners-marquee">
          {/* We duplicate the array to ensure the strip loops seamlessly */}
          {[...PARTNERS, ...PARTNERS].map((partner, index) => (
            <div 
              key={index}
              className="relative w-48 h-32 md:w-72 md:h-40 flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100 flex-shrink-0 bg-white/5 rounded-xl border-2 border-white/10 p-4 md:p-6 cursor-pointer shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] hover:border-emerald-400"
            >
              <div className="relative w-full h-16 md:h-24 mb-3 flex-1">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-white/80 font-bold uppercase tracking-widest text-xs md:text-sm text-center truncate w-full mt-auto">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
