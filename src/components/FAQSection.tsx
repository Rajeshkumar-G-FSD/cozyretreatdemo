import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS, PROPERTY_INFO } from '../data/mockData';
import { ChevronDown, Phone } from 'lucide-react';
import { AnimatedEyebrow, AnimatedTitle } from './AnimatedHeading';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faq" className="py-20 sm:py-28 px-6 bg-[#F8F3EA] relative overflow-hidden">
      <div className="max-w-[820px] mx-auto relative z-10">
        <div className="text-center mb-14">
          <AnimatedEyebrow className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8c7853] mb-3">
            FREQUENTLY ASKED QUESTIONS
          </AnimatedEyebrow>
          <AnimatedTitle className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#201b16] leading-tight font-normal">
            Questions, <span className="italic font-serif text-[#5e6540]">answered.</span>
          </AnimatedTitle>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = item.id === openId;
            return (
              <div
                key={item.id}
                className="bg-[#EFE9DF] border border-[#e2dacd] rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-4 sm:py-5"
                >
                  <span className="font-serif text-sm sm:text-base text-[#201b16] leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full border border-[#c4bba8]/60 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#4c5432] border-[#4c5432]' : ''
                    }`}
                  >
                    <ChevronDown className={`w-4 h-4 ${isOpen ? 'text-[#F8F3EA]' : 'text-[#5e6540]'}`} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm text-[#504539] leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still have questions? */}
        <div className="text-center mt-12">
          <p className="text-xs sm:text-sm text-[#504539] mb-3">Still have questions?</p>
          <a
            href={`tel:${PROPERTY_INFO.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.15em] uppercase text-[#5e6540] hover:text-[#3d4427] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            {PROPERTY_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  );
};
