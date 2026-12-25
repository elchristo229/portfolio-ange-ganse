'use client';

import React from 'react';
import Link from 'next/link';
import { portfolioData } from '@/content/portfolioData';
import { 
  Download, 
  Mail, 
  Phone, 
  Linkedin, 
  MessageSquare, 
  Droplet, 
  ShieldCheck, 
  ArrowUp 
} from 'lucide-react';

export default function Footer() {
  const { profile } = portfolioData;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-slate-400 border-t border-navy-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Identity col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-hydro-600/20 border border-hydro-500/40 flex items-center justify-center font-mono text-cyanAccent-400 font-bold text-sm">
                APG
              </div>
              <div>
                <span className="text-white font-semibold text-sm block">
                  {profile.fullName}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {profile.title}
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed">
              Spécialiste des infrastructures d&apos;eau potable (AEP / SAEPmV), forages, assainissement et modélisation de réseaux sous pression au Bénin.
            </p>

            <div className="text-[11px] font-mono text-cyanAccent-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>INE-UAC & ENSTP-UNSTIM</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Navigation Rapide
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#accueil" className="hover:text-cyanAccent-400 transition-colors">
                  Accueil & Synthèse
                </a>
              </li>
              <li>
                <a href="#profil" className="hover:text-cyanAccent-400 transition-colors">
                  Profil & Compétences
                </a>
              </li>
              <li>
                <a href="#reseau-hydraulique" className="hover:text-cyanAccent-400 transition-colors">
                  Synoptique Hydraulique
                </a>
              </li>
              <li>
                <a href="#projets" className="hover:text-cyanAccent-400 transition-colors">
                  Études de Cas Réelles (26 SAEPmV)
                </a>
              </li>
              <li>
                <a href="#parcours" className="hover:text-cyanAccent-400 transition-colors">
                  Parcours & Expériences
                </a>
              </li>
              <li>
                <a href="#terrain" className="hover:text-cyanAccent-400 transition-colors">
                  Photographies de Terrain
                </a>
              </li>
            </ul>
          </div>

          {/* Documents & Direct actions */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Documents & Références
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="/portfolio-ange-ganse/documents/CV_Ange_Precieux_GANSE.pdf"
                  download="CV_Ange_Precieux_GANSE.pdf"
                  className="inline-flex items-center gap-1.5 text-cyanAccent-300 hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Télécharger le CV officiel (PDF)</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyanAccent-400 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>Profil LinkedIn vérifié</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Discussion WhatsApp instantanée</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact coordinates */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Contact & Adresse
            </h4>
            <div className="space-y-2 text-xs font-mono">
              <p className="text-slate-300">{profile.location}</p>
              <p className="text-slate-400">{profile.postalBox}</p>
              <p>
                <a href={`mailto:${profile.email}`} className="text-cyanAccent-400 hover:underline">
                  {profile.email}
                </a>
              </p>
              <p className="text-slate-300">+229 01 61 81 68 04</p>
            </div>
          </div>

        </div>

        {/* Bottom copyright & top trigger */}
        <div className="pt-8 border-t border-navy-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-400">
          <div>
            © {currentYear} GANSE Kpènoussè Ange Précieux. Tous droits réservés.
          </div>

          <div className="flex items-center gap-4">
            <span>Conçu avec rigueur & respect des données certifiées</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-slate-300 hover:text-white transition-colors border border-navy-800 flex items-center gap-1"
              aria-label="Retour en haut de page"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Haut de page</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
