'use client';

import React, { useState } from 'react';
import { portfolioData } from '@/content/portfolioData';
import { 
  Download, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  ExternalLink, 
  Eye, 
  Sparkles,
  Copy,
  Check
} from 'lucide-react';

export default function CvDownloadSection() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    const cvUrl = `${window.location.origin}/documents/CV_Ange_Precieux_GANSE.pdf`;
    navigator.clipboard.writeText(cvUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="cv" className="py-20 md:py-24 relative bg-navy-950 border-b border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Container */}
        <div className="relative rounded-3xl bg-gradient-to-br from-navy-900 via-navy-900 to-navy-950 border border-hydro-500/40 p-8 sm:p-12 shadow-2xl overflow-hidden">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyanAccent-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-hydro-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-hydro-500/15 text-cyanAccent-300 border border-hydro-500/30">
                <FileText className="w-3.5 h-3.5" />
                CURRICULUM VITÆ OFFICIEL • FORMAT PDF
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                Télécharger le CV complet d&apos;Ange Précieux GANSE
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Retrouvez l&apos;intégralité des détails techniques, relevés de missions pour 26 SAEPmV, 
                forages d&apos;écoles, cursus de l&apos;Institut National de l&apos;Eau (INE-UAC) et coordonnées professionnelles.
              </p>

              {/* Verified Features Pills */}
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-mono text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Format PDF standard (207 Ko)
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  4 Pages certifiées
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-cyanAccent-400" />
                  Mise à jour 2026
                </span>
              </div>
            </div>

            {/* Right Action Box */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              
              <a
                href="/portfolio-ange-ganse/documents/CV_Ange_Precieux_GANSE.pdf"
                download="CV_Ange_Precieux_GANSE.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-2xl bg-hydro-600 hover:bg-hydro-500 text-white font-semibold text-sm sm:text-base transition-all shadow-xl shadow-hydro-900/50 hover:shadow-hydro-500/30 border border-hydro-400/40 flex items-center justify-center gap-3 text-center group"
              >
                <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                <span>Télécharger mon CV (PDF)</span>
              </a>

              <div className="flex items-center gap-2">
                <a
                  href="/portfolio-ange-ganse/documents/CV_Ange_Precieux_GANSE.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-navy-800 hover:bg-navy-700 text-slate-200 text-xs font-mono transition-colors border border-navy-700 flex items-center justify-center gap-2 text-center"
                >
                  <Eye className="w-3.5 h-3.5 text-cyanAccent-400" />
                  <span>Aperçu direct</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="py-3 px-4 rounded-xl bg-navy-800 hover:bg-navy-700 text-slate-200 text-xs font-mono transition-colors border border-navy-700 flex items-center justify-center gap-2"
                  title="Copier le lien du CV"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copier lien</span>
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
