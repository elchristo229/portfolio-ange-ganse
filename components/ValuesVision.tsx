'use client';

import React from 'react';
import { portfolioData } from '@/content/portfolioData';
import { 
  HeartHandshake, 
  Droplet, 
  Gauge, 
  Crosshair, 
  Leaf, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Gauge: <Gauge className="w-6 h-6 text-cyanAccent-400" />,
  Droplet: <Droplet className="w-6 h-6 text-hydro-400" />,
  Crosshair: <Crosshair className="w-6 h-6 text-amber-400" />,
  Leaf: <Leaf className="w-6 h-6 text-emerald-400" />
};

export default function ValuesVision() {
  const { values } = portfolioData;

  return (
    <section className="py-20 md:py-24 relative bg-navy-900/60 border-b border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-hydro-500/10 text-cyanAccent-400 border border-cyanAccent-500/20">
            <HeartHandshake className="w-3.5 h-3.5" />
            SECTION 10 • ENGAGEMENTS & VISION PROFESSIONNELLE
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Principes d&apos;action pour une ingénierie de l&apos;eau responsable
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl">
            L&apos;eau potable et l&apos;assainissement constituent le socle de la santé publique et du développement durable. 
            Découvrez les lignes directrices guidant la pratique professionnelle d&apos;Ange Précieux GANSE.
          </p>
        </div>

        {/* 4 Values Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl bg-navy-950/80 border border-navy-800 hover:border-hydro-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-navy-900 border border-navy-700 flex items-center justify-center mb-4">
                  {iconMap[val.icon] || <Droplet className="w-6 h-6 text-cyanAccent-400" />}
                </div>

                <h3 className="text-base font-bold text-white mb-2 leading-snug">
                  {val.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {val.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-navy-800/80 flex items-center gap-1.5 text-[11px] font-mono text-cyanAccent-400">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                <span>Principe Directeur</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
