# Portfolio Professionnel — Ange Précieux GANSE
### Ingénieur en Génie Civil • Option Hydraulique & Assainissement

Vitrine numérique d'expertise technique conçue sur-mesure pour **GANSE Kpènoussè Ange Précieux**, titulaire d'un Master Professionnel en Génie Civil (Option Hydraulique et Assainissement) de l'Institut National de l'Eau (**INE - UAC**) et d'une Licence Professionnelle de l'**ENSTP-UNSTIM**.

---

## 🌊 1. Concept & Direction Artistique

- **Concept créatif :** *« L’ingénierie de l’eau en mouvement »* — alliance entre la rigueur de calcul d'un bureau d'études hydrauliques et l'élégance contemporaine d'une identité d'ingénieur international.
- **Palette chromatique normalisée :**
  - **Bleu nuit profond (`#030A14` / `#0A192F`) :** Confiance, stabilité et profondeur.
  - **Bleu hydraulique (`#0284C7` / `#0EA5E9`) :** Flux sous pression, réseaux d'eau.
  - **Cyan lumineux (`#22D3EE`) :** Accents interactifs, lignes de cote et télémétrie.
  - **Vert écologique (`#10B981`) :** Assainissement durable et protection des ressources.
  - **Ardoise technique (`#64748B` / `#334155`) :** Données chiffrées, équations et légendes.
- **Authenticité 100% garantie :** Aucune donnée inventée. L'ensemble des 26 SAEPmV, des forages pour 157 écoles (PEPEC), des cursus INE-UAC / ENSTP, des logiciels et des photographies de terrain proviennent directement des pièces fournies par Ange Précieux GANSE.

---

## 🚀 2. Architecture & Composants Réalisés

```text
├── app/
│   ├── api/contact/route.ts       # Endpoint de traitement & validation du formulaire
│   ├── globals.css                # Styles globaux, polices, scrollbar technique & a11y
│   ├── layout.tsx                 # Métadonnées SEO, OpenGraph & Données structurées JSON-LD Schema.org
│   ├── page.tsx                   # Page principale assemblant les 13 sections
│   ├── robots.ts                  # Directives d'indexation pour moteurs de recherche
│   └── sitemap.ts                 # Sitemap XML dynamique
├── components/
│   ├── Navbar.tsx                 # Navigation persistante, monogramme APG, menu mobile accessible
│   ├── Hero.tsx                   # Hero asymétrique avec portrait en HUD technique & métriques clés
│   ├── ProfileAbout.tsx           # Présentation authentique, 4 piliers d'expertise & fiche certifiée
│   ├── HydraulicNetworkVisualizer.tsx # Synoptique interactif du cycle de l'eau avec calculs et lignes piézométriques
│   ├── SkillsMatrix.tsx           # Compétences classées par familles avec niveaux pratiques réels
│   ├── ProjectsPortfolio.tsx      # Galerie de projets avec filtres (26 SAEPmV, PEPEC 157 écoles, etc.)
│   ├── ProjectModal.tsx           # Fiche d'étude de cas détaillée (contexte, tâches, livrables, outils)
│   ├── ExperienceTimeline.tsx     # Chronologie distinguant poste de Technicien Supérieur vs stages
│   ├── EducationSection.tsx       # Diplômes universitaires (Master INE-UAC, Licence ENSTP, Bac D)
│   ├── SoftwareTools.tsx          # Matrice des logiciels avec usage réel documenté (AutoCAD, Covadis, EPANET, QGIS...)
│   ├── FieldGallery.tsx           # Galerie éditoriale des photos authentiques de terrain annotées
│   ├── ValuesVision.tsx           # Principes directeurs d'action et éthique de l'eau
│   ├── CvDownloadSection.tsx      # Téléchargement direct sécurisé du CV officiel en PDF (207 Ko)
│   ├── ContactSection.tsx         # Coordonnées réelles (Email, Téléphones, WhatsApp direct, LinkedIn) & Formulaire validé
│   ├── Footer.tsx                 # Pied de page d'ingénierie avec copyright dynamique et liens secondaires
│   └── HydraulicBackground.tsx   # Courbes topographiques et trame hydraulique vectorielle discrète
├── content/
│   └── portfolioData.ts           # Source de données unique, centralisée et typée TypeScript
├── public/
│   ├── documents/
│   │   └── CV_Ange_Precieux_GANSE.pdf # CV officiel au format PDF
│   └── images/
│       ├── ange-portrait.jpg          # Portrait principal recadré sur le pont métallique
│       ├── ange-pont-geniecivil.jpg   # Photographie plein pied sur l'ouvrage de franchissement
│       └── ange-hydraulique-lac.jpg   # Photographie d'intervention en pirogue sur plan d'eau
├── tailwind.config.js             # Configuration des tokens de couleur hydrauliques et animations
└── tsconfig.json                  # Configuration TypeScript stricte
```

---

## 🛠️ 3. Installation & Démarrage Local

### Prérequis
- **Node.js** (v18.0 ou supérieure, testé avec succès sur v24.18)
- **npm** (v10 ou supérieure)

### Commandes

```bash
# 1. Cloner ou se placer dans le répertoire du projet
cd "Portfolio Ange"

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement local
npm run dev

# 4. Ouvrir dans votre navigateur
# Rendez-vous sur : http://localhost:3000
```

### Pour compiler et tester le build de production :

```bash
npm run build
npm run start
```

---

## 🌐 4. Déploiement en Production

Le projet est nativement optimisé pour un déploiement instantané :

### Option A — Déploiement sur Vercel (Recommandé)
1. Pousser le code sur un dépôt GitHub ou GitLab.
2. Importer le dépôt sur [Vercel](https://vercel.com).
3. Le framework Next.js sera détecté automatiquement. Cliquer sur **Deploy**.

### Option B — Déploiement sur Netlify / Cloudflare Pages / VPS
- Pour un serveur Node.js classique : exécuter `npm run build` puis lancer `npm run start` via PM2 ou Docker.
- Pour un export 100% statique (HTML/CSS/JS) : ajouter `output: 'export'` dans `next.config.mjs` et exécuter `npm run build` pour générer le dossier `out/`.

---

## 🔒 5. Sécurité, Performance & Accessibilité

- **WCAG 2.2 niveau AA :** Contrastes validés, navigation au clavier (Touche Échap pour les fenêtres modales, indicateurs de focus visibles).
- **SEO & Référencement :** Balises OpenGraph complètes, flux Twitter Cards, balises sémantiques `<main>`, `<nav>`, `<article>`, `<header>`, et script JSON-LD `Person` & `CivilEngineer`.
- **Performance :** Polices système optimisées, zéro dépendance superflue, images redimensionnées et compressées au format moderne.
- **Respect du confort visuel :** Prise en charge automatique de la préférence utilisateur `prefers-reduced-motion`.

---

© 2026 GANSE Kpènoussè Ange Précieux. Tous droits réservés.
