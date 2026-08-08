import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/mockData';
import { ProcessStep } from '../types';
import { Eye, Clock, CheckCircle2, X } from 'lucide-react';
import { WhyChooseUs } from './WhyChooseUs';

export const ProcessSection: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<ProcessStep | null>(null);

  const getStepIcon = (index: number) => {
    switch (index) {
      case 0: // DISCOVER
        return (
          <svg className="w-5 h-5 text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        );
      case 1: // DESIGN
        return (
          <svg className="w-5 h-5 text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M12 21V11M12 11C12 11 7 8 7 4C11 4 12 8 12 11ZM12 11C12 11 17 8 17 4C13 4 12 8 12 11Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 2: // PLAN
        return (
          <svg className="w-5 h-5 text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M12 22C12 17 8 13 8 8C12 9 12 13 12 17M12 17C12 13 16 9 20 8C20 13 16 17 12 22Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 3: // EXECUTE
        return (
          <svg className="w-5 h-5 text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M12 22C12 17 8 13 8 8C12 9 12 13 12 17M12 17C12 13 16 9 20 8C20 13 16 17 12 22Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 4: // ENJOY
        return (
          <svg className="w-5 h-5 text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M8 21h8M12 21v-3M9 18h6c1 0 2-1 2-2.5 0-2-1.5-3-2.5-4C13.5 10.5 14 7 14 5c0-1.5-1-2-2-2s-2 .5-2 2c0 2 .5 5.5-.5 6.5-1 1-2.5 2-2.5 4 0 1.5 1 2.5 2 2.5z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      default:
        return <Eye className="w-5 h-5 text-[#F8F3EA]" />;
    }
  };

  return (
    <section id="process" className="py-20 sm:py-28 px-6 relative bg-[#F8F3EA] overflow-hidden">
      <div className="max-w-[1320px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8c7853] mb-3">
            OUR PROCESS
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#201b16] font-normal leading-tight">
            A thoughtful process. Effortless experience.
          </h2>
        </div>

        {/* Process and Why Choose Us Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: 5 Process Steps */}
          <div className="lg:col-span-8 relative">
            {/* Wavy Dotted Path SVG connecting step icons */}
            <div className="hidden md:block absolute top-6 left-12 right-12 h-12 pointer-events-none -z-0">
              <svg className="w-full h-full text-[#c4bba8]" fill="none" viewBox="0 0 800 60" preserveAspectRatio="none">
                <path d="M10 30 Q 100 5, 200 30 T 400 30 T 600 30 T 790 30" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 sm:gap-4 relative z-10">
              {PROCESS_STEPS.map((step, idx) => (
                <div
                  key={step.number}
                  onClick={() => setSelectedStep(step)}
                  className="text-center flex flex-col items-center group cursor-pointer"
                >
                  {/* Icon Circle */}
                  <div className="w-12 h-12 bg-[#4c5432] rounded-full flex items-center justify-center text-[#F8F3EA] mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {getStepIcon(idx)}
                  </div>

                  {/* Step Title */}
                  <h4 className="font-bold text-xs tracking-[0.15em] uppercase mb-2 text-[#201b16] group-hover:text-[#5e6540] transition-colors">
                    {step.number}. {step.title}
                  </h4>

                  {/* Short Description */}
                  <p className="text-[11px] sm:text-xs text-[#504539] font-sans leading-normal font-normal max-w-[150px]">
                    {step.shortDesc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Why Choose Us Badge */}
          <div className="lg:col-span-4">
            <WhyChooseUs />
          </div>
        </div>
      </div>

      {/* Step Detail Modal */}
      {selectedStep && (
        <div className="fixed inset-0 bg-[#201b16]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#F8F3EA] max-w-lg w-full rounded-3xl p-8 border border-[#dfd9d1] relative shadow-2xl animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedStep(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#e3dcd4] transition-colors"
            >
              <X className="w-6 h-6 text-[#201b16]" />
            </button>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-[#4c5432] rounded-full flex items-center justify-center text-[#F8F3EA]">
                {getStepIcon(selectedStep.number - 1)}
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#5e6540]">
                  Step 0{selectedStep.number} of 05
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#201b16]">
                  {selectedStep.title} Phase
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#504539] leading-relaxed mb-6">
              {selectedStep.fullDesc}
            </p>

            <div className="bg-[#f0e9df] p-5 rounded-2xl mb-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5e6540] mb-3">
                <Clock className="w-4 h-4" />
                <span>Estimated Duration: {selectedStep.duration}</span>
              </div>

              <h4 className="font-serif font-bold text-sm text-[#201b16] mb-2">Key Deliverables:</h4>
              <ul className="space-y-2">
                {selectedStep.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-[#201b16]">
                    <CheckCircle2 className="w-4 h-4 text-[#5e6540] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => setSelectedStep(null)}
              className="w-full bg-[#4c5432] text-[#F8F3EA] py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#3d4427] transition-colors"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

