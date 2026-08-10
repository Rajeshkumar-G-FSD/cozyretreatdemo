import React from 'react';
import { Service } from '../types';
import { SERVICES } from '../data/mockData';
import { ArrowRight, Armchair } from 'lucide-react';
import { AnimatedEyebrow, AnimatedTitle } from './AnimatedHeading';

interface ServicesSectionProps {
  onSelectService: (service: Service) => void;
  onBookConsultation: (serviceId?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const renderIcon = (index: number) => {
    switch (index) {
      case 0: // Full-Service
        return <Armchair className="w-6 h-6 text-[#F8F3EA]" />;
      case 1: // Kitchen & Bath
        return (
          <svg className="w-6 h-6 text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M12 21V11M12 11C12 11 7 8 7 4C11 4 12 8 12 11ZM12 11C12 11 17 8 17 4C13 4 12 8 12 11Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 2: // Styling & Decor
        return (
          <svg className="w-6 h-6 text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M8 21h8M12 21v-3M9 18h6c1 0 2-1 2-2.5 0-2-1.5-3-2.5-4C13.5 10.5 14 7 14 5c0-1.5-1-2-2-2s-2 .5-2 2c0 2 .5 5.5-.5 6.5-1 1-2.5 2-2.5 4 0 1.5 1 2.5 2 2.5z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 3: // E-Design
        return (
          <svg className="w-6 h-6 text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M12 22C12 17 8 13 8 8C12 9 12 13 12 17M12 17C12 13 16 9 20 8C20 13 16 17 12 22Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 20h16M12 4v4" strokeLinecap="round" />
          </svg>
        );
      default:
        return <Armchair className="w-6 h-6 text-[#F8F3EA]" />;
    }
  };

  return (
    <section id="services" className="py-20 sm:py-28 px-6 bg-[#F8F3EA] relative overflow-hidden">
      {/* Top Right Botanical Line Art Illustration */}
      <div className="absolute top-4 right-2 sm:right-8 w-40 sm:w-56 h-40 sm:h-56 pointer-events-none opacity-30 text-[#5e6540]">
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M160 20 C140 60 100 120 40 180" strokeLinecap="round" />
          <path d="M160 20 C130 30 110 50 120 70 C140 60 155 40 160 20Z" fill="currentColor" fillOpacity="0.1" />
          <path d="M135 60 C105 70 85 90 95 110 C115 100 130 80 135 60Z" fill="currentColor" fillOpacity="0.1" />
          <path d="M100 105 C70 115 50 135 60 155 C80 145 95 125 100 105Z" fill="currentColor" fillOpacity="0.1" />
          <path d="M160 20 C170 45 180 75 190 90 C180 70 170 40 160 20Z" fill="currentColor" fillOpacity="0.1" />
        </svg>
      </div>

      <div className="max-w-[1320px] mx-auto text-center mb-16 relative z-10">
        <AnimatedEyebrow className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8c7853] mb-3">
          WHAT WE DO
        </AnimatedEyebrow>
        <AnimatedTitle className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#201b16] leading-tight font-normal">
          Thoughtful design for<br />
          how <span className="italic font-serif text-[#5e6540]">you live.</span>
        </AnimatedTitle>
      </div>

      <div className="max-w-[1320px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative z-10">
        {SERVICES.map((service, idx) => (
          <div
            key={service.id}
            className="bg-[#EFE9DF] rounded-2xl p-6 sm:p-7 text-center relative mt-8 flex flex-col justify-between group transition-all duration-300 hover:shadow-md border border-[#e2dacd]"
          >
            {/* Top Circle Badge */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 bg-[#4c5432] rounded-full flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105">
              {renderIcon(idx)}
            </div>

            <div>
              {/* Service Thumbnail */}
              <div className="overflow-hidden rounded-xl mt-6 mb-6 h-44 sm:h-48">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Title & Description */}
              <h3 className="font-serif text-lg sm:text-xl font-normal text-[#201b16] mb-3 leading-snug">
                {service.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#504539] mb-6 font-sans leading-relaxed font-normal">
                {service.description}
              </p>
            </div>

            {/* Learn More link */}
            <div className="pt-2 flex justify-center">
              <button
                onClick={() => onSelectService(service)}
                className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-[#201b16] hover:text-[#5e6540] flex items-center gap-2 transition-colors py-1"
              >
                <span>LEARN MORE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

