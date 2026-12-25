'use client';

import React from 'react';
import { portfolioData, EducationItem } from '@/content/portfolioData';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  BookOpen, 
  CheckCircle2,
  Building2
} from 'lucide-react';

export default function EducationSection() {
  const { education } = portfolioData;

  return (
    <section id="formation" className="py-20 md:py-28 relative bg-navy-950 border-b border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-hydro-500/10 text-cyanAccent-400 border border-cyanAccent-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            SECTION 07 • FORMATION ACADÉMIQUE & DIPLÔMES
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Cursus universitaire d&apos;excellence en génie civil et hydraulique
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl">
            Du baccalauréat scientifique au Master Professionnel à l&apos;Institut National de l&apos;Eau, 
            un parcours d&apos;études rigoureux centré sur la mécanique des fluides, l&apos;assainissement et les ouvrages d&apos;art.
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((item, idx) => (
            <div 
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-navy-900/60 border border-navy-800 hover:border-hydro-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Year Badge & Level */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-hydro-600/20 text-cyanAccent-400 border border-cyanAccent-500/30">
                    {item.year}
                  </span>
                  {item.badge && (
                    <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Degree Title & Field */}
                <h3 className="text-lg font-bold text-white mb-1">
                  {item.degree}
                </h3>
                <p className="text-sm font-semibold text-cyanAccent-300 mb-3">
                  {item.field}
                </p>

                {/* Institution & Location */}
                <div className="space-y-1 mb-4 pb-4 border-b border-navy-800/80 text-xs font-mono text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-hydro-400 shrink-0" />
                    <span>{item.institution}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-hydro-400 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Institution Seal footer */}
              <div className="mt-6 pt-3 border-t border-navy-800/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>RÉPUBLIQUE DU BÉNIN</span>
                <span className="text-cyanAccent-400">DIPLÔME VALIDÉ</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
