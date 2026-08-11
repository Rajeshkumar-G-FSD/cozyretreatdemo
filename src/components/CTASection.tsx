import React from 'react';
import { AnimatedEyebrow, AnimatedTitle } from './AnimatedHeading';

interface CTASectionProps {
  onBookConsultation: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onBookConsultation }) => {
  return (
    <section className="py-12 sm:py-20 px-6 max-w-[1320px] mx-auto relative">
      <div className="bg-[#4c5432] rounded-3xl p-6 sm:p-10 md:p-12 flex flex-col md:flex-row items-center justify-between relative overflow-hidden shadow-xl gap-8">
        {/* Left Side: Circular Image of Pottery/Decor */}
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 z-10 w-full md:w-auto text-center sm:text-left">
          <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden shrink-0 border-2 border-[#69724a]">
            <img
              src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=600&q=80"
              alt="Ceramics and wooden decor"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Center Text Area */}
          <div>
            <AnimatedEyebrow className="text-[10px] sm:text-[11px] font-bold tracking-[0.25em] uppercase mb-2 text-[#c4bba8]">
              READY TO BEGIN?
            </AnimatedEyebrow>
            <AnimatedTitle className="text-2xl sm:text-3xl md:text-4xl font-serif leading-tight text-[#F8F3EA] font-normal">
              Let's create a space<br />
              that feels like <span className="italic font-serif text-[#F8F3EA]">you.</span>
            </AnimatedTitle>
          </div>
        </div>

        {/* Right Side: CTA Button and Botanical Graphic */}
        <div className="relative z-10 flex items-center justify-center md:justify-end w-full md:w-auto shrink-0">
          <button
            onClick={onBookConsultation}
            className="bg-[#F8F3EA] text-[#201b16] px-7 py-3.5 sm:py-4 rounded-full text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-[#ffffff] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            BOOK YOUR CONSULTATION
          </button>
        </div>

        {/* Right Botanical Line Art Overlay */}
        <div className="absolute right-0 bottom-0 w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 pointer-events-none opacity-25 text-[#e0d6c3]">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M10 90 C30 60 50 30 90 10" strokeLinecap="round" />
            <path d="M30 60 C20 50 15 35 25 25 C35 35 30 50 30 60Z" fill="currentColor" fillOpacity="0.1" />
            <path d="M50 40 C40 30 35 15 45 5 C55 15 50 30 50 40Z" fill="currentColor" fillOpacity="0.1" />
          </svg>
        </div>
      </div>
    </section>
  );
};

