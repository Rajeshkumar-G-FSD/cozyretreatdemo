import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { AboutPropertySection } from './components/AboutPropertySection';
import { FounderSection } from './components/FounderSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CTASection } from './components/CTASection';
import { JournalSection } from './components/JournalSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';

import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { StyleQuizModal } from './components/StyleQuizModal';
import { ConsultationModal } from './components/ConsultationModal';

import { Service, Project } from './types';

export default function App() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState<boolean>(false);
  const [consultationServiceId, setConsultationServiceId] = useState<string | undefined>(undefined);

  const handleOpenConsultation = (serviceId?: string) => {
    setConsultationServiceId(serviceId);
    setIsConsultationOpen(true);
  };

  const handleExploreWork = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F3EA] text-[#201b16] font-sans antialiased selection:bg-[#5e6540] selection:text-[#F8F3EA] overflow-x-hidden">
      {/* Sticky Header */}
      <Navbar
        onOpenConsultation={handleOpenConsultation}
        onOpenQuiz={() => setIsQuizOpen(true)}
      />

      {/* Main Content Layout */}
      <main>
        {/* Hero Banner */}
        <Hero
          onExploreWork={handleExploreWork}
          onOpenQuiz={() => setIsQuizOpen(true)}
          onBookConsultation={handleOpenConsultation}
        />

        {/* Services Showcase */}
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
          onBookConsultation={handleOpenConsultation}
        />

        {/* Portfolio Projects */}
        <ProjectsSection
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* Common Facilities & Amenities */}
        <FacilitiesSection />

        {/* About the Property */}
        <AboutPropertySection />

        {/* Founder Story */}
        <FounderSection />

        {/* 5-Step Process (includes the Why Choose Us panel) */}
        <ProcessSection />

        {/* Testimonial Stories */}
        <TestimonialsSection />

        {/* Journal Articles */}
        <JournalSection />

        {/* Frequently Asked Questions */}
        <FAQSection />

        {/* Call to Action */}
        <CTASection onBookConsultation={() => handleOpenConsultation()} />
      </main>

      {/* Footer */}
      <Footer onOpenConsultation={() => handleOpenConsultation()} />

      {/* Interactive Modals */}
      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBookConsultation={handleOpenConsultation}
        />
      )}

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onBookConsultation={() => handleOpenConsultation()}
        />
      )}

      {isQuizOpen && (
        <StyleQuizModal
          onClose={() => setIsQuizOpen(false)}
          onBookConsultation={(serviceTitle) => {
            handleOpenConsultation();
          }}
        />
      )}

      {isConsultationOpen && (
        <ConsultationModal
          initialServiceId={consultationServiceId}
          onClose={() => setIsConsultationOpen(false)}
        />
      )}
    </div>
  );
}
