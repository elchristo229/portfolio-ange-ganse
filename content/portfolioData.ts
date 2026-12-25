export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'aep' | 'forages' | 'topographie' | 'reseaux';
  categoryLabel: string;
  organization: string;
  clientOrControl?: string;
  period: string;
  type: 'professionnel' | 'stage_academique' | 'stage_perfectionnement';
  typeLabel: string;
  location: string;
  context: string;
  objective: string;
  challenges: string[];
  tasks: string[];
  tools: string[];
  deliverables: string[];
  impact: string;
  badge: string;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  controlOffice?: string;
  projectTitle?: string;
  location: string;
  contractType: 'Emploi / Contrat' | 'Stage académique' | 'Stage professionnel';
  summary: string;
  responsibilities: string[];
  technologies: string[];
  isHighlighted?: boolean;
}

export interface EducationItem {
  year: string;
  degree: string;
  institution: string;
  field: string;
  description: string;
  location: string;
  badge?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    levelDescription: string;
    tags: string[];
  }[];
}

export interface SoftwareTool {
  name: string;
  category: 'DAO / CAO' | 'Modélisation Hydraulique' | 'SIG & Géomatique' | 'Collecte & Terrain' | 'Bureautique & Données';
  description: string;
  documentedUsage: string;
  badge: string;
}

export interface FieldPhoto {
  id: string;
  title: string;
  src: string;
  context: string;
  activity: string;
  equipment: string;
  description: string;
  technicalRole: string;
}

export const portfolioData = {
  profile: {
    fullName: "GANSE Kpènoussè Ange Précieux",
    shortName: "Ange Précieux GANSE",
    initials: "APG",
    title: "Master Professionnel en Génie Civil",
    specialty: "Option Hydraulique & Assainissement",
    tagline: "Concevoir des infrastructures fiables, maîtriser les flux hydrauliques et bâtir un assainissement durable.",
    aboutShort: "Ingénieur en Génie Civil spécialisé en Hydraulique et Assainissement, diplômé de l'Institut National de l'Eau (INE-UAC) et de l'ENSTP-UNSTIM. Fort d'une expérience concrète sur des projets majeurs d'alimentation en eau potable (SAEPmV) et d'adduction en milieu rural et périurbain au Bénin.",
    aboutFull: `Professionnel rigoureux, doté d'une solide formation théorique et d'une pratique éprouvée sur le terrain, je conjugue compétences en calcul hydraulique, géomatique (SIG), topographie appliquée et suivi technique d'ouvrages. 

Mon parcours m'a amené à participer activement à la conception et au suivi de 26 Systèmes d'Approvisionnement en Eau Potable Multi-Villages (SAEPmV) dans les départements du Borgou et de l'Alibori, ainsi qu'au suivi de forages, d'essais de pompage hydrodynamiques et de Postes d'Eau Autonomes (PEA) pour 157 écoles béninoises (Projet PEPEC).

Passionné par la gestion intégrée des ressources en eau, la résilience des réseaux et l'accès universel à l'eau potable, je mets ma rigueur d'ingénieur au service des bureaux d'études, entreprises du BTP et institutions du secteur de l'eau.`,
    drivingLicense: "Permis Catégorie B",
    birthInfo: "Né le 05 Novembre 2001 à Ouaké (Bénin)",
    nationality: "Béninoise",
    civilStatus: "Célibataire",
    location: "Cotonou, Bénin",
    postalBox: "10 BP 105 Cotonou - BÉNIN",
    phones: ["+229 01 61 81 68 04", "+229 01 41 23 48 64"],
    primaryPhone: "+229 01 61 81 68 04",
    whatsappLink: "https://wa.me/2290161816804",
    email: "ganseangeprecieux@gmail.com",
    linkedin: "https://www.linkedin.com/in/ange-précieux-ganse-39b5282a7",
    languages: [
      { name: "Français", level: "Courant (langue de travail et de formation)" },
      { name: "Fon", level: "Langue maternelle" },
      { name: "Mahi", level: "Courant" },
      { name: "Anglais", level: "Notions techniques / Débutant" }
    ],
    interests: ["Sport (Football)", "Musique", "Jeux de réflexion", "Voyages & découvertes"]
  },

  keyMetrics: [
    { value: "26", label: "Systèmes SAEPmV", detail: "Études de réseaux Borgou & Alibori" },
    { value: "157", label: "Écoles ciblées", detail: "Projet PEPEC & Postes d'Eau Autonomes" },
    { value: "32", label: "Forages suivis", detail: "Développement & essais de pompage" },
    { value: "5+", label: "Missions de terrain", detail: "Levés topo, pose de conduites, SIG" }
  ],

  projects: [
    {
      id: "saepmv-borgou-alibori",
      title: "Études de réseaux hydrauliques de 26 SAEPmV",
      subtitle: "Systèmes d’Approvisionnement en Eau Potable Multi-Villages dans le Borgou et l’Alibori",
      category: "aep",
      categoryLabel: "Alimentation en Eau Potable (AEP)",
      organization: "GRANDS TRAVAUX ET RÉALISATIONS SARL",
      clientOrControl: "Bureau de contrôle : IGIP-AFRIQUE",
      period: "Juin 2024 – Janvier 2025",
      type: "professionnel",
      typeLabel: "Projet Professionnel (Technicien Supérieur)",
      location: "Départements du Borgou et de l’Alibori, Bénin",
      context: "Projet national d'envergure visant la réalisation de 26 systèmes d’approvisionnement en eau potable multi-villages pour sécuriser l'alimentation en eau potable de dizaines de localités rurales.",
      objective: "Modéliser et produire l'ensemble des pièces graphiques, profils en long et cahiers des nœuds des réseaux de distribution et d'adduction sous pression.",
      challenges: [
        "Étendue géographique multi-villages avec fortes contraintes topographiques",
        "Précision requise pour le tracé des conduites et le calage altimétrique des ouvrages",
        "Coordination étroite avec le bureau de contrôle international IGIP-Afrique"
      ],
      tasks: [
        "Participation active aux levés topographiques sur le terrain le long des corridors de réseau",
        "Production assistée par ordinateur des vues en plan détaillées des réseaux d'adduction et de distribution",
        "Établissement des profils en long hydrauliques (détermination des points hauts pour ventouses et points bas pour vidanges)",
        "Conception rigoureuse des cahiers des nœuds (pièces spéciales : tés, cônes, vannes de sectionnement, coudes)",
        "Mise en page normalisée des pièces graphiques d'exécution pour validation par le bureau de contrôle"
      ],
      tools: ["AutoCAD", "Covadis", "GPS Différentiel", "QGIS", "Excel"],
      deliverables: [
        "Plans de récolement et vues en plan des tracés",
        "Profils en long avec lignes piézométriques et cotes de pose",
        "Cahiers des nœuds détaillés avec nomenclature des pièces de raccordement"
      ],
      impact: "Validation technique des dossiers d'exécution et sécurisation de l'approvisionnement en eau pour les populations rurales du Borgou et de l'Alibori.",
      badge: "Étude d'Exécution & DAO"
    },
    {
      id: "pepec-ecoles-cantines",
      title: "Projet Eau Potable pour Écoles à Cantines (PEPEC)",
      subtitle: "157 écoles dotées en eau potable – Forages neufs, réhabilitations et 32 Postes d’Eau Autonomes",
      category: "forages",
      categoryLabel: "Hydrogéologie & Forages",
      organization: "SOCIÉTÉ D’INGÉNIERIE ET DE GÉOPHYSIQUE DES EAUX ET MINES (SIGEM SARL)",
      clientOrControl: "Groupement SAFRICAS / GAMA GROUPE SARL",
      period: "Mai 2023 – Juillet 2023",
      type: "stage_academique",
      typeLabel: "Stage Académique de Licence Professionnelle",
      location: "9 Départements de la République du Bénin",
      context: "Programme stratégique assurant la disponibilité continue en eau potable pour les cantines scolaires de 157 écoles : réhabilitation de 15 forages existants, foration de 17 nouveaux ouvrages, fourniture de 32 Postes d'Eau Autonomes (PEA) compacts et raccordements au réseau.",
      objective: "Superviser les opérations hydrogéologiques de soufflage, développement et essais de pompage par paliers, et garantir la conformité qualitative et quantitative de la ressource exploitée.",
      challenges: [
        "Dispersion spatiale sur 9 départements avec des contextes géologiques variés (socle cristallin et sédimentaire)",
        "Régularité des mesures de rabattement au cours des essais de pompage longue durée",
        "Traitement rigoureux des données pour déterminer les débits critiques d'exploitation"
      ],
      tasks: [
        "Suivi et contrôle sur site des opérations de développement à l'air-lift et de pompage d'essai sur forages équipés de PMH",
        "Mesures piézométriques au rabattement et à la remontée (méthode de Theis / Cooper-Jacob)",
        "Traitement, numérisation et interprétation des courbes caractéristiques sous tableur",
        "Participation à l'élaboration des dossiers techniques de soumission et d'appels d'offres",
        "Contrôle de mise en œuvre des ouvrages de génie civil d'assise des réservoirs PEA"
      ],
      tools: ["Sonde piézométrique", "Chronomètre & bac jaugeur", "Excel (Dépouillement)", "GPS Garmin", "KoboCollect"],
      deliverables: [
        "Fiches d'essais de pompage et procès-verbaux de réception d'ouvrages",
        "Graphiques rabattement-temps et calculs des débits admissibles",
        "Notes techniques de conformité pour l'implantation des PEA"
      ],
      impact: "Alimentation pérenne et sécurisée en eau saine pour les cantines scolaires d'écoliers béninois dans 157 établissements.",
      badge: "Suivi Hydrogéologique & Essais"
    },
    {
      id: "saepmv-atlantique-oueme-plateau",
      title: "Réalisation de 19 SAEPmV (Atlantique, Ouémé, Plateau)",
      subtitle: "Implantation topographique, calage GPS et piquetage de réseaux hydrauliques",
      category: "topographie",
      categoryLabel: "Topographie & Réseaux",
      organization: "GRANDS TRAVAUX ET RÉALISATIONS SARL",
      period: "Juillet 2022 – Août 2022",
      type: "stage_academique",
      typeLabel: "Stage Académique d'Immersion",
      location: "Départements de l’Atlantique, de l’Ouémé et du Plateau, Bénin",
      context: "Phase préparatoire et d'implantation pour la construction de 19 systèmes d'approvisionnement multi-villages dans le Sud et Sud-Est du Bénin.",
      objective: "Transposer sur le terrain les tracés théoriques d'adduction et caler précisément les repères géodésiques et les points nodaux du réseau.",
      challenges: [
        "Zones périurbaines et rurales denses avec contraintes d'emprises et de mitoyenneté",
        "Gestion de la précision géométrique indispensable à la pose ultérieure des conduites"
      ],
      tasks: [
        "Mise en station d'un récepteur GPS différentiel / GNSS et vérification des bornes de référence",
        "Implantation des piquets d'axe et des points singuliers (changements de direction, traversées de chaussée)",
        "Participation aux levés topographiques d'itinéraires et nivellement des profils",
        "Report des données brutes de terrain vers les outils de CAO/SIG"
      ],
      tools: ["GPS Différentiel / GNSS", "Mire & niveau de chantier", "AutoCAD", "QGIS"],
      deliverables: [
        "Carnets de piquetage géoréférencés",
        "Fichiers de points cotés pour modélisation numérique de terrain (MNT)"
      ],
      impact: "Démarrage sécurisé des chantiers de terrassement et de pose sans conflits d'emprises.",
      badge: "Topographie de Précision"
    },
    {
      id: "aev-hydro-genie",
      title: "Pose de réseau d’Adduction d’Eau Villageoise (AEV)",
      subtitle: "Suivi de fouilles, lit de pose et pose de canalisations d’adduction d’eau",
      category: "reseaux",
      categoryLabel: "Génie Civil & Travaux Hydrauliques",
      organization: "HYDRO-GÉNIE SARL",
      period: "Septembre 2021 – Octobre 2021",
      type: "stage_academique",
      typeLabel: "Stage Pratique de Premier Cycle",
      location: "Bénin",
      context: "Travaux d'exécution pour la desserte en eau potable d'une localité rurale via un réseau d'adduction d'eau villageoise.",
      objective: "Assurer la conformité des terrassements, du lit de pose et de l'assemblage des conduites sous pression.",
      challenges: [
        "Respect des profondeurs de garde minimales contre les charges roulantes",
        "Contrôle de la qualité du remblaiement pour éviter les poinçonnements des tuyaux"
      ],
      tasks: [
        "Suivi de l'ouverture des tranchées et contrôle des profondeurs de fouille conformément aux plans types",
        "Vérification de la mise en place du lit de pose en sable meuble",
        "Supervision de l'emboîtement des conduites (PVC/PEHD) et respect du sens d'écoulement",
        "Contrôle de l'exécution des butées béton aux coudes et changements de direction",
        "Participation au suivi des épreuves hydrauliques sous pression avant remblaiement final"
      ],
      tools: ["Mètre ruban & niveau", "Contrôles visuels de pose", "Plans d'exécution papier et DAO"],
      deliverables: [
        "Rapports journaliers de chantier et métrés contradictoires de fouille",
        "Constats de pose de canalisations et points de repérage des pièces enterrées"
      ],
      impact: "Pérennité structurelle des conduites enterrées et mise en service sans fuites du réseau villageois.",
      badge: "Suivi de Chantier & Pose"
    }
  ] as Project[],

  experiences: [
    {
      period: "Juin 2024 – Janvier 2025",
      role: "Technicien Supérieur en Hydraulique",
      company: "GRANDS TRAVAUX ET RÉALISATIONS SARL",
      controlOffice: "Bureau de contrôle : IGIP-AFRIQUE",
      projectTitle: "Études de réseaux hydrauliques de 26 SAEPmV (Borgou et Alibori)",
      location: "Borgou & Alibori, Bénin",
      contractType: "Emploi / Contrat",
      isHighlighted: true,
      summary: "Responsable de la production technique des pièces graphiques et des calculs d'itinéraires pour 26 systèmes multi-villages d'eau potable.",
      responsibilities: [
        "Participation aux travaux de levés topographiques des réseaux des 26 SAEPmV",
        "Production assistée par ordinateur des vues en plan d'ensemble et de détail",
        "Établissement des profils en long hydrauliques et détermination des calages d'ouvrages",
        "Réalisation intégrale des cahiers des nœuds (spécification des pièces spéciales et raccords)",
        "Mise en page, normalisation et soumission des pièces graphiques pour approbation par IGIP-Afrique"
      ],
      technologies: ["AutoCAD", "Covadis", "GPS Différentiel", "QGIS", "Excel"]
    },
    {
      period: "Décembre 2023 – Mai 2024",
      role: "Stagiaire Technique en Hydraulique",
      company: "GRANDS TRAVAUX ET RÉALISATIONS SARL",
      projectTitle: "Préparation et études d'exécution des réseaux SAEPmV",
      location: "Bénin",
      contractType: "Stage professionnel",
      summary: "Immersion opérationnelle axée sur l'implantation des réseaux et la constitution des dossiers graphiques.",
      responsibilities: [
        "Suivi des travaux d’implantation des piquets et levés topographiques sur le terrain",
        "Participation à la réalisation des cahiers des nœuds des réseaux SAEPmV",
        "Production des vues en plan et profils en long préliminaires",
        "Contrôle de cohérence entre relevés de terrain et plans d'études"
      ],
      technologies: ["AutoCAD", "Covadis", "QGIS", "Excel"]
    },
    {
      period: "Mai 2023 – Juillet 2023",
      role: "Stagiaire (Stage académique de Licence)",
      company: "SOCIÉTÉ D’INGÉNIERIE ET DE GÉOPHYSIQUE DES EAUX ET MINES SARL (SIGEM SARL)",
      controlOffice: "Entreprise partenaire : Groupement SAFRICAS / GAMA GROUPE SARL",
      projectTitle: "Projet Eau Potable pour Écoles à Cantines (PEPEC - 157 écoles)",
      location: "9 départements du Bénin",
      contractType: "Stage académique",
      isHighlighted: true,
      summary: "Suivi hydrogéologique de pointe sur 32 forages (neufs et réhabilités) et Postes d'Eau Autonomes.",
      responsibilities: [
        "Suivi et contrôle des travaux de développement à l'air-lift et de pompage d'essai sur forage équipé de PMH",
        "Traitement, dépouillement et interprétation des données hydrodynamiques de pompage (débits, rabattements, temps de remontée)",
        "Contrôle de la fourniture et de l'implantation des 32 Postes d'Eau Autonomes (PEA) démontables",
        "Contribution à la préparation des dossiers de soumission technique"
      ],
      technologies: ["Sonde piézométrique", "Excel avancé", "GPS", "KoboCollect"]
    },
    {
      period: "Juillet 2022 – Août 2022",
      role: "Stagiaire (Stage académique)",
      company: "GRANDS TRAVAUX ET RÉALISATIONS SARL",
      projectTitle: "Réalisation de 19 SAEPmV (Atlantique, Ouémé, Plateau)",
      location: "Atlantique, Ouémé, Plateau, Bénin",
      contractType: "Stage académique",
      summary: "Apprentissage des techniques de piquetage géodésique et de géoréférencement d'infrastructures hydrauliques.",
      responsibilities: [
        "Participation aux travaux d’implantation des piquets et des levés topographiques",
        "Mise en station d’un récepteur GPS et calage de repères de nivellement",
        "Collecte et structuration des coordonnées géographiques des tracés"
      ],
      technologies: ["GPS Différentiel", "Niveau de chantier", "AutoCAD"]
    },
    {
      period: "Septembre 2021 – Octobre 2021",
      role: "Stagiaire (Stage académique)",
      company: "HYDRO-GÉNIE SARL",
      projectTitle: "Chantier d'Adduction d'Eau Villageoise (AEV)",
      location: "Bénin",
      contractType: "Stage académique",
      summary: "Suivi pratique des chantiers de pose de canalisations et d'ouvrages annexes de distribution.",
      responsibilities: [
        "Suivi journalier des fouilles en tranchée et contrôle des profondeurs de garde",
        "Contrôle de la pose des canalisations d'eau potable et des lits de sable",
        "Observation des raccordements et des épreuves hydrauliques d'étanchéité"
      ],
      technologies: ["Métrés de chantier", "Plans d'exécution", "Outils de nivellement"]
    }
  ] as Experience[],

  education: [
    {
      year: "2026",
      degree: "Master Professionnel en Génie Civil",
      field: "Option Hydraulique et Assainissement",
      institution: "Institut National de l’Eau d’Abomey-Calavi (INE - UAC)",
      location: "Abomey-Calavi, Bénin",
      description: "Formation d'excellence dédiée à la modélisation des réseaux hydrauliques complexes, la gestion intégrée des ressources en eau (GIRE), le traitement des eaux potables et usées, et la conception d'ouvrages d'assainissement urbain et rural.",
      badge: "Diplôme de Master (Bac+5)"
    },
    {
      year: "2023",
      degree: "Licence Professionnelle en Génie Civil",
      field: "Option Hydraulique et Assainissement",
      institution: "École Nationale Supérieure des Travaux Publics d'Abomey (ENSTP - UNSTIM)",
      location: "Abomey, Bénin",
      description: "Acquisition des fondamentaux de l'ingénierie des infrastructures : hydraulique en charge et à surface libre, mécanique des sols, topographie générale et appliquée, béton armé, hydrologie de bassin versant et conduite de travaux.",
      badge: "Diplôme de Licence (Bac+3)"
    },
    {
      year: "2020",
      degree: "Baccalauréat Scientifique (Série D)",
      field: "Sciences Expérimentales, Mathématiques et Physique",
      institution: "Collège d’Enseignement Général de Ouèdèmè (CEG OUEDEME)",
      location: "Ouèdèmè, Bénin",
      description: "Formation secondaire scientifique sanctionnée avec succès, ouvrant la voie vers les études supérieures en sciences pour l'ingénieur.",
      badge: "Baccalauréat"
    },
    {
      year: "2016",
      degree: "Brevet d’Études du Premier Cycle (BEPC)",
      field: "Enseignement Général",
      institution: "Collège d’Enseignement Général de Ouèdèmè (CEG OUEDEME)",
      location: "Ouèdèmè, Bénin",
      description: "Cycle d'études secondaires du premier cycle achevé avec distinction.",
      badge: "BEPC"
    }
  ] as EducationItem[],

  skillFamilies: [
    {
      id: "aep",
      title: "Eau Potable & Hydraulique Urbaine",
      iconName: "Droplets",
      description: "Conception, modélisation et dimensionnement des réseaux de captage, d'adduction et de distribution d'eau potable.",
      skills: [
        {
          name: "Réseaux d'Adduction d'Eau Potable (AEP, SAEPmV, AEV)",
          levelDescription: "Expérience pratique sur 26 SAEPmV (Borgou/Alibori) et réseaux villageois",
          tags: ["Adduction sous pression", "Distribution ramifiée/maillée", "Dimensionnement"]
        },
        {
          name: "Vues en plan, profils en long & calage hydraulique",
          levelDescription: "Maîtrise complète de la production sous Covadis et AutoCAD",
          tags: ["Profils en long", "Lignes piézométriques", "Pression de service"]
        },
        {
          name: "Cahiers des nœuds & pièces de raccordement",
          levelDescription: "Conception détaillée des nœuds d'adduction et de distribution",
          tags: ["Vannes de sectionnement", "Ventouses", "Vidanges", "Tés & réductions"]
        },
        {
          name: "Traitement des eaux de consommation",
          levelDescription: "Notions et procédés de potabilisation étudiés à l'INE-UAC",
          tags: ["Coagulation-Floculation", "Filtration", "Désinfection / Chloration"]
        }
      ]
    },
    {
      id: "assainissement",
      title: "Assainissement & Eaux Pluviales",
      iconName: "Waves",
      description: "Gestion des effluents ménagers et industriels, dimensionnement d'ouvrages d'épuration et évacuation des eaux pluviales.",
      skills: [
        {
          name: "Stations d’Épuration (STEP) & Traitement des eaux",
          levelDescription: "Étude des filières d'assainissement collectif (boues activées, lagunage, lits de séchage)",
          tags: ["Eaux ménagères", "Effluents industriels", "Épuration biologique"]
        },
        {
          name: "Assainissement autonome & gestion des boues de vidange",
          levelDescription: "Conception des fosses septiques, puits perdus et filières de dépotage",
          tags: ["Fosses toutes eaux", "Tranchées d'infiltration", "Hygiène publique"]
        },
        {
          name: "Hydrologie & hydraulique routière",
          levelDescription: "Calculs de ruissellement, bassins versants et dimensionnement d'ouvrages",
          tags: ["Dalots", "Fossés bétonnés", "Buses de franchissement", "Drainage pluvial"]
        }
      ]
    },
    {
      id: "hydrogeologie",
      title: "Hydrogéologie & Forages",
      iconName: "ShieldAlert",
      description: "Supervision des ouvrages de captage souterrain, essais de pompage hydrodynamiques et équipements de pompage.",
      skills: [
        {
          name: "Suivi et contrôle de forages d'eau",
          levelDescription: "Supervision sur site de forages neufs et réhabilités (Projet PEPEC)",
          tags: ["Forage d'eau", "Crépinage & gravillonnage", "Développement air-lift"]
        },
        {
          name: "Essais de pompage par paliers & longue durée",
          levelDescription: "Mesures précises rabattement/temps, dépouillement et interprétation",
          tags: ["Courbes de descente/remontée", "Débit critique", "Débit spécifique"]
        },
        {
          name: "Postes d’Eau Autonomes (PEA) & PMH",
          levelDescription: "Suivi d'installation de 32 PEA compacts et pompes à motricité humaine",
          tags: ["Châteaux d'eau métalliques", "Bornes-fontaines", "Raccordements PEA"]
        }
      ]
    },
    {
      id: "sig_topo",
      title: "SIG, Topographie & Géomatique",
      iconName: "MapPin",
      description: "Relevés géodésiques, modélisation de terrain et cartographie spatiale des infrastructures.",
      skills: [
        {
          name: "Topographie de terrain & nivellement",
          levelDescription: "Levés d'itinéraires de conduites, piquetage d'axe et mise en station",
          tags: ["GPS Différentiel / GNSS", "Mire & niveau", "Points cotés"]
        },
        {
          name: "Systèmes d’Information Géographique (SIG)",
          levelDescription: "Structuration de couches géographiques sous QGIS et ArcGIS",
          tags: ["QGIS", "ArcGIS", "Analyse spatiale", "Géolocalisation des ouvrages"]
        },
        {
          name: "Collecte de données mobiles & télédétection",
          levelDescription: "Déploiement d'enquêtes géolocalisées avec QField et KoboCollect",
          tags: ["QField", "KoboCollect", "Télédétection Envi", "Google Earth"]
        }
      ]
    },
    {
      id: "genie_civil",
      title: "Génie Civil & Suivi de Chantier",
      iconName: "Building2",
      description: "Supervision technique des travaux de terrassement, génie civil des ouvrages et contrôle qualité.",
      skills: [
        {
          name: "Pose de canalisations (PVC, PEHD, Fonte)",
          levelDescription: "Contrôle des lits de pose, assemblage, butées béton et remblais",
          tags: ["PVC bi-orienté", "PEHD", "Épreuves de pression", "Profondeur de garde"]
        },
        {
          name: "Lecture de plans, coupes & métrés",
          levelDescription: "Vérification contradictoire des quantités et des spécifications",
          tags: ["Plans d'armatures", "Détails d'ouvrages", "Métrés de terrassement"]
        },
        {
          name: "Dossiers d'appels d'offres & soumissions",
          levelDescription: "Participation à la préparation des offres techniques (SIGEM SARL)",
          tags: ["Cadre de bordereau", "Spécifications techniques", "Sous-détail de prix"]
        }
      ]
    }
  ] as SkillCategory[],

  softwareTools: [
    {
      name: "AutoCAD",
      category: "DAO / CAO",
      description: "Logiciel de référence pour la conception et le dessin assisté par ordinateur des infrastructures.",
      documentedUsage: "Production des vues en plan, détails d'assemblage des nœuds et pièces graphiques pour les 26 SAEPmV.",
      badge: "Usage Quotidien en Bureau d'Études"
    },
    {
      name: "Covadis",
      category: "DAO / CAO",
      description: "Applicatif métier de topographie, terrassements et conception de réseaux hydrauliques et VRD sous AutoCAD.",
      documentedUsage: "Génération automatique des profils en long de réseaux d'eau, calculs altimétriques et cubatures.",
      badge: "Conception VRD & Profils"
    },
    {
      name: "QGIS",
      category: "SIG & Géomatique",
      description: "Système d'information géographique open source pour l'analyse spatiale et la cartographie thématique.",
      documentedUsage: "Superposition des corridors de réseau, cartographie des localités desservies et analyse des contraintes de tracé.",
      badge: "SIG & Géomatique Avancée"
    },
    {
      name: "ArcGIS",
      category: "SIG & Géomatique",
      description: "Plateforme géospatiale avancée d'ESRI pour le traitement géomatique et l'édition cartographique.",
      documentedUsage: "Structuration des bases de données géographiques et analyses multicritères des réseaux d'eau.",
      badge: "Analyse Spatiale ESRI"
    },
    {
      name: "EPANET",
      category: "Modélisation Hydraulique",
      description: "Moteur de simulation hydraulique et de calcul de réseaux de distribution d'eau sous pression.",
      documentedUsage: "Modélisation des débits, pressions aux nœuds, pertes de charge et calage des diamètres minimaux.",
      badge: "Calcul Hydraulique en Charge"
    },
    {
      name: "QField",
      category: "Collecte & Terrain",
      description: "Extension mobile de QGIS pour la saisie et le contrôle cartographique direct sur tablette/smartphone.",
      documentedUsage: "Relevés d'ouvrages et vérification contradictoire des positions de bornes-fontaines et conduites sur le terrain.",
      badge: "Relevé Numérique Terrain"
    },
    {
      name: "KoboCollect",
      category: "Collecte & Terrain",
      description: "Outil de collecte de données de terrain par formulaire numérique géolocalisé.",
      documentedUsage: "Inventaire des forages scolaires et recueil d'indicateurs d'état des infrastructures scolaires (Projet PEPEC).",
      badge: "Enquêtes & Diagnostics"
    },
    {
      name: "Global Mapper & Google Earth",
      category: "SIG & Géomatique",
      description: "Outils de visualisation 3D, traitement de modèles numériques d'élévation (SRTM) et imagerie satellite.",
      documentedUsage: "Reconnaissance d'itinéraires préliminaires et extraction de profils de terrain naturels.",
      badge: "Télédétection & MNT"
    },
    {
      name: "ENVI",
      category: "SIG & Géomatique",
      description: "Traitement et analyse d'images satellitaires et de données spectrales.",
      documentedUsage: "Pratique académique pour la classification de l'occupation du sol et l'évaluation des surfaces hydrologiques.",
      badge: "Télédétection Satellitaire"
    },
    {
      name: "Microsoft Excel (Avancé)",
      category: "Bureautique & Données",
      description: "Calculs scientifiques, programmation de formules et traitement de données hydrogéologiques.",
      documentedUsage: "Dépouillement des essais de pompage (Jacob / Theis), calcul des rabattements et métrés de terrassements.",
      badge: "Calculs & Dépouillement Hydro"
    }
  ] as SoftwareTool[],

  fieldPhotos: [
    {
      id: "photo-pont-metal",
      title: "Inspection d'infrastructure de franchissement",
      src: process.env.NODE_ENV === 'production' ? '/portfolio-ange-ganse/images/ange-pont-geniecivil.jpg' : '/images/ange-pont-geniecivil.jpg',
      context: "Visite technique et reconnaissance sur un ouvrage d'art en treillis métallique franchissant un cours d'eau.",
      activity: "Inspection de structure et analyse des contraintes de franchissement hydraulique",
      equipment: "Gilet haute visibilité (EPI de classe 2), sac d'intervention terrain",
      description: "Photographie authentique de terrain illustrant Ange Précieux GANSE sur un pont métallique en treillis, soulignant la dimension génie civil et franchissement de cours d'eau.",
      technicalRole: "Reconnaissance de site, analyse visuelle des appuis et du gabarit hydraulique de l'ouvrage"
    },
    {
      id: "photo-pirogue-eau",
      title: "Reconnaissance hydrographique en milieu aquatique",
      src: process.env.NODE_ENV === 'production' ? '/portfolio-ange-ganse/images/ange-hydraulique-lac.jpg' : '/images/ange-hydraulique-lac.jpg',
      context: "Campagne de terrain et déplacement sur un plan d'eau / fleuve pour reconnaissance de sites de franchissement ou de captage.",
      activity: "Navigation hydrographique et reconnaissance de berges",
      equipment: "Gilet de sauvetage nautique certifié, tenue de travail terrain",
      description: "Photographie authentique en pirogue démontrant la proximité avec les milieux aquatiques et la réalité des interventions dans les zones insulaires ou lacustres du Bénin.",
      technicalRole: "Observation des conditions de berge, dynamique des eaux et accessibilité des zones d'intervention"
    }
  ] as FieldPhoto[],

  values: [
    {
      title: "Rigueur du Calcul & Sécurité des Réseaux",
      description: "Un réseau d'eau potable ne tolère aucune approximation. Chaque perte de charge, chaque diamètre et chaque coup de bélier potentiel doit être anticipé par des calculs vérifiés.",
      icon: "Gauge"
    },
    {
      title: "Accès Équitable à l'Eau Saine",
      description: "L'eau potable est le premier facteur de développement humain et de santé publique. Les projets multi-villages (SAEPmV) et scolaires (PEPEC) incarnent cette mission d'impact direct.",
      icon: "Droplet"
    },
    {
      title: "Précision Géométrique & Topographique",
      description: "L'exactitude des levés de terrain et des cahiers des nœuds conditionne la réussite de la pose et évite les ruptures de conduites ou les surcoûts d'emprise.",
      icon: "Crosshair"
    },
    {
      title: "Durabilité Environnementale & Préservation",
      description: "Un assainissement performant protège les nappes phréatiques et les cours d'eau contre les pollutions bactériologiques et chimiques, garantissant un cycle de l'eau préservé.",
      icon: "Leaf"
    }
  ]
};
