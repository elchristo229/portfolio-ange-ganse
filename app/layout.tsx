import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#030A14',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://ange-ganse-portfolio.bj'),
  title: 'Ange Précieux GANSE | Ingénieur en Génie Civil — Eau & Assainissement',
  description: 'Portfolio professionnel de GANSE Kpènoussè Ange Précieux, diplômé de Master Professionnel en Génie Civil (Option Hydraulique et Assainissement) à l\'Institut National de l\'Eau (INE-UAC). Études de réseaux SAEPmV, forages, SIG et topographie au Bénin.',
  keywords: [
    'Ange Précieux GANSE',
    'Ingénieur Génie Civil Bénin',
    'Hydraulique et Assainissement',
    'Alimentation en Eau Potable',
    'SAEPmV Bénin',
    'Borgou Alibori',
    'INE-UAC',
    'ENSTP Abomey',
    'AutoCAD Covadis EPANET QGIS',
    'Essais de pompage forage',
    'Postes d\'eau autonomes PEPEC',
    'Adduction eau potable',
    'Cotonou Bénin'
  ],
  authors: [{ name: 'GANSE Kpènoussè Ange Précieux' }],
  creator: 'GANSE Kpènoussè Ange Précieux',
  publisher: 'GANSE Kpènoussè Ange Précieux',
  openGraph: {
    type: 'profile',
    locale: 'fr_FR',
    url: 'https://ange-ganse-portfolio.bj',
    title: 'Ange Précieux GANSE | Ingénieur en Génie Civil — Hydraulique & Assainissement',
    description: 'Expertise technique en réseaux d\'adduction d\'eau potable (SAEPmV), modélisation hydraulique, SIG, topographie et suivi de forages au Bénin.',
    siteName: 'Portfolio d\'Ingénieur — Ange Précieux GANSE',
    images: [
      {
        url: 'https://elchristo229.github.io/portfolio-ange-ganse/images/ange-portrait.jpg',
        width: 800,
        height: 1000,
        alt: 'Ange Précieux GANSE sur un ouvrage d\'art en génie civil'
      }
    ]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'GANSE Kpènoussè Ange Précieux',
    jobTitle: 'Ingénieur en Génie Civil, Spécialiste Hydraulique & Assainissement',
    url: 'https://ange-ganse-portfolio.bj',
    email: 'ganseangeprecieux@gmail.com',
    telephone: '+229 01 61 81 68 04',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Cotonou',
      addressCountry: 'Bénin',
      postOfficeBoxNumber: '10 BP 105'
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Institut National de l’Eau d’Abomey-Calavi (INE-UAC)'
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'École Nationale Supérieure des Travaux Publics d’Abomey (ENSTP-UNSTIM)'
      }
    ],
    knowsAbout: [
      'Alimentation en Eau Potable (AEP)',
      'Assainissement et stations d\'épuration (STEP)',
      'Essais de pompage hydrodynamiques',
      'Modélisation hydraulique EPANET',
      'DAO / CAO AutoCAD et Covadis',
      'Systèmes d\'Information Géographique (SIG, QGIS, ArcGIS)',
      'Topographie de précision GNSS'
    ],
    sameAs: [
      'https://www.linkedin.com/in/ange-précieux-ganse-39b5282a7'
    ]
  };

  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-navy-950 text-slate-100 antialiased selection:bg-hydro-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
