'use client';

import React, { useState } from 'react';
import { portfolioData, SkillCategory } from '@/content/portfolioData';
import { 
  Droplets, 
  Waves, 
  ShieldAlert, 
  MapPin, 
  Building2, 
  CheckCircle2, 
  Layers, 
  ChevronRight,
  Filter
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Droplets: <Droplets className="w-5 h-5 text-cyanAccent-400" />,
  Waves: <Waves className="w-5 h-5 text-hydro-400" />,
  ShieldAlert: <ShieldAlert className="w-5 h-5 text-emerald-400" />,
  MapPin: <MapPin className="w-5 h-5 text-amber-400" />,
  Building2: <Building2 className="w-5 h-5 text-indigo-400" />
};

export default function SkillsMatrix() {
  const { skillFamilies } = portfolioData;
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredFamilies = activeTab === 'all' 
    ? skillFamilies 
    : skillFamilies.filter(f => f.id === activeTab);

  return (
    <section id="competences" className="py-20 md:py-28 relative bg-navy-950 border-b border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-hydro-500/10 text-cyanAccent-400 border border-cyanAccent-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-cyanAccent-400" />
            SECTION 04 • COMPÉTENCES & QUALIFICATIONS TECHNIQUES
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Qualifications réelles organisées par domaines de spécialité
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl">
            Toutes les compétences listées ci-dessous correspondent aux enseignements reçus à l&apos;INE-UAC / ENSTP-UNSTIM 
            et aux missions exécutées en entreprise sur des chantiers réels. Aucune jauge arbitraire : chaque compétence est qualifiée par son niveau pratique réel.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-thin scrollbar-thumb-navy-700">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all border ${
              activeTab === 'all'
                ? 'bg-hydro-600 text-white border-hydro-400 shadow-md'
                : 'bg-navy-900 text-slate-400 border-navy-800 hover:text-white hover:bg-navy-850'
            }`}
          >
            Toutes les familles ({skillFamilies.length})
          </button>

          {skillFamilies.map((fam) => (
            <button
              key={fam.id}
              onClick={() => setActiveTab(fam.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all border flex items-center gap-2 ${
                activeTab === fam.id
                  ? 'bg-hydro-600 text-white border-hydro-400 shadow-md'
                  : 'bg-navy-900 text-slate-400 border-navy-800 hover:text-white hover:bg-navy-850'
              }`}
            >
              <span>{fam.title}</span>
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFamilies.map((fam) => (
            <div 
              key={fam.id}
              className="rounded-2xl bg-navy-900/60 border border-navy-800 p-6 flex flex-col justify-between hover:border-hydro-500/40 transition-all duration-300 shadow-lg hover:shadow-hydro-950/40"
            >
              <div>
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-navy-950 border border-navy-700 flex items-center justify-center shrink-0">
                    {iconMap[fam.iconName] || <Droplets className="w-5 h-5 text-cyanAccent-400" />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white leading-tight">
                      {fam.title}
                    </h3>
                    <span className="text-[11px] font-mono text-cyanAccent-400">
                      {fam.skills.length} compétences certifiées
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                  {fam.description}
                </p>

                {/* Subskills list */}
                <div className="space-y-4">
                  {fam.skills.map((skill, sIdx) => (
                    <div 
                      key={sIdx}
                      className="p-3 rounded-xl bg-navy-950/70 border border-navy-800/80 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-semibold text-slate-200">
                          {skill.name}
                        </h4>
                      </div>

                      <p className="text-[11px] text-cyanAccent-300 font-mono">
                        {skill.levelDescription}
                      </p>

                      <div className="flex flex-wrap gap-1 pt-1">
                        {skill.tags.map((tag, tIdx) => (
                          <span 
                            key={tIdx}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-navy-900 text-slate-400 border border-navy-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Family Footer */}
              <div className="mt-5 pt-4 border-t border-navy-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>RÉFÉRENCE ACADÉMIQUE & TERRAIN</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Vérifié
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
