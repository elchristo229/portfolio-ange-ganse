'use client';

import React, { useState } from 'react';
import { 
  Activity, 
  Droplet, 
  ArrowRight, 
  Info, 
  Cpu, 
  Layers, 
  Sliders, 
  Gauge, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

interface NetworkNode {
  id: string;
  name: string;
  type: 'captage' | 'exhaure' | 'adduction' | 'stockage' | 'distribution' | 'assainissement';
  label: string;
  elevation: string;
  pressure: string;
  flow: string;
  diameter: string;
  description: string;
  engineeringFormula: string;
  projectContext: string;
  tools: string[];
}

const networkNodes: NetworkNode[] = [
  {
    id: 'captage',
    name: '01. Captage & Forage Hydrogéologique',
    type: 'captage',
    label: 'Forage d’eau souterraine',
    elevation: 'Z = +14.20 m NGB',
    pressure: 'Niveau statique: -18.50 m',
    flow: 'Q_expl = 12.0 m³/h',
    diameter: 'Tubage PVC Ø 125/140 mm',
    description: 'Captage des nappes profondes du socle ou du sédimentaire. Supervision du forage, tubage crépiné, massif filtrant en gravier de quartz sélectionné et développement par air-lift.',
    engineeringFormula: 'Rabattement spécifique s = Sw / Q (Interprétation Theis & Cooper-Jacob sous Excel)',
    projectContext: 'Suivi de 32 forages neufs et réhabilités avec essais de pompage par paliers pour le Projet PEPEC (157 écoles).',
    tools: ['Sonde piézométrique', 'Chronomètre & bac jaugeur', 'Excel (Dépouillement)', 'KoboCollect']
  },
  {
    id: 'exhaure',
    name: '02. Station d’Exhaure & Pompage',
    type: 'exhaure',
    label: 'Groupe motopompe immergé',
    elevation: 'Z_pompe = -42.00 m',
    pressure: 'HMT = 68.50 mCE',
    flow: 'Q_pompe = 15.0 m³/h',
    diameter: 'Colonne refoulement acier/PEHD DN 63',
    description: 'Élévation de l’eau brute jusqu’au réservoir de tête. Détermination du point de fonctionnement de la pompe et protection contre les coups de bélier.',
    engineeringFormula: 'HMT = H_géo + ΔH_linéaire + ΔH_singulière + P_résiduelle',
    projectContext: 'Étude d’implantation et calage hydraulique des équipements d’exhaure sur les 26 SAEPmV (Borgou/Alibori).',
    tools: ['AutoCAD', 'Covadis', 'EPANET', 'Abaques hydrauliques']
  },
  {
    id: 'adduction',
    name: '03. Conduite d’Adduction sous Pression',
    type: 'adduction',
    label: 'Conduite de refoulement / adduction',
    elevation: 'Profil en long calé au GPS',
    pressure: 'Pression nominale PN 16 / PN 10',
    flow: 'Vitesse d’écoulement: 0.95 m/s',
    diameter: 'PEHD 100 / PVC-BO DN 110-160 mm',
    description: 'Transport de l’eau brute ou traitée sur plusieurs kilomètres vers les localités bénéficiaires. Calage altimétrique des points hauts (ventouses automatiques) et des points bas (vannes de vidange).',
    engineeringFormula: 'Perte de charge unitaire j (Hazen-Williams: J = 10.67 · Q^1.852 / (C^1.852 · D^4.87))',
    projectContext: 'Production des vues en plan, profils en long hydrauliques et cahiers des nœuds sous AutoCAD/Covadis pour 26 SAEPmV.',
    tools: ['AutoCAD', 'Covadis', 'GPS Différentiel GNSS', 'QGIS']
  },
  {
    id: 'stockage',
    name: '04. Réservoir Surélevé & PEA',
    type: 'stockage',
    label: 'Château d’eau métallique / B.A.',
    elevation: 'Cuvette radier: Z = +38.50 m NGB',
    pressure: 'Charge piézométrique amont disponible',
    flow: 'Volume utile: 50 à 150 m³',
    diameter: 'Trop-plein & vidange DN 110 mm',
    description: 'Régulation volumétrique et mise en charge gravitaire du réseau de distribution. Sécurisation de l’autonomie en eau potable pour les périodes de pointe et coupures énergétiques.',
    engineeringFormula: 'Capacité de stockage: V = K · Q_jour (généralement 25% à 50% de la consommation journalière de pointe)',
    projectContext: 'Supervision de l’implantation et génie civil de 32 Postes d’Eau Autonomes (PEA) compacts démontables.',
    tools: ['Calculs de génie civil', 'Plans de coffrage', 'Excel métrés']
  },
  {
    id: 'distribution',
    name: '05. Réseau de Distribution & Bornes-Fontaines',
    type: 'distribution',
    label: 'Réseau maillé / ramifié multi-villages',
    elevation: 'Cotes terrain naturel Z = +12 à +25 m',
    pressure: 'Pression minimale au sol: > 10 mCE',
    flow: 'Pointe horaire: Cp = 1.8 à 2.2',
    diameter: 'PVC / PEHD DN 90, 75, 63, 50 mm',
    description: 'Desserte des bornes-fontaines, branchements particuliers et points de desserte d’écoles. Équilibrage des pressions pour éviter ruptures et sous-pressions.',
    engineeringFormula: 'Loi des nœuds Σ Q_in = Σ Q_out & Loi des mailles Σ ΔH = 0 (Hardy Cross / EPANET)',
    projectContext: 'Établissement des cahiers des nœuds complets (tés, coudes, cônes, vannes de sectionnement) validés par IGIP-Afrique.',
    tools: ['AutoCAD', 'EPANET', 'Covadis', 'QGIS']
  },
  {
    id: 'assainissement',
    name: '06. Assainissement, Drainage & STEP',
    type: 'assainissement',
    label: 'Traitement des effluents & évacuation pluviale',
    elevation: 'Pente gravitaire: 0.5% à 1.5%',
    pressure: 'Écoulement à surface libre (Régime uniforme)',
    flow: 'Capacité nominale dalots & fossés',
    diameter: 'Collecteurs circulaires & dalots préfabriqués',
    description: 'Évacuation rationnelle des eaux pluviales et traitement des eaux usées ménagères afin de prévenir la pollution des nappes et les risques d’inondation.',
    engineeringFormula: 'Formule de Manning-Strickler: V = K_s · R_h^(2/3) · I^(1/2) & Formule rationnelle Q = C · I · A',
    projectContext: 'Enseignements approfondis à l’Institut National de l’Eau (INE-UAC) sur la conception des STEP et du drainage urbain.',
    tools: ['Manning-Strickler', 'QGIS bassins versants', 'Covadis VRD']
  }
];

export default function HydraulicNetworkVisualizer() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('captage');
  const activeNode = networkNodes.find(n => n.id === selectedNodeId) || networkNodes[0];

  return (
    <section id="reseau-hydraulique" className="py-20 md:py-28 relative bg-navy-900/50 border-b border-navy-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-cyanAccent-500/10 text-cyanAccent-400 border border-cyanAccent-500/20">
            <Activity className="w-3.5 h-3.5" />
            SECTION 03 • SYNOPTIQUE HYDRAULIQUE INTERACTIF
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            De la ressource souterraine à la distribution sous pression
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-3xl">
            Explorez le schéma technique d&apos;un système complet d&apos;alimentation en eau potable et d&apos;assainissement. 
            Sélectionnez un ouvrage pour consulter les calculs hydrauliques et le contexte des projets réels traités par Ange Précieux GANSE.
          </p>
        </div>

        {/* Network Pipeline Stepper on Mobile & Desktop */}
        <div className="mb-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-navy-700">
          <div className="flex items-center min-w-[700px] gap-2 p-1.5 rounded-2xl bg-navy-950/80 border border-navy-800">
            {networkNodes.map((node, index) => {
              const isSelected = selectedNodeId === node.id;
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`flex-1 py-3 px-3 rounded-xl text-left transition-all relative flex flex-col gap-1 border focus:outline-none focus:ring-2 focus:ring-hydro-400 ${
                    isSelected
                      ? 'bg-hydro-600/20 border-cyanAccent-400/80 text-white shadow-lg shadow-hydro-950/40'
                      : 'bg-navy-900/40 border-navy-800 text-slate-400 hover:text-slate-200 hover:bg-navy-900/70'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyanAccent-400">
                      Étape 0{index + 1}
                    </span>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-cyanAccent-400 animate-ping" />
                    )}
                  </div>
                  <span className="text-xs font-semibold line-clamp-1">
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Hydraulic HUD Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Visual Diagram Representation */}
          <div className="lg:col-span-7 bg-navy-950 rounded-2xl border border-navy-800 p-6 shadow-2xl relative overflow-hidden">
            
            {/* SVG Engineering Flowchart */}
            <div className="flex items-center justify-between mb-4 border-b border-navy-800/80 pb-3">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-cyanAccent-400" />
                <span className="text-xs font-mono text-slate-300 font-semibold uppercase">
                  Schéma de principe hydraulique & Ligne piézométrique
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                PROJET TYPE SAEPmV / PEPEC
              </span>
            </div>

            {/* Interactive SVG Diagram */}
            <div className="relative w-full aspect-[16/9] bg-gradient-to-b from-navy-900/80 to-navy-950 rounded-xl border border-navy-800/60 p-4 flex flex-col justify-between overflow-hidden">
              
              {/* Background technical grid */}
              <div 
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, #38bdf8 1px, transparent 1px),
                    linear-gradient(to bottom, #38bdf8 1px, transparent 1px)
                  `,
                  backgroundSize: '24px 24px'
                }}
              />

              {/* Water Flow Line Simulation */}
              <svg 
                className="absolute inset-0 w-full h-full pointer-events-none" 
                viewBox="0 0 600 300"
                preserveAspectRatio="none"
              >
                {/* Ground profile */}
                <path 
                  d="M 20 230 Q 150 210, 300 220 T 580 200" 
                  fill="none" 
                  stroke="#334155" 
                  strokeWidth="2" 
                  strokeDasharray="4 2"
                />
                
                {/* Hydraulic Piezometric line */}
                <path 
                  d="M 50 190 L 150 140 L 250 120 L 370 70 L 480 160 L 570 180" 
                  fill="none" 
                  stroke="#0284c7" 
                  strokeWidth="2" 
                />

                {/* Dynamic animated flow pulse */}
                <path 
                  d="M 50 240 L 150 220 L 250 210 L 370 90 L 480 200 L 570 210" 
                  fill="none" 
                  stroke="#22d3ee" 
                  strokeWidth="3" 
                  strokeDasharray="8 6"
                  className="animate-flow-line"
                />
              </svg>

              {/* Visual Nodes Placed over diagram */}
              <div className="relative z-10 grid grid-cols-6 gap-1 h-full items-center text-center">
                {networkNodes.map((n, i) => {
                  const isCurrent = n.id === selectedNodeId;
                  return (
                    <button
                      key={n.id}
                      onClick={() => setSelectedNodeId(n.id)}
                      className={`flex flex-col items-center justify-center p-1.5 rounded-lg transition-all ${
                        isCurrent 
                          ? 'scale-110 bg-hydro-500/30 border border-cyanAccent-400 text-white shadow-lg' 
                          : 'opacity-70 hover:opacity-100 text-slate-400'
                      }`}
                      style={{
                        transform: `translateY(${i === 3 ? '-20px' : i === 0 ? '20px' : '0px'})`
                      }}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold mb-1 transition-colors ${
                        isCurrent 
                          ? 'bg-cyanAccent-400 text-navy-950 shadow-[0_0_12px_#22d3ee]' 
                          : 'bg-navy-800 text-slate-300 border border-navy-700'
                      }`}>
                        0{i+1}
                      </div>
                      <span className="text-[10px] font-mono tracking-tighter truncate w-full">
                        {n.label.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Diagram Live Telemetry footer */}
              <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-navy-800/80">
                <span className="text-cyanAccent-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyanAccent-400 animate-pulse" />
                  RÉSEAU SOUS PRESSION ACTIVE
                </span>
                <span className="text-slate-400">
                  {activeNode.pressure}
                </span>
              </div>

            </div>

            {/* Quick Metrics of Active Node */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              <div className="p-3 rounded-xl bg-navy-900 border border-navy-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">Cote Altit. (Z)</span>
                <span className="text-xs font-mono font-bold text-white">{activeNode.elevation}</span>
              </div>
              <div className="p-3 rounded-xl bg-navy-900 border border-navy-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">Régime / Débit</span>
                <span className="text-xs font-mono font-bold text-cyanAccent-300">{activeNode.flow}</span>
              </div>
              <div className="p-3 rounded-xl bg-navy-900 border border-navy-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">Diamètre Type</span>
                <span className="text-xs font-mono font-bold text-white">{activeNode.diameter}</span>
              </div>
              <div className="p-3 rounded-xl bg-navy-900 border border-navy-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase block">Charge / Pression</span>
                <span className="text-xs font-mono font-bold text-emerald-400">{activeNode.pressure}</span>
              </div>
            </div>

          </div>

          {/* Right Engineering Data Sheet */}
          <div className="lg:col-span-5 bg-navy-950 rounded-2xl border border-navy-800 p-6 flex flex-col gap-5 shadow-2xl">
            
            <div className="border-b border-navy-800 pb-3">
              <div className="flex items-center justify-between text-xs font-mono text-cyanAccent-400 mb-1">
                <span>FICHE TECHNIQUE NORMALISÉE</span>
                <span className="px-2 py-0.5 rounded bg-navy-800 text-[10px] border border-navy-700">
                  REF: {activeNode.id.toUpperCase()}-2026
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">
                {activeNode.name}
              </h3>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider">
                Description de l&apos;Ouvrage & Fonction
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeNode.description}
              </p>
            </div>

            {/* Engineering Formula */}
            <div className="p-3.5 rounded-xl bg-navy-900 border border-hydro-500/20 space-y-1">
              <span className="text-[11px] font-mono text-cyanAccent-400 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                Formule & Règle de Calcul d&apos;Ingénierie
              </span>
              <p className="text-xs font-mono text-slate-200">
                {activeNode.engineeringFormula}
              </p>
            </div>

            {/* Real Project Context */}
            <div className="p-3.5 rounded-xl bg-navy-900/60 border border-navy-800 space-y-1">
              <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Application Réelle dans le Parcours d&apos;Ange
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeNode.projectContext}
              </p>
            </div>

            {/* Tools mobilized */}
            <div>
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2">
                Outils & Logiciels Mobilisés
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeNode.tools.map((tool, idx) => (
                  <span 
                    key={idx} 
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-navy-900 border border-navy-800 text-slate-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
