import React, { useState } from 'react';
import { FOUNDER_DATA } from '../data/mockData';
import { ArrowRight, Leaf, CheckCircle2, X } from 'lucide-react';
import { AnimatedEyebrow, AnimatedTitle, AnimatedParagraph } from './AnimatedHeading';

export const FounderSection: React.FC = () => {
  const [showBioModal, setShowBioModal] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-28 px-6 bg-[#F8F3EA] relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left Column: Founder Photo with Organic Shapes */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
          {/* Organic Green Backdrop Shape */}
          <div className="absolute -left-4 sm:-left-8 top-0 w-64 sm:w-80 h-full bg-[#4c5432] rounded-t-[140px] rounded-b-[40px] -z-10 opacity-90 transform -rotate-3" />

          {/* Botanical Line Art on far left */}
          <div className="absolute -left-10 sm:-left-16 top-1/4 w-32 h-32 pointer-events-none opacity-40 text-[#5e6540]">
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M10 90 C30 60 50 30 90 10" strokeLinecap="round" />
              <path d="M30 60 C20 50 15 35 25 25 C35 35 30 50 30 60Z" fill="currentColor" fillOpacity="0.1" />
              <path d="M50 40 C40 30 35 15 45 5 C55 15 50 30 50 40Z" fill="currentColor" fillOpacity="0.1" />
              <path d="M70 20 C60 10 55 -5 65 -15 C75 -5 70 10 70 20Z" fill="currentColor" fillOpacity="0.1" />
            </svg>
          </div>

          <div className="relative w-full max-w-md">
            {/* Main Founder Image in Arch/Circle Frame */}
            <div className="overflow-hidden rounded-[160px] h-[380px] sm:h-[460px] border-4 border-[#F8F3EA] shadow-xl bg-[#e3dcd4]">
              <img
                src={FOUNDER_DATA.imageMain}
                alt="Marisa, Founder of Cozy Retreat"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Bottom-Left Rust/Terracotta Circle Leaf Badge */}
            <div className="absolute bottom-2 -left-2 sm:-left-4 w-16 h-16 sm:w-20 sm:h-20 bg-[#be6e46] rounded-full flex items-center justify-center text-[#F8F3EA] shadow-lg border-2 border-[#F8F3EA]">
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M12 21C12 16 8 12 8 7C12 8 12 12 12 16M12 16C12 12 16 8 20 7C20 12 16 16 12 21Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Center Column: Bio Text */}
        <div className="lg:col-span-4 max-w-lg">
          <AnimatedEyebrow className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8c7853] mb-3">
            MEET THE FOUNDER
          </AnimatedEyebrow>
          <AnimatedTitle className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#201b16] mb-6 leading-[1.12] font-normal">
            Designing with intention.<br />
            Rooted in nature.
          </AnimatedTitle>
          <AnimatedParagraph className="text-[#504539] mb-4 leading-relaxed font-sans text-xs sm:text-sm font-normal">
            Hi, I'm Marisa. Cozy Retreat was born from my love of natural materials, mindful living, and the belief that our homes should support our well-being.
          </AnimatedParagraph>
          <AnimatedParagraph className="text-[#504539] mb-8 leading-relaxed font-sans text-xs sm:text-sm font-normal" startDelay={0.15}>
            Every project is a collaboration. I take the time to understand your story, your needs, and your lifestyle to create spaces that are as beautiful as they are meaningful.
          </AnimatedParagraph>

          <button
            onClick={() => setShowBioModal(true)}
            className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-[#201b16] hover:text-[#5e6540] transition-colors"
          >
            <span>MORE ABOUT MARISA</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#5e6540]" />
          </button>
        </div>

        {/* Right Column: Organic Oval Ceramic Decor Photo */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="overflow-hidden rounded-[140px] h-[360px] sm:h-[420px] shadow-md border-2 border-[#e3dcd4] bg-[#e3dcd4]">
            <img
              src={FOUNDER_DATA.imageDetail}
              alt="Natural ceramics and organic interior details"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Marisa Full Bio Modal */}
      {showBioModal && (
        <div className="fixed inset-0 bg-[#201b16]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#F8F3EA] max-w-2xl w-full rounded-3xl p-8 sm:p-10 border border-[#dfd9d1] relative max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowBioModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#e3dcd4] transition-colors"
            >
              <X className="w-6 h-6 text-[#201b16]" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <img
                src={FOUNDER_DATA.imageMain}
                alt="Marisa"
                className="w-20 h-20 rounded-full object-cover border-2 border-[#5e6540]"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#201b16]">Marisa</h3>
                <p className="text-xs uppercase tracking-widest text-[#5e6540] font-semibold">{FOUNDER_DATA.title}</p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-[#504539] leading-relaxed font-sans mb-8">
              <p>
                With over a decade of interior architecture experience spanning Austin, Pacific Northwest, and California coastal retreats, Marisa approaches each sanctuary as an extension of the human nervous system.
              </p>
              <p>
                Her design ethos combines biophilic spatial proportioning, circadian-aligned illumination, non-toxic organic materials, and hand-selected vintage items that carry a soul.
              </p>
            </div>

            <div className="bg-[#f0e9df] p-6 rounded-2xl mb-8">
              <h4 className="font-serif font-bold text-lg text-[#201b16] mb-4 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-[#5e6540]" />
                <span>Our Core Design Commitments</span>
              </h4>
              <ul className="space-y-2.5">
                {FOUNDER_DATA.ethosPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-[#201b16]">
                    <CheckCircle2 className="w-4 h-4 text-[#5e6540] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => setShowBioModal(false)}
              className="w-full bg-[#4c5432] text-[#F8F3EA] py-3.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#3d4427] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

