import React, { useState } from 'react';
import { STYLE_QUIZ_QUESTIONS, STYLE_RESULTS } from '../data/mockData';
import { StyleResult } from '../types';
import { X, Sparkles, ArrowRight, RotateCcw, Check, Palette } from 'lucide-react';

interface StyleQuizModalProps {
  onClose: () => void;
  onBookConsultation: (serviceTitle?: string) => void;
}

export const StyleQuizModal: React.FC<StyleQuizModalProps> = ({
  onClose,
  onBookConsultation,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<StyleResult | null>(null);

  const handleSelectOption = (archetype: string) => {
    const updatedAnswers = [...answers, archetype];
    setAnswers(updatedAnswers);

    if (currentQuestionIndex < STYLE_QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Calculate archetype result (most selected or default to organic-modern)
      const counts: Record<string, number> = {};
      updatedAnswers.forEach((ans) => {
        counts[ans] = (counts[ans] || 0) + 1;
      });

      let topArchetype = 'organic-modern';
      let maxCount = 0;
      Object.entries(counts).forEach(([key, count]) => {
        if (count > maxCount) {
          maxCount = count;
          topArchetype = key;
        }
      });

      setResult(STYLE_RESULTS[topArchetype] || STYLE_RESULTS['organic-modern']);
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setResult(null);
  };

  const currentQ = STYLE_QUIZ_QUESTIONS[currentQuestionIndex];

  return (
    <div className="fixed inset-0 bg-[#201b16]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#F8F3EA] max-w-2xl w-full rounded-3xl p-8 sm:p-10 border border-[#dfd9d1] relative max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#e3dcd4] transition-colors"
        >
          <X className="w-6 h-6 text-[#201b16]" />
        </button>

        {!result ? (
          <div>
            {/* Quiz Progress */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#5e6540]">
                <Sparkles className="w-4 h-4 text-[#c4774f]" />
                <span>Interior Archetype Discovery</span>
              </div>
              <span className="text-xs text-[#504539] font-medium">
                Step 0{currentQuestionIndex + 1} of 0{STYLE_QUIZ_QUESTIONS.length}
              </span>
            </div>

            <div className="w-full bg-[#e3dcd4] h-1.5 rounded-full mb-8 overflow-hidden">
              <div
                className="bg-[#5e6540] h-full transition-all duration-300"
                style={{
                  width: `${((currentQuestionIndex + 1) / STYLE_QUIZ_QUESTIONS.length) * 100}%`,
                }}
              ></div>
            </div>

            {/* Question Heading */}
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#201b16] mb-2">
              {currentQ.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#504539] mb-8">{currentQ.subtitle}</p>

            {/* Options List */}
            <div className="space-y-4">
              {currentQ.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleSelectOption(option.archetype)}
                  className="w-full text-left bg-[#f0e9df] hover:bg-[#5e6540]/10 hover:border-[#5e6540] p-5 rounded-2xl border border-[#dfd9d1] transition-all duration-200 group flex items-start justify-between"
                >
                  <div>
                    <h4 className="font-serif font-bold text-lg text-[#201b16] group-hover:text-[#5e6540] transition-colors">
                      {option.label}
                    </h4>
                    <p className="text-xs text-[#504539] font-sans mt-1">{option.desc}</p>
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-[#5e6540]/30 group-hover:border-[#5e6540] group-hover:bg-[#5e6540] flex items-center justify-center shrink-0 mt-1 transition-all">
                    <ArrowRight className="w-3.5 h-3.5 text-transparent group-hover:text-[#F8F3EA] transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Quiz Result Screen */
          <div className="animate-in fade-in duration-300">
            <div className="text-center mb-6">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-[#5e6540]/10 text-[#5e6540] px-3 py-1 rounded-full inline-block mb-3">
                Your Organic Style Match
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#201b16] mb-2">
                {result.title}
              </h3>
              <p className="text-sm italic font-serif text-[#5e6540]">{result.tagline}</p>
            </div>

            <img
              src={result.heroImage}
              alt={result.title}
              className="w-full h-60 object-cover rounded-2xl mb-6 shadow-md"
            />

            <p className="text-sm text-[#504539] font-sans leading-relaxed mb-6">
              {result.description}
            </p>

            {/* Materials & Palette */}
            <div className="bg-[#f0e9df] p-5 rounded-2xl mb-6 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#201b16] mb-2 flex items-center gap-1.5">
                  <Palette className="w-4 h-4 text-[#5e6540]" />
                  <span>Key Tactile Elements</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.materials.map((m, i) => (
                    <span key={i} className="bg-[#F8F3EA] px-2.5 py-1 rounded-lg text-xs text-[#201b16] border border-[#dfd9d1]">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#201b16] mb-2">Recommended Service</h4>
                <p className="text-xs font-semibold text-[#5e6540]">{result.recommendedService}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleReset}
                className="flex items-center justify-center gap-2 border border-[#5e6540]/40 text-[#201b16] py-3.5 px-6 rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#e3dcd4] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Retake Quiz</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onBookConsultation(result.recommendedService);
                }}
                className="flex-1 bg-[#5e6540] text-[#F8F3EA] py-3.5 px-6 rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#464d2a] transition-colors"
              >
                Book {result.recommendedService}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
