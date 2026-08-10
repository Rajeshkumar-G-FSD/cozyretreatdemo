import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

export const WhyChooseUs: React.FC = () => {
  const points = [
    {
      title: 'Wellness-focused design',
      icon: (
        <svg className="w-[18px] h-[18px] text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
          <path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9zM12 3a9 9 0 0 0-9 9h18a9 9 0 0 0-9-9z" />
        </svg>
      )
    },
    {
      title: 'Sustainable & natural materials',
      icon: (
        <svg className="w-[18px] h-[18px] text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
          <path d="M12 22C12 17 8 13 8 8C12 9 12 13 12 17M12 17C12 13 16 9 20 8C20 13 16 17 12 22Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'Personalized, boutique approach',
      icon: (
        <svg className="w-[18px] h-[18px] text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
          <path d="M8 21h8M12 21v-3M9 18h6c1 0 2-1 2-2.5 0-2-1.5-3-2.5-4C13.5 10.5 14 7 14 5c0-1.5-1-2-2-2s-2 .5-2 2c0 2 .5 5.5-.5 6.5-1 1-2.5 2-2.5 4 0 1.5 1 2.5 2 2.5z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'Timeless, soulful spaces',
      icon: (
        <svg className="w-[18px] h-[18px] text-[#F8F3EA]" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
          <path d="M3 21h18M5 21V7l7-4 7 4v14M9 18h6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
  ];

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduceMotion = useReducedMotion();

  return (
    <div
      ref={ref}
      className="w-full bg-[#4c5432] text-[#F8F3EA] rounded-[36px] sm:rounded-[44px] px-7 sm:px-9 py-9 sm:py-11 shadow-lg relative overflow-hidden"
    >
      {/* Soft radial glow for depth */}
      <div
        className="absolute -top-16 -right-16 w-56 h-56 rounded-full pointer-events-none opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(248,243,234,0.14), transparent 70%)' }}
      />

      {/* Eyebrow */}
      <div className="flex items-center justify-center gap-3 mb-8 relative z-10">
        <span className="h-px w-6 bg-[#a29883]/50" />
        <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#c4bba8] whitespace-nowrap">
          Why Choose Us
        </p>
        <span className="h-px w-6 bg-[#a29883]/50" />
      </div>

      {/* List */}
      <ul className="relative z-10">
        {points.map((p, idx) => (
          <motion.li
            key={idx}
            className={`flex items-center gap-4 py-3.5 ${
              idx !== points.length - 1 ? 'border-b border-[#F8F3EA]/10' : ''
            }`}
            initial={reduceMotion ? undefined : { opacity: 0, x: -14 }}
            animate={inView ? { opacity: 1, x: 0 } : reduceMotion ? undefined : { opacity: 0, x: -14 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 + idx * 0.1 }}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-[#F8F3EA]/10 ring-1 ring-inset ring-[#F8F3EA]/15">
              {p.icon}
            </div>
            <span className="text-xs sm:text-[13.5px] font-sans font-medium text-[#F8F3EA] leading-snug">
              {p.title}
            </span>
          </motion.li>
        ))}
      </ul>

      {/* Botanical Line Art in bottom right corner */}
      <div className="absolute -bottom-4 -right-4 w-28 h-28 pointer-events-none opacity-30 text-[#e0d6c3]">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M10 90 C30 60 50 30 90 10" strokeLinecap="round" />
          <path d="M30 60 C20 50 15 35 25 25 C35 35 30 50 30 60Z" fill="currentColor" fillOpacity="0.1" />
          <path d="M50 40 C40 30 35 15 45 5 C55 15 50 30 50 40Z" fill="currentColor" fillOpacity="0.1" />
        </svg>
      </div>
    </div>
  );
};
