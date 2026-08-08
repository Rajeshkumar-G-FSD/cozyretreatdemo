import React from 'react';
import { Calendar } from 'lucide-react';

interface CTASectionProps {
  onBookConsultation: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onBookConsultation }) => {
  return (
    <section className="py-24 px-6 max-w-[1440px] mx-auto relative">
      <div className="bg-[#5e6540] rounded-[60px] sm:rounded-[80px] p-10 sm:p-16 md:p-24 flex flex-col md:flex-row items-center justify-between relative overflow-hidden shadow-2xl">
        {/* Subtle texture background image overlay */}
        <div className="absolute top-0 left-0 w-full h-full opacity-30 mix-blend-overlay pointer-events-none">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAjMxNT4k7U6wqcITSKuCN9BPgc4eLeKPwEPO46dH4CO9C6FVhdjiX9WrTdbIHh1pxVy6QXgVIbUuUeGnueQ2xJO2ygvvO5Drg3BvyPDRidN37ULbYI_2-YtlI7YYusxONCeDJpSV-_lRAZSfqj0zHnLJf6PYpBlz4Q9JHPCLe2TAl5SrK1UZKLRkDMPKXY3QOca_rwDi4IzfcwqLRaY1HdpmaaTf07aP2R5HoLunL0EDpgKStBEz_"
            alt="Texture background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Area */}
        <div className="relative z-10 text-[#F8F3EA] md:w-1/2 mb-8 md:mb-0 text-center md:text-left">
          <p className="text-xs font-bold tracking-[0.25em] uppercase mb-4 text-[#dae2b4]">
            Ready to begin?
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-tight">
            Let's create a space<br />
            that feels like <span className="italic text-[#dae2b4]">you.</span>
          </h2>
        </div>

        {/* Button */}
        <div className="relative z-10">
          <button
            onClick={onBookConsultation}
            className="inline-flex items-center gap-3 bg-[#F8F3EA] text-[#5e6540] px-8 py-5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#fff] hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <Calendar className="w-4 h-4 text-[#5e6540]" />
            <span>Book Your Consultation</span>
          </button>
        </div>
      </div>
    </section>
  );
};
