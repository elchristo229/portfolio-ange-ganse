'use client';

import React, { useState } from 'react';
import { portfolioData, SoftwareTool } from '@/content/portfolioData';
import { 
  Cpu, 
  Layers, 
  Terminal, 
  Compass, 
  CheckCircle2, 
  FileSpreadsheet, 
  Map, 
  DraftingCompass 
} from 'lucide-react';

const categories = [
  'Tous',
  'DAO / CAO',
  'Modélisation Hydraulique',
  'SIG & Géomatique',
  'Collecte & Terrain',
  'Bureautique & Données'
];

export default function SoftwareTools() {
  const { softwareTools } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');

  const filteredTools = selectedCategory === 'Tous'
    ? softwareTools
    : softwareTools.filter(t => t.category === selectedCategory);

  return (
    <section id="logiciels" className="py-20 md:py-28 relative bg-navy-900/50 border-b border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-hydro-500/10 text-cyanAccent-400 border border-cyanAccent-500/20">
            <Cpu className="w-3.5 h-3.5" />
            SECTION 08 • LOGICIELS & ENVIRONNEMENT TECHNIQUE
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Outils professionnels & maîtrise opérationnelle
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl">
            Présentation exhaustive des logiciels exploités sur les projets d&apos;études de réseaux (26 SAEPmV) 
            et de forages (PEPEC). Chaque outil est contextualisé par son utilisation réelle.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-thin scrollbar-thumb-navy-700">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? 'bg-hydro-600 text-white border-hydro-400 shadow-md'
                  : 'bg-navy-900 text-slate-400 border-navy-800 hover:text-white hover:bg-navy-850'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid of Tools */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl bg-navy-950/80 border border-navy-800 hover:border-hydro-500/50 transition-all duration-300 shadow-lg flex flex-col justify-between group"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-navy-900 text-cyanAccent-300 border border-navy-800">
                    {tool.category}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">
                    {tool.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyanAccent-300 transition-colors">
                  {tool.name}
                </h3>

                <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              {/* Documented Usage in Projects */}
              <div className="pt-4 border-t border-navy-800/80 space-y-1 bg-navy-900/40 p-3 rounded-xl border border-navy-850">
                <span className="text-[10px] font-mono uppercase tracking-wider text-hydro-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Pratique Réelle Documentée :
                </span>
                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                  {tool.documentedUsage}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
