import React from 'react';
import { HERO_IMAGE } from '../data/mockData';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onExploreWork: () => void;
  onOpenQuiz: () => void;
  onBookConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onOpenQuiz, onBookConsultation }) => {
  return (
    <section id="hero" className="relative pt-8 pb-20 md:pt-14 md:pb-28 px-6 max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
      {/* Left Content */}
      <div className="md:w-1/2 z-10 max-w-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5e6540]/10 text-[#5e6540] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#5e6540] animate-pulse"></span>
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase">
            Organic spaces. Inspired living.
          </p>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-[#201b16] mb-6 leading-[1.08] tracking-tight">
          Beautiful interiors<br />
          that <span class="italic text-[#5e6540] font-serif">restore</span><br />
          and <span class="italic text-[#5e6540] font-serif">inspire.</span>
        </h1>

        <p className="text-base sm:text-lg text-[#504539] mb-8 leading-relaxed max-w-md font-sans">
          We design wellness-inspired homes that blend natural beauty, function, and soulful living.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onExploreWork();
            }}
            className="inline-flex items-center gap-2 bg-[#5e6540] text-[#F8F3EA] px-8 py-4 rounded-full text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#464d2a] transition-all duration-300 shadow-md group"
          >
            <span>Explore Our Work</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <button
            onClick={onOpenQuiz}
            className="inline-flex items-center gap-2 border border-[#5e6540]/40 text-[#201b16] hover:bg-[#5e6540]/10 px-6 py-4 rounded-full text-xs font-semibold tracking-[0.15em] uppercase transition-all duration-300"
          >
            <Sparkles className="w-4 h-4 text-[#c4774f]" />
            <span>Style Quiz</span>
          </button>
        </div>

        {/* Highlight trust badges */}
        <div className="mt-12 pt-8 border-t border-[#dfd9d1] grid grid-cols-3 gap-4 text-center sm:text-left">
          <div>
            <span className="block font-serif text-2xl font-bold text-[#5e6540]">12+</span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#504539]">Years Excellence</span>
          </div>
          <div>
            <span className="block font-serif text-2xl font-bold text-[#5e6540]">150+</span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#504539]">Sanctuaries Designed</span>
          </div>
          <div>
            <span className="block font-serif text-2xl font-bold text-[#5e6540]">100%</span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#504539]">Natural Materials</span>
          </div>
        </div>
      </div>

      {/* Right Image Showcase with Asymmetric Corner Radii */}
      <div className="md:w-1/2 relative w-full flex justify-center md:justify-end">
        {/* Soft decorative background shape */}
        <div className="absolute -inset-4 bg-[#5e6540]/10 rounded-[100px] -z-10 blur-xl opacity-70"></div>

        <div className="relative max-w-lg w-full group overflow-hidden">
          <img
            src={HERO_IMAGE}
            alt="Beautiful interior living room with organic sofa and natural stone table"
            className="w-full h-[450px] sm:h-[540px] rounded-tl-[120px] rounded-br-[120px] object-cover shadow-xl transition-transform duration-700 group-hover:scale-105"
          />

          {/* Floating badge on hero photo */}
          <div className="absolute bottom-6 left-6 bg-[#F8F3EA]/95 backdrop-blur-md px-5 py-3 rounded-2xl shadow-lg border border-[#dfd9d1] flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#5e6540] flex items-center justify-center text-[#F8F3EA]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="font-serif font-semibold text-sm text-[#201b16]">Organic Modern</p>
              <p className="text-[10px] uppercase tracking-widest text-[#504539]">Custom Living Suite</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
