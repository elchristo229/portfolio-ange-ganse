'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProfileAbout from '@/components/ProfileAbout';
import HydraulicNetworkVisualizer from '@/components/HydraulicNetworkVisualizer';
import SkillsMatrix from '@/components/SkillsMatrix';
import ProjectsPortfolio from '@/components/ProjectsPortfolio';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import EducationSection from '@/components/EducationSection';
import SoftwareTools from '@/components/SoftwareTools';
import FieldGallery from '@/components/FieldGallery';
import ValuesVision from '@/components/ValuesVision';
import CvDownloadSection from '@/components/CvDownloadSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import HydraulicBackground from '@/components/HydraulicBackground';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-navy-950 text-slate-100 flex flex-col justify-between selection:bg-hydro-500 selection:text-white">
      {/* Background Ambience */}
      <HydraulicBackground />

      {/* Persistent Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-1">
        <Hero />
        <ProfileAbout />
        <HydraulicNetworkVisualizer />
        <SkillsMatrix />
        <ProjectsPortfolio />
        <ExperienceTimeline />
        <EducationSection />
        <SoftwareTools />
        <FieldGallery />
        <ValuesVision />
        <CvDownloadSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
