'use client';

import React from 'react';

export default function HydraulicBackground() {
  return (
    <div 
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden" 
      aria-hidden="true"
    >
      {/* Deep technical grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #0284C7 1px, transparent 1px),
            linear-gradient(to bottom, #0284C7 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px'
        }}
      />

      {/* Topographic Contours SVG */}
      <svg 
        className="absolute top-0 right-0 w-[1200px] h-[900px] text-hydro-500 opacity-[0.045] transform translate-x-1/4 -translate-y-1/4"
        viewBox="0 0 1000 1000"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M100 200 C300 150 450 350 700 250 C850 180 950 400 1000 350" stroke="currentColor" strokeWidth="1.5" />
        <path d="M50 320 C280 260 480 420 750 360 C900 320 960 520 1000 480" stroke="currentColor" strokeWidth="1.5" />
        <path d="M0 450 C250 380 500 520 780 460 C920 420 980 650 1000 620" stroke="currentColor" strokeWidth="1.5" />
        <path d="M0 580 C220 520 520 620 800 580 C930 550 990 780 1000 750" stroke="currentColor" strokeWidth="1.5" />
        <path d="M0 720 C200 650 540 740 820 700 C950 680 995 900 1000 880" stroke="currentColor" strokeWidth="1.5" />
        <path d="M0 860 C180 800 560 850 840 820 C960 800 998 980 1000 970" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* Subtle bottom-left hydraulic gradient aura */}
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-hydro-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-cyanAccent-500/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
