import React, { useEffect, useState } from 'react';
import { AnimatedEyebrow, AnimatedTitle, AnimatedParagraph } from './AnimatedHeading';

const heroSlides = [
  '/images/ooty_cozy_retreat_villa_teraceview.png',
  '/images/ooty_cozy_retreat_villa_view.png',
  '/images/ooty_cozy_retreat_sunsetview.png',
  '/images/ooty_cozy_retreat_sideview.png',
];

interface HeroProps {
  onExploreWork: () => void;
  onOpenQuiz: () => void;
  onBookConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative w-full overflow-hidden bg-[#F8F3EA]">
      <div className="relative w-full min-h-[620px] sm:min-h-[700px] lg:min-h-[780px] flex items-center justify-start px-6 sm:px-12 md:px-20 lg:px-28 py-20 md:py-28">
        <div className="absolute inset-0 z-0 overflow-hidden">
          {heroSlides.map((slide, index) => (
            <div
              key={slide}
              className={`absolute inset-0 transition-all duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                index === activeIndex
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-105 pointer-events-none'
              }`}
            >
              <img
                src={slide}
                alt="Ooty cozy retreat villa view"
                className="h-full w-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}

          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F3EA]/85 via-[#F8F3EA]/55 to-transparent max-w-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.35),_transparent_45%)]" />
        </div>

        <div className="absolute top-0 left-0 right-0 z-10 w-full overflow-hidden leading-none pointer-events-none">
          <svg className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-24 fill-[#F8F3EA]" viewBox="0 0 1440 90" preserveAspectRatio="none">
            <path d="M0,0 L1440,0 L1440,25 C1250,60 950,12 680,48 C380,82 160,20 0,38 Z" />
          </svg>
        </div>

        <div className="relative z-20 max-w-xl pt-4 sm:pt-8 md:pt-12">
          <AnimatedEyebrow className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#5e6540] mb-5 sm:mb-6">
            ORGANIC SPACES. INSPIRED LIVING.
          </AnimatedEyebrow>

          <AnimatedTitle
            as="h1"
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif text-[#201b16] mb-6 leading-[1.08] tracking-tight font-normal"
          >
            Beautiful interiors<br />
            that <span className="italic font-serif text-[#5e6540] font-normal">restore</span><br />
            and <span className="italic font-serif text-[#5e6540] font-normal">inspire.</span>
          </AnimatedTitle>

          <AnimatedParagraph className="text-sm sm:text-base text-[#504539] mb-8 sm:mb-10 leading-relaxed max-w-sm sm:max-w-md font-sans font-normal">
            We design wellness-inspired homes that blend natural beauty, function, and soulful living.
          </AnimatedParagraph>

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

        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5">
          {heroSlides.map((slide, index) => (
            <button
              key={slide}
              type="button"
              aria-label={`Show slide ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-10 bg-[#f8f3ea]' : 'w-2.5 bg-[#f8f3ea]/60 hover:bg-[#f8f3ea]/80'
              }`}
            />
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10 w-full overflow-hidden leading-none pointer-events-none">
          <svg className="relative block w-full h-12 sm:h-16 md:h-20 lg:h-24 fill-[#F8F3EA]" viewBox="0 0 1440 90" preserveAspectRatio="none">
            <path d="M0,90 L1440,90 L1440,40 C1120,88 780,18 420,62 C220,86 80,32 0,58 Z" />
          </svg>
        </div>
      </div>
    </section>
  );
};
