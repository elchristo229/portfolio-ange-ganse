'use client';

import React, { useEffect } from 'react';
import { Project } from '@/content/portfolioData';
import { 
  X, 
  Calendar, 
  MapPin, 
  Building, 
  ShieldAlert, 
  CheckCircle2, 
  FileText, 
  Cpu, 
  Award,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-navy-950/85 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-navy-900 border border-navy-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="px-6 py-4 bg-navy-950 border-b border-navy-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-medium bg-hydro-500/20 text-cyanAccent-300 border border-hydro-500/30">
              {project.categoryLabel}
            </span>
            <span className="text-xs font-mono text-slate-400">
              {project.typeLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-hydro-400"
            aria-label="Fermer la fiche détaillée"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 scrollbar-thin scrollbar-thumb-navy-700">
          
          {/* Header Title & Subtitle */}
          <div className="space-y-2">
            <h3 id="modal-title" className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-cyanAccent-300 font-medium">
              {project.subtitle}
            </p>

            <div className="flex flex-wrap gap-4 pt-2 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-hydro-400" />
                {project.period}
              </span>
              <span className="flex items-center gap-1.5">
                <Building className="w-4 h-4 text-hydro-400" />
                {project.organization}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-hydro-400" />
                {project.location}
              </span>
              {project.clientOrControl && (
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldAlert className="w-4 h-4" />
                  {project.clientOrControl}
                </span>
              )}
            </div>
          </div>

          {/* Context & Objective */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-navy-950/80 border border-navy-800 space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyanAccent-400" />
                Contexte du Projet
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.context}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-navy-950/80 border border-navy-800 space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Award className="w-4 h-4 text-hydro-400" />
                Objectif Technique Principal
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.objective}
              </p>
            </div>
          </div>

          {/* Challenges / Contraintes étudiées */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Contraintes & Défis Techniques Relevés
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.challenges.map((ch, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-navy-950/40 border border-navy-800 text-xs text-slate-300">
                  <span className="text-cyanAccent-400 font-mono font-bold block mb-1">0{idx + 1}.</span>
                  {ch}
                </div>
              ))}
            </div>
          </div>

          {/* Tasks effectively realized by Ange Précieux GANSE */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Missions Réellement Exécutées par le Candidat
            </h4>
            <div className="p-4 rounded-xl bg-navy-950 border border-navy-800/80 space-y-2.5">
              {project.tasks.map((task, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{task}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables and Tools */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Livrables Obtenus & Pièces Graphiques
              </h4>
              <ul className="space-y-2">
                {project.deliverables.map((del, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 bg-navy-950 p-2.5 rounded-lg border border-navy-800">
                    <ChevronRight className="w-3.5 h-3.5 text-hydro-400 shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Outils, Logiciels & Équipements Mobilisés
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-navy-950 border border-navy-700 text-cyanAccent-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-navy-800">
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  Impact & Bénéfice Vérifiable
                </span>
                <p className="text-xs text-emerald-400 font-medium">
                  {project.impact}
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Modal Bottom Action Bar */}
        <div className="px-6 py-4 bg-navy-950 border-t border-navy-800 flex items-center justify-between">
          <span className="text-xs font-mono text-slate-400">
            Données 100% vérifiables extraites du CV officiel
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-xs font-medium transition-colors"
          >
            Fermer l&apos;étude
          </button>
        </div>

      </div>
    </div>
  );
}
