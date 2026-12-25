'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { portfolioData } from '@/content/portfolioData';
import { 
  Menu, 
  X, 
  Download, 
  FileText, 
  Droplets, 
  Layers, 
  Compass, 
  Briefcase, 
  GraduationCap, 
  Mail,
  ChevronRight
} from 'lucide-react';

const navItems = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Profil', href: '#profil' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Réseau Hydraulique', href: '#reseau-hydraulique' },
  { label: 'Projets', href: '#projets' },
  { label: 'Parcours', href: '#parcours' },
  { label: 'Outils', href: '#logiciels' },
  { label: 'Terrain', href: '#terrain' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-navy-950/90 backdrop-blur-md border-b border-navy-800/80 shadow-lg shadow-navy-950/40 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Monogram */}
          <Link 
            href="#accueil" 
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-hydro-400 rounded-lg p-1"
            aria-label="Accueil - Ange Précieux GANSE"
          >
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-hydro-400/40 bg-navy-800 shadow-inner group-hover:border-cyanAccent-400 transition-colors">
              <img
                src={process.env.NODE_ENV === 'production' ? '/portfolio-ange-ganse/images/ange-hydraulique-lac.jpg' : '/images/ange-hydraulique-lac.jpg'}
                alt="Ange Précieux GANSE sur le terrain"
                className="w-full h-full object-cover object-[50%_35%]"
              />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyanAccent-400 shadow-[0_0_8px_#22d3ee] animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-semibold tracking-tight text-sm sm:text-base leading-tight group-hover:text-cyanAccent-300 transition-colors">
                Ange Précieux GANSE
              </span>
              <span className="text-slate-400 text-xs font-mono tracking-wide">
                Génie Civil • Eau & Assainissement
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Navigation principale">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-md text-xs xl:text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-hydro-400 ${
                    isActive 
                      ? 'text-cyanAccent-400 bg-navy-800/80 border border-hydro-500/30 shadow-sm' 
                      : 'text-slate-300 hover:text-white hover:bg-navy-800/40'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="/portfolio-ange-ganse/documents/CV_Ange_Precieux_GANSE.pdf"
              download="CV_Ange_Precieux_GANSE.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-hydro-600 hover:bg-hydro-500 text-white shadow-sm shadow-hydro-900/50 hover:shadow-hydro-500/20 transition-all border border-hydro-400/30 focus:outline-none focus:ring-2 focus:ring-hydro-400"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger CV</span>
            </a>
            
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-navy-800 hover:bg-navy-700 text-slate-200 border border-navy-700 hover:border-hydro-500/50 transition-all focus:outline-none focus:ring-2 focus:ring-hydro-400"
            >
              <Mail className="w-3.5 h-3.5 text-cyanAccent-400" />
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href="/portfolio-ange-ganse/documents/CV_Ange_Precieux_GANSE.pdf"
              download="CV_Ange_Precieux_GANSE.pdf"
              className="p-2 rounded-lg bg-hydro-600 text-white text-xs flex items-center justify-center"
              aria-label="Télécharger le CV"
            >
              <Download className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-navy-900 border border-navy-700 text-slate-300 hover:text-white hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-hydro-400"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div 
          className="fixed inset-0 top-[61px] bg-navy-950/95 backdrop-blur-xl z-40 lg:hidden border-t border-navy-800 flex flex-col justify-between p-6 animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <nav className="flex flex-col gap-2 overflow-y-auto">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg text-slate-200 hover:text-white hover:bg-navy-800/70 border border-transparent hover:border-navy-700 transition-colors font-medium text-base"
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-navy-800 flex flex-col gap-3">
            <a
              href="/portfolio-ange-ganse/documents/CV_Ange_Precieux_GANSE.pdf"
              download="CV_Ange_Precieux_GANSE.pdf"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-hydro-600 hover:bg-hydro-500 text-white font-medium text-sm transition-colors shadow-lg shadow-hydro-900/40"
            >
              <Download className="w-4 h-4" />
              <span>Télécharger mon CV (PDF)</span>
            </a>

            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-navy-800 hover:bg-navy-700 text-slate-200 font-medium text-sm border border-navy-700 transition-colors"
            >
              <Mail className="w-4 h-4 text-cyanAccent-400" />
              <span>Prendre contact</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
