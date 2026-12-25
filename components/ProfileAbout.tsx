'use client';

import React from 'react';
import Image from 'next/image';
import { portfolioData } from '@/content/portfolioData';
import { 
  CheckCircle2, 
  MapPin, 
  Mail, 
  Phone, 
  Globe2, 
  Car, 
  FileCheck, 
  GraduationCap, 
  Building, 
  Calendar,
  Layers,
  Award,
  Sparkles
} from 'lucide-react';

export default function ProfileAbout() {
  const { profile } = portfolioData;

  return (
    <section id="profil" className="py-20 md:py-28 relative bg-navy-950/60 border-b border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-hydro-500/10 text-cyanAccent-400 border border-cyanAccent-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-cyanAccent-400" />
            SECTION 02 • PROFIL & PRÉSENTATION
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Ingénieur en Génie Civil, tourné vers l&apos;action de terrain et la rigueur d&apos;étude
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl">
            Une formation de haut niveau en Hydraulique & Assainissement alliée à une pratique opérationnelle des chantiers d&apos;adduction d&apos;eau en République du Bénin.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Narrative Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-slate-300">
            
            <div className="p-6 rounded-2xl bg-navy-900/70 border border-navy-800 space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyanAccent-400" />
                Positionnement Professionnel
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {profile.aboutShort}
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Issu de l&apos;<strong>Institut National de l&apos;Eau (INE-UAC)</strong> pour le Master Professionnel et de l&apos;<strong>École Nationale Supérieure des Travaux Publics d&apos;Abomey (ENSTP-UNSTIM)</strong> pour la Licence Professionnelle, j&apos;ai développé une expertise polyvalente mêlant calculs hydrauliques (dimensionnement en charge, pertes de charge, débit critique), cartographie SIG et conduite rigoureuse des levés topographiques.
              </p>
            </div>

            {/* 4 Pillars of Value Proposition */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-navy-900/40 border border-navy-800/80 hover:border-hydro-500/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-hydro-500/10 text-cyanAccent-400 flex items-center justify-center font-bold text-xs font-mono mb-2">
                  01
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">Réseaux d&apos;Eau Potable (AEP)</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Conception des vues en plan, profils en long, cahiers des nœuds et pièces spéciales pour 26 SAEPmV (Borgou/Alibori).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-navy-900/40 border border-navy-800/80 hover:border-hydro-500/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-hydro-500/10 text-cyanAccent-400 flex items-center justify-center font-bold text-xs font-mono mb-2">
                  02
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">Hydrogéologie & Forages</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Supervision de forages, essais de pompage par paliers, calcul des rabattements et mise en place de PEA (157 écoles).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-navy-900/40 border border-navy-800/80 hover:border-hydro-500/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-hydro-500/10 text-cyanAccent-400 flex items-center justify-center font-bold text-xs font-mono mb-2">
                  03
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">SIG & Géomatique Appliquée</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Pratique avancée de QGIS, ArcGIS, QField et GPS différentiel pour l&apos;inventaire et le calage des tracés.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-navy-900/40 border border-navy-800/80 hover:border-hydro-500/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-hydro-500/10 text-cyanAccent-400 flex items-center justify-center font-bold text-xs font-mono mb-2">
                  04
                </div>
                <h4 className="text-sm font-semibold text-white mb-1">Assainissement & STEP</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Maîtrise théorique et technique du traitement des eaux ménagères/industrielles et du drainage pluvial urbain.
                </p>
              </div>
            </div>

            {/* Languages and Interests */}
            <div className="p-5 rounded-xl bg-navy-900/50 border border-navy-800">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Compétences Linguistiques & Mobilité
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {profile.languages.map((lang, idx) => (
                  <div key={idx} className="bg-navy-950 p-2.5 rounded-lg border border-navy-800/60">
                    <span className="text-xs font-semibold text-white block">{lang.name}</span>
                    <span className="text-[11px] text-slate-400 line-clamp-1">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Key Identity Specs Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Identity Sheet Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-navy-900 to-navy-950 border border-navy-800 shadow-xl">
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-navy-800">
                <div className="w-10 h-10 rounded-xl bg-hydro-600/20 text-cyanAccent-400 border border-cyanAccent-500/30 flex items-center justify-center">
                  <FileCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Fiche d&apos;Identité Professionnelle</h3>
                  <p className="text-xs text-slate-400 font-mono">Certifiée conforme au CV</p>
                </div>
              </div>

              <dl className="space-y-3.5 text-xs">
                <div className="flex justify-between items-center py-1.5 border-b border-navy-850">
                  <dt className="text-slate-400 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-hydro-400" />
                    Nom complet
                  </dt>
                  <dd className="font-medium text-white font-mono text-right">{profile.fullName}</dd>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-navy-850">
                  <dt className="text-slate-400 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-hydro-400" />
                    Formation Bac+5
                  </dt>
                  <dd className="font-medium text-cyanAccent-300 text-right">Master Pro INE-UAC (2026)</dd>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-navy-850">
                  <dt className="text-slate-400 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-hydro-400" />
                    Formation Bac+3
                  </dt>
                  <dd className="font-medium text-slate-300 text-right">Licence Pro ENSTP (2023)</dd>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-navy-850">
                  <dt className="text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-hydro-400" />
                    Résidence
                  </dt>
                  <dd className="font-medium text-white text-right">{profile.location}</dd>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-navy-850">
                  <dt className="text-slate-400 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-hydro-400" />
                    Email direct
                  </dt>
                  <dd className="font-medium text-cyanAccent-400 text-right font-mono select-all">
                    {profile.email}
                  </dd>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-navy-850">
                  <dt className="text-slate-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-hydro-400" />
                    Téléphones
                  </dt>
                  <dd className="font-medium text-slate-300 text-right font-mono">
                    +229 01 61 81 68 04
                  </dd>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-navy-850">
                  <dt className="text-slate-400 flex items-center gap-1.5">
                    <Car className="w-3.5 h-3.5 text-hydro-400" />
                    Mobilité
                  </dt>
                  <dd className="font-medium text-emerald-400 text-right">{profile.drivingLicense}</dd>
                </div>

                <div className="flex justify-between items-center py-1.5">
                  <dt className="text-slate-400 flex items-center gap-1.5">
                    <Globe2 className="w-3.5 h-3.5 text-hydro-400" />
                    Nationalité
                  </dt>
                  <dd className="font-medium text-white text-right">{profile.nationality}</dd>
                </div>
              </dl>
            </div>

            {/* Field highlight callout */}
            <div className="relative rounded-2xl overflow-hidden border border-navy-800 bg-navy-950 p-5">
              <div className="flex items-start gap-4">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-cyanAccent-500/30">
                  <Image
                    src={process.env.NODE_ENV === 'production' ? '/portfolio-ange-ganse/images/ange-pont-geniecivil.jpg' : '/images/ange-pont-geniecivil.jpg'}
                    alt="Ange Précieux GANSE sur chantier de franchissement"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-mono text-cyanAccent-400 uppercase tracking-wider block">
                    Expérience Terrain
                  </span>
                  <h4 className="text-xs font-semibold text-white">
                    Connaissance directe des réalités de chantier
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Levés topographiques, implantation au GPS différentiel, suivi de pose sous tranchée et contrôle des essais hydrodynamiques.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
