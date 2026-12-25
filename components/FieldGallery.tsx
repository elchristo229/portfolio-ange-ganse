'use client';

import React from 'react';
import Image from 'next/image';
import { portfolioData } from '@/content/portfolioData';
import { 
  Camera, 
  MapPin, 
  ShieldCheck, 
  Layers, 
  Eye, 
  CheckCircle2,
  HardHat
} from 'lucide-react';

export default function FieldGallery() {
  const { fieldPhotos } = portfolioData;

  return (
    <section id="terrain" className="py-20 md:py-28 relative bg-navy-950 border-b border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-hydro-500/10 text-cyanAccent-400 border border-cyanAccent-500/20">
            <Camera className="w-3.5 h-3.5" />
            SECTION 09 • IMMERSION TERRAIN & GALERIE ÉDITORIALE
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Témoignages photographiques authentiques sur site
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl">
            Photographies réelles illustrant la présence d&apos;Ange Précieux GANSE sur le terrain : 
            ouvrages de franchissement génie civil et reconnaissances en milieu aquatique.
          </p>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {fieldPhotos.map((photo) => (
            <div 
              key={photo.id}
              className="rounded-2xl bg-navy-900/60 border border-navy-800 overflow-hidden shadow-2xl flex flex-col hover:border-hydro-500/40 transition-all duration-300"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/3] w-full bg-navy-950 overflow-hidden group">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-80" />

                {/* Overlaid Tags */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-md text-xs font-mono bg-navy-950/90 text-cyanAccent-300 border border-cyanAccent-500/40 backdrop-blur-md">
                    DOCUMENTATION DE TERRAIN
                  </span>
                </div>

                <div className="absolute top-4 right-4">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-navy-950/80 text-emerald-400 border border-emerald-500/30 backdrop-blur-md flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Authentique
                  </span>
                </div>
              </div>

              {/* Editorial Annotation Content */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 space-y-4">
                
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                    {photo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {photo.description}
                  </p>
                </div>

                {/* Structured Technical Metadata */}
                <div className="space-y-2.5 pt-4 border-t border-navy-800 text-xs">
                  
                  <div className="flex items-start gap-2">
                    <span className="font-mono text-slate-400 shrink-0 w-28">ACTIVITÉ :</span>
                    <span className="text-slate-200">{photo.activity}</span>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="font-mono text-slate-400 shrink-0 w-28">RÔLE TECHNIQUE :</span>
                    <span className="text-cyanAccent-300">{photo.technicalRole}</span>
                  </div>

                  <div className="flex items-start gap-2">
                    <span className="font-mono text-slate-400 shrink-0 w-28">ÉQUIPEMENT EPI :</span>
                    <span className="text-emerald-400 font-mono">{photo.equipment}</span>
                  </div>

                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
