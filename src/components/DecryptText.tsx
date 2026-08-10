import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface DecryptTextProps {
  text: string;
  className?: string;
  /** ms between each scramble tick */
  speed?: number;
  /** how many ticks before the text is fully resolved */
  duration?: number;
  characters?: string;
  /**
   * 'view' (default) — scrambles once when it scrolls into view; for a
   * standalone stat that renders once and stays put.
   * 'mount' — starts the moment the component mounts, ignoring scroll
   * position; for content that gets freshly (re)mounted on its own, like
   * the active card in a carousel, so it re-decrypts each time it appears.
   */
  trigger?: 'view' | 'mount';
  /** Fires once the text has fully resolved (immediately, if reduced motion is on). */
  onComplete?: () => void;
}

/**
 * Scrambles through random characters before resolving to the real text.
 * Used for the Google-reviews stat (mode="view") and for the featured
 * review quote in the testimonials carousel (mode="mount", replaying
 * each time a new review becomes the active card).
 */
export const DecryptText: React.FC<DecryptTextProps> = ({
  text,
  className = '',
  speed = 35,
  duration = 12,
  characters = '0123456789★.',
  trigger = 'view',
  onComplete,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const scrolledIntoView = useInView(ref, { once: true, margin: '-40px' });
  const active = trigger === 'mount' ? true : scrolledIntoView;
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? text : text.replace(/[^\s]/g, ' '));

  // Keep a stable ref to the latest callback so the effect below doesn't
  // need it as a dependency (the parent typically passes a fresh function
  // each render).
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!active) return;
    if (reduceMotion) {
      setDisplay(text);
      onCompleteRef.current?.();
      return;
    }
    let tick = 0;
    const interval = setInterval(() => {
      tick += 1;
      const revealCount = Math.floor((tick / duration) * text.length);
      const next = text
        .split('')
        .map((char, i) => {
          if (char === ' ' || char === '·') return char;
          if (i < revealCount) return char;
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join('');
      setDisplay(next);
      if (tick >= duration) {
        clearInterval(interval);
        onCompleteRef.current?.();
      }
    }, speed);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reduceMotion, text]);

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={reduceMotion ? undefined : { opacity: 0 }}
      animate={active ? { opacity: 1 } : reduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {display}
    </motion.span>
  );
};
