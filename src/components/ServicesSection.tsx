import React from 'react';
import { Service } from '../types';
import { SERVICES } from '../data/mockData';
import { ArrowRight, Sparkles, Archive, Sliders, Monitor } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (service: Service) => void;
  onBookConsultation: (serviceId?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onBookConsultation,
}) => {
  const renderIcon = (iconName: Service['iconName']) => {
    switch (iconName) {
      case 'sparkles':
        return <Sparkles className="w-8 h-8 text-[#F8F3EA]" />;
      case 'archive':
        return <Archive className="w-8 h-8 text-[#F8F3EA]" />;
      case 'sliders':
        return <Sliders className="w-8 h-8 text-[#F8F3EA]" />;
      case 'monitor':
        return <Monitor className="w-8 h-8 text-[#F8F3EA]" />;
      default:
        return <Sparkles className="w-8 h-8 text-[#F8F3EA]" />;
    }
  };

  return (
    <section id="services" className="py-24 px-6 bg-[#f0e9df] relative">
      <div className="max-w-[1200px] mx-auto text-center mb-20 relative z-10">
        <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#5e6540] mb-3">
          What we do
        </p>
        <h2 className="text-4xl sm:text-5xl font-serif text-[#201b16]">
          Thoughtful design for<br />
          how <span className="italic text-[#5e6540]">you live.</span>
        </h2>
      </div>

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className="bg-[#F8F3EA] rounded-2xl p-6 text-center relative mt-10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group border border-[#dfd9d1]/60"
          >
            {/* Top Circle Badge */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-[#5e6540] rounded-full flex items-center justify-center shadow-md group-hover:scale-110 group-hover:bg-[#464d2a] transition-all duration-300">
              {renderIcon(service.iconName)}
            </div>

            <div>
              {/* Service Thumbnail */}
              <div className="overflow-hidden rounded-xl mt-8 mb-6">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Title & Description */}
              <h3 className="font-serif text-xl font-semibold text-[#201b16] mb-3 leading-snug">
                {service.title}
              </h3>
              <p className="text-sm text-[#504539] mb-6 font-sans leading-relaxed">
                {service.description}
              </p>
            </div>

            {/* Action buttons */}
            <div className="pt-2 border-t border-[#dfd9d1]/40 flex flex-col gap-2">
              <button
                onClick={() => onSelectService(service)}
                className="text-xs font-bold tracking-[0.18em] uppercase text-[#5e6540] hover:text-[#464d2a] flex items-center justify-center gap-2 py-2 transition-colors group/btn"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onBookConsultation(service.id)}
                className="text-[11px] font-semibold uppercase tracking-wider text-[#504539] hover:bg-[#5e6540]/10 py-1.5 rounded-lg transition-colors"
              >
                Inquire
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
