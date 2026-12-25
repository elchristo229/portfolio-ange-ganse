'use client';

import React, { useState } from 'react';
import { portfolioData, Project } from '@/content/portfolioData';
import ProjectModal from '@/components/ProjectModal';
import { 
  Briefcase, 
  ArrowUpRight, 
  MapPin, 
  Calendar, 
  Building, 
  CheckCircle2, 
  Layers, 
  FileText,
  Filter
} from 'lucide-react';

const categories = [
  { id: 'all', label: 'Tous les projets' },
  { id: 'aep', label: 'Alimentation en Eau Potable (AEP)' },
  { id: 'forages', label: 'Hydrogéologie & Forages' },
  { id: 'topographie', label: 'Topographie & Réseaux' },
  { id: 'reseaux', label: 'Génie Civil & Pose' },
];

export default function ProjectsPortfolio() {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="projets" className="py-20 md:py-28 relative bg-navy-950/80 border-b border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-hydro-500/10 text-cyanAccent-400 border border-cyanAccent-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            SECTION 05 • ÉTUDES DE CAS & PROJETS DOCUMENTÉS
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Réalisations techniques & études d&apos;infrastructures réelles
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl">
            Chaque projet présenté ci-dessous correspond rigoureusement aux missions réelles consignées dans le CV d&apos;Ange Précieux GANSE. 
            Cliquez sur un projet pour examiner les calculs, méthodologies, outils et livrables d&apos;ingénierie.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-thin scrollbar-thumb-navy-700">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium whitespace-nowrap transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-hydro-600 text-white border-hydro-400 shadow-md'
                  : 'bg-navy-900 text-slate-400 border-navy-800 hover:text-white hover:bg-navy-850'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-navy-900/70 border border-navy-800 p-6 sm:p-7 flex flex-col justify-between hover:border-hydro-500/50 transition-all duration-300 shadow-xl hover:shadow-hydro-950/50 group"
            >
              <div>
                {/* Card Top Meta */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-hydro-500/15 text-cyanAccent-300 border border-hydro-500/30">
                    {project.badge}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-hydro-400" />
                    {project.period}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyanAccent-300 transition-colors leading-snug mb-2">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mb-4 line-clamp-2">
                  {project.subtitle}
                </p>

                {/* Entity & Location */}
                <div className="flex flex-wrap gap-y-1 gap-x-4 text-xs font-mono text-slate-400 mb-5 pb-4 border-b border-navy-800/80">
                  <span className="flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-hydro-400" />
                    {project.organization}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-hydro-400" />
                    {project.location}
                  </span>
                </div>

                {/* Key Realized Tasks */}
                <div className="space-y-2 mb-6">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    Contributions Personnelles Clés :
                  </span>
                  {project.tasks.slice(0, 3).map((task, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyanAccent-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{task}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer: Tools & Details Button */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tools.map((tool, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-navy-950 text-slate-400 border border-navy-800"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="w-full py-3 px-4 rounded-xl bg-navy-800 hover:bg-hydro-600 text-white font-medium text-xs sm:text-sm transition-all flex items-center justify-center gap-2 border border-navy-700 hover:border-hydro-400 focus:outline-none focus:ring-2 focus:ring-hydro-400"
                >
                  <span>Examiner l&apos;étude technique détaillée</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Modal View */}
      <ProjectModal 
        project={activeProject} 
        onClose={() => setActiveProject(null)} 
      />
    </section>
  );
}
