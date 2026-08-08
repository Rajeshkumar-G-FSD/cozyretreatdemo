import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/mockData';
import { ProcessStep } from '../types';
import { Eye, PenTool, Edit3, Briefcase, Heart, CheckCircle2, Clock, X } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<ProcessStep | null>(null);

  const getStepIcon = (iconName: ProcessStep['iconName']) => {
    switch (iconName) {
      case 'eye':
        return <Eye className="w-7 h-7 text-[#F8F3EA]" />;
      case 'pen':
        return <PenTool className="w-7 h-7 text-[#F8F3EA]" />;
      case 'edit-3':
        return <Edit3 className="w-7 h-7 text-[#F8F3EA]" />;
      case 'briefcase':
        return <Briefcase className="w-7 h-7 text-[#F8F3EA]" />;
      case 'heart':
        return <Heart className="w-7 h-7 text-[#F8F3EA]" />;
      default:
        return <Eye className="w-7 h-7 text-[#F8F3EA]" />;
    }
  };

  return (
    <section id="process" className="py-24 px-6 relative bg-[#F8F3EA]">
      <div className="max-w-[1200px] mx-auto text-center mb-24">
        <p className="text-xs font-bold tracking-[0.25em] uppercase text-[#504539] mb-4">
          Our Process
        </p>
        <h2 className="text-4xl sm:text-5xl font-serif text-[#201b16]">
          A thoughtful process. Effortless experience.
        </h2>
      </div>

      <div className="max-w-[1000px] mx-auto relative">
        {/* Background SVG Dotted Curve for Desktop */}
        <div className="dotted-line hidden md:block"></div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              onClick={() => setSelectedStep(step)}
              className="text-center flex flex-col items-center group cursor-pointer"
            >
              <div className="w-16 h-16 bg-[#5e6540] rounded-full flex items-center justify-center text-[#F8F3EA] mb-6 shadow-md border-4 border-[#F8F3EA] group-hover:scale-110 group-hover:bg-[#464d2a] transition-all duration-300">
                {getStepIcon(step.iconName)}
              </div>

              <h4 className="font-bold text-sm tracking-[0.2em] uppercase mb-2 text-[#201b16] group-hover:text-[#5e6540] transition-colors">
                {step.number}. {step.title}
              </h4>
              <p className="text-xs text-[#504539] font-sans leading-relaxed">
                {step.shortDesc}
              </p>

              <span className="mt-3 text-[10px] font-semibold tracking-wider text-[#5e6540] bg-[#5e6540]/10 px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                View Details
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Step Detail Drawer / Modal */}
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
              <div className="w-12 h-12 bg-[#5e6540] rounded-full flex items-center justify-center text-[#F8F3EA]">
                {getStepIcon(selectedStep.iconName)}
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
              className="w-full bg-[#5e6540] text-[#F8F3EA] py-3 rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#464d2a] transition-colors"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
