'use client';

import React from 'react';
import { portfolioData, Experience } from '@/content/portfolioData';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  Building, 
  CheckCircle2, 
  Award,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export default function ExperienceTimeline() {
  const { experiences } = portfolioData;

  return (
    <section id="parcours" className="py-20 md:py-28 relative bg-navy-900/60 border-b border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-hydro-500/10 text-cyanAccent-400 border border-cyanAccent-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            SECTION 06 • PARCOURS PROFESSIONNEL & EXPÉRIENCES
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Chronologie rigoureuse des responsabilités exercées
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl">
            Distinction claire entre contrat d&apos;emploi en qualité de Technicien Supérieur en Hydraulique 
            et stages d&apos;application académique.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-navy-700/80 space-y-12 ml-2 sm:ml-4">
          
          {experiences.map((exp, index) => {
            const isEmployment = exp.contractType === 'Emploi / Contrat';
            
            return (
              <div key={index} className="relative group">
                
                {/* Node Dot on the timeline line */}
                <div 
                  className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full border-2 transition-transform duration-300 group-hover:scale-125 ${
                    isEmployment 
                      ? 'bg-cyanAccent-400 border-white shadow-[0_0_12px_#22d3ee]' 
                      : 'bg-navy-950 border-hydro-500'
                  }`} 
                />

                {/* Experience Box Card */}
                <div className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 shadow-xl ${
                  isEmployment 
                    ? 'bg-gradient-to-br from-navy-900 via-navy-900 to-navy-950 border-hydro-500/50 shadow-hydro-950/50' 
                    : 'bg-navy-950/80 border-navy-800 hover:border-navy-700'
                }`}>
                  
                  {/* Top Meta info */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-medium ${
                        isEmployment 
                          ? 'bg-cyanAccent-400/20 text-cyanAccent-300 border border-cyanAccent-400/40' 
                          : 'bg-navy-800 text-slate-300 border border-navy-700'
                      }`}>
                        {exp.contractType}
                      </span>
                      {isEmployment && (
                        <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Poste de Technicien Supérieur
                        </span>
                      )}
                    </div>

                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-hydro-400" />
                      {exp.period}
                    </span>
                  </div>

                  {/* Role Title & Company */}
                  <div className="space-y-1 mb-3">
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-cyanAccent-300 flex items-center gap-1.5">
                      <Building className="w-4 h-4 text-hydro-400" />
                      {exp.company}
                    </p>
                  </div>

                  {/* Project Context & Control Office */}
                  {exp.projectTitle && (
                    <div className="p-3 rounded-xl bg-navy-950/90 border border-navy-800/80 mb-4 text-xs font-mono">
                      <span className="text-slate-400 block mb-0.5">INTITULÉ DU PROJET :</span>
                      <span className="text-slate-200 font-semibold">{exp.projectTitle}</span>
                      {exp.controlOffice && (
                        <div className="mt-1 text-emerald-400 text-[11px]">
                          {exp.controlOffice}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Responsibilities list */}
                  <div className="space-y-2 mb-5">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                      Tâches et Responsabilités Exécutées :
                    </span>
                    {exp.responsibilities.map((resp, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-hydro-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies tag strip */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-navy-800/80">
                    <span className="text-[10px] font-mono text-slate-400 mr-2">OUTILS :</span>
                    {exp.technologies.map((tech, tIdx) => (
                      <span 
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-navy-900 text-slate-300 border border-navy-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
