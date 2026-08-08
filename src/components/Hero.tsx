import React from 'react';
import heroBgImage from '../assets/images/hero_background_interior_1786185981337.jpg';

interface HeroProps {
  onExploreWork: () => void;
  onOpenQuiz: () => void;
  onBookConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork }) => {
  return (
    <section id="hero" className="relative w-full overflow-hidden bg-[#F8F3EA]">
      {/* Full-width Panoramic Hero Container */}
      <div className="relative w-full min-h-[620px] sm:min-h-[700px] lg:min-h-[780px] flex items-center justify-start px-6 sm:px-12 md:px-20 lg:px-28 py-20 md:py-28">
        {/* Background Interior Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBgImage}
            alt="Terra Interiors wellness organic living room with curved bouclé sofa and natural pottery"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Subtle light vignette gradient on the left side to ensure perfect text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F3EA]/80 via-[#F8F3EA]/50 to-transparent max-w-3xl pointer-events-none" />
        </div>

        {/* Top Organic Fluid Wave Divider */}
        <div className="absolute top-0 left-0 right-0 z-10 w-full overflow-hidden leading-none pointer-events-none">
          <svg className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-24 fill-[#F8F3EA]" viewBox="0 0 1440 90" preserveAspectRatio="none">
            <path d="M0,0 L1440,0 L1440,25 C1250,60 950,12 680,48 C380,82 160,20 0,38 Z" />
          </svg>
        </div>

        {/* Hero Left Overlay Content */}
        <div className="relative z-20 max-w-xl pt-4 sm:pt-8 md:pt-12">
          {/* Subtitle */}
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#5e6540] mb-5 sm:mb-6">
            ORGANIC SPACES. INSPIRED LIVING.
          </p>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-[#201b16] mb-6 leading-[1.08] tracking-tight font-normal">
            Beautiful interiors<br />
            that <span className="italic font-serif text-[#5e6540] font-normal">restore</span><br />
            and <span className="italic font-serif text-[#5e6540] font-normal">inspire.</span>
          </h1>

          {/* Subtext Paragraph */}
          <p className="text-sm sm:text-base text-[#504539] mb-8 sm:mb-10 leading-relaxed max-w-sm sm:max-w-md font-sans font-normal">
            We design wellness-inspired homes that blend natural beauty, function, and soulful living.
          </p>

          {/* Primary Action Button */}
          <div>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onExploreWork();
              }}
              className="inline-block bg-[#4c5432] text-[#F8F3EA] px-8 py-3.5 sm:py-4 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-[#3d4427] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              EXPLORE OUR WORK
            </a>
          </div>
        </div>

        {/* Bottom Organic Fluid Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 z-10 w-full overflow-hidden leading-none pointer-events-none">
          <svg className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-24 fill-[#F8F3EA]" viewBox="0 0 1440 90" preserveAspectRatio="none">
            <path d="M0,90 L1440,90 L1440,40 C1120,88 780,18 420,62 C220,86 80,32 0,58 Z" />
          </svg>
        </div>
      </div>
    </section>
  );
};
