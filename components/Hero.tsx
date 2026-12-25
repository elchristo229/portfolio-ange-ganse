'use client';

import React from 'react';
import Image from 'next/image';
import { portfolioData } from '@/content/portfolioData';
import { 
  Download, 
  ArrowRight, 
  Droplet, 
  CheckCircle2, 
  Layers, 
  Compass, 
  MapPin, 
  Mail, 
  ShieldCheck 
} from 'lucide-react';

export default function Hero() {
  const { profile, keyMetrics } = portfolioData;

  return (
    <section 
      id="accueil" 
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-navy-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Identity & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            
            {/* Top pill tags */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-hydro-500/10 text-cyanAccent-400 border border-cyanAccent-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-cyanAccent-400 animate-pulse" />
                Ingénierie du Génie Civil
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-navy-800 text-slate-300 border border-navy-700">
                <Droplet className="w-3.5 h-3.5 text-hydro-400" />
                Spécialité : Hydraulique & Assainissement
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-mono uppercase tracking-widest text-hydro-400">
                Portfolio Professionnel
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                {profile.fullName}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-300">
                {profile.title} <span className="text-cyanAccent-400 block sm:inline">— {profile.specialty}</span>
              </p>
            </div>

            {/* Pitch / Tagline */}
            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl font-normal">
              {profile.tagline}
            </p>

            <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
              Diplômé de l&apos;<strong>Institut National de l&apos;Eau (INE-UAC)</strong> et de l&apos;<strong>ENSTP-UNSTIM</strong>. 
              Expérience confirmée sur le terrain : études de réseaux pour <strong>26 SAEPmV</strong> (Borgou/Alibori), 
              suivi hydrogéologique de forages et de Postes d&apos;Eau Autonomes pour <strong>157 écoles</strong> (Projet PEPEC).
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projets"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-hydro-600 hover:bg-hydro-500 text-white font-medium text-sm transition-all shadow-lg shadow-hydro-900/40 hover:shadow-hydro-500/25 border border-hydro-400/30 group"
              >
                <span>Consulter mes projets</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="/portfolio-ange-ganse/documents/CV_Ange_Precieux_GANSE.pdf"
                download="CV_Ange_Precieux_GANSE.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-800 hover:bg-navy-700/80 text-white font-medium text-sm border border-navy-700 hover:border-hydro-400/40 transition-all shadow-sm"
              >
                <Download className="w-4 h-4 text-cyanAccent-400" />
                <span>Télécharger mon CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-slate-300 hover:text-white font-medium text-sm transition-colors hover:bg-navy-800/40"
              >
                <Mail className="w-4 h-4 text-hydro-400" />
                <span>Me contacter</span>
              </a>
            </div>

            {/* Key Verified Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6 mt-4 border-t border-navy-800/80">
              {keyMetrics.map((metric, idx) => (
                <div key={idx} className="flex flex-col p-3 rounded-lg bg-navy-900/60 border border-navy-800">
                  <span className="text-2xl sm:text-3xl font-bold font-mono text-cyanAccent-400">
                    {metric.value}
                  </span>
                  <span className="text-xs font-semibold text-slate-200 mt-0.5">
                    {metric.label}
                  </span>
                  <span className="text-[11px] text-slate-400 line-clamp-1">
                    {metric.detail}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Authentic Engineering HUD Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              
              {/* Outer HUD Decorative Frame */}
              <div className="absolute -inset-2.5 rounded-2xl bg-gradient-to-tr from-hydro-700/30 via-cyanAccent-500/20 to-transparent blur-md -z-10" />

              <div className="relative rounded-2xl overflow-hidden bg-navy-900 border border-navy-700/80 shadow-2xl shadow-navy-950/80">
                
                {/* HUD Top Bar */}
                <div className="px-4 py-2.5 bg-navy-950 border-b border-navy-800 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 text-cyanAccent-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    STATUS: DISPONIBLE
                  </span>
                  <span className="text-slate-400">ID: APG-2026-BENIN</span>
                </div>

                {/* The Portrait Image */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-navy-950">
                  <Image
                    src={process.env.NODE_ENV === 'production' ? '/portfolio-ange-ganse/images/ange-portrait.jpg' : '/images/ange-portrait.jpg'}
                    alt="Portrait professionnel de GANSE Kpènoussè Ange Précieux sur un ouvrage d'art"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-top hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle technical gradient overlay for legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />

                  {/* Corner Target Marks */}
                  <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-cyanAccent-400/80 pointer-events-none" />
                  <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-cyanAccent-400/80 pointer-events-none" />
                  <div className="absolute bottom-16 left-3 w-4 h-4 border-b-2 border-l-2 border-cyanAccent-400/80 pointer-events-none" />
                  <div className="absolute bottom-16 right-3 w-4 h-4 border-b-2 border-r-2 border-cyanAccent-400/80 pointer-events-none" />

                  {/* Floating technical tag on photo */}
                  <div className="absolute top-4 right-4 bg-navy-950/80 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono text-cyanAccent-300 border border-cyanAccent-500/30">
                    EPI CLASSE 2 • TERRAIN
                  </div>

                  {/* HUD Bottom Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-navy-950 via-navy-950/90 to-transparent border-t border-navy-800/60">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-hydro-400" />
                        Cotonou • Bénin
                      </span>
                      <span className="text-cyanAccent-400">
                        INE-UAC • ENSTP
                      </span>
                    </div>
                    <div className="mt-2 text-xs text-slate-400 flex items-center justify-between">
                      <span>Permis B</span>
                      <span className="text-[11px] text-slate-400 font-mono">QGIS • AutoCAD • EPANET</span>
                    </div>
                  </div>

                </div>

                {/* HUD Footer Data strip */}
                <div className="p-3 bg-navy-950/90 border-t border-navy-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="text-slate-400">COORD: 6°22&apos;N, 2°26&apos;E</span>
                  <span className="text-hydro-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Profil Vérifié
                  </span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
