import React, { useState } from 'react';
import { FOUNDER_DATA } from '../data/mockData';
import { ArrowRight, Leaf, Sparkles, CheckCircle2, X } from 'lucide-react';

export const FounderSection: React.FC = () => {
  const [showBioModal, setShowBioModal] = useState(false);

  return (
    <section id="about" className="py-24 px-6 max-w-[1440px] mx-auto flex flex-col md:flex-row items-center gap-16 relative">
      {/* Left Image Column */}
      <div className="md:w-1/2 relative w-full flex justify-center">
        <div className="w-full aspect-square bg-[#7a8157]/20 organic-shape absolute -left-6 -top-6 -z-10"></div>
        
        <div className="relative w-full max-w-lg">
          <img
            src={FOUNDER_DATA.imageMain}
            alt="Marisa, Founder of Terra Interiors"
            className="w-full object-cover organic-mask-left h-[500px] sm:h-[600px] shadow-lg"
          />

          {/* Terracotta Circular Badge */}
          <div className="absolute -bottom-8 -right-4 sm:-right-8 w-28 h-28 sm:w-32 sm:h-32 bg-[#c4774f] rounded-full flex items-center justify-center text-[#F8F3EA] shadow-xl z-20">
            <svg className="w-12 h-12 sm:w-16 sm:h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Center Bio Text Column */}
      <div className="md:w-1/2 max-w-xl">
        <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#504539] mb-4">
          Meet the Founder
        </p>
        <h2 className="text-4xl sm:text-5xl font-serif text-[#201b16] mb-6 leading-tight">
          Designing with intention.<br />
          Rooted in nature.
        </h2>
        <p className="text-[#504539] mb-4 leading-relaxed font-sans text-base">
          {FOUNDER_DATA.bioParagraph1}
        </p>
        <p className="text-[#504539] mb-8 leading-relaxed font-sans text-base">
          {FOUNDER_DATA.bioParagraph2}
        </p>

        <button
          onClick={() => setShowBioModal(true)}
          className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#5e6540] hover:text-[#464d2a] border-b-2 border-[#5e6540] pb-1 transition-all"
        >
          <span>More About Marisa</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Decorative Right Image (Desktop) */}
      <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-1/5 h-[480px] pointer-events-none opacity-90">
        <img
          src={FOUNDER_DATA.imageDetail}
          alt="Details and natural materials"
          className="w-full h-full object-cover organic-mask-right"
        />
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
              className="w-full bg-[#5e6540] text-[#F8F3EA] py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#464d2a] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
