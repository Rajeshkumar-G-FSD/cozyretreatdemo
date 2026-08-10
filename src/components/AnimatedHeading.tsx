import React, { useRef, Children, isValidElement } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

/**
 * Shared scroll-triggered entrance animations for section text.
 * AnimatedEyebrow: the small uppercase label above a heading.
 * AnimatedTitle: the heading itself.
 * AnimatedParagraph: the body copy that follows — lighter, faster stagger
 * so a whole paragraph doesn't take too long to resolve.
 * All three reveal word by word (a styled inline chunk, like an italic
 * accent span, animates as one atomic unit so its own styling survives
 * the split; <br/> passes through untouched).
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface AnimatedEyebrowProps {
  className?: string;
  children: React.ReactNode;
  as?: 'p' | 'span';
}

export const AnimatedEyebrow: React.FC<AnimatedEyebrowProps> = ({ className = '', children, as = 'p' }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      ref={ref}
      className={className}
      initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : reduceMotion ? undefined : { opacity: 0, y: 10 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      {children}
    </Tag>
  );
};

/** Splits children into per-word animated spans, sharing one inView + index counter. */
function useWordSplitter(
  inView: boolean,
  reduceMotion: boolean | null,
  opts: { y: number; blur: number; duration: number; startDelay: number; wordDelay: number }
) {
  let chunkIndex = 0;

  const wordSpan = (key: React.Key, node: React.ReactNode) => {
    const idx = chunkIndex++;
    if (reduceMotion) {
      return <React.Fragment key={key}>{node}</React.Fragment>;
    }
    return (
      <motion.span
        key={key}
        className="inline-block"
        initial={{ opacity: 0, y: opts.y, filter: `blur(${opts.blur}px)` }}
        animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
        transition={{ duration: opts.duration, ease: EASE, delay: opts.startDelay + idx * opts.wordDelay }}
      >
        {node}
      </motion.span>
    );
  };

  const renderChild = (child: React.ReactNode, key: React.Key): React.ReactNode => {
    if (typeof child === 'string') {
      const tokens = child.split(/(\s+)/);
      return tokens.map((tok, i) => {
        if (tok === '') return null;
        if (/^\s+$/.test(tok)) return <React.Fragment key={`${key}-sp-${i}`}>{tok}</React.Fragment>;
        return wordSpan(`${key}-w-${i}`, tok);
      });
    }
    if (isValidElement(child)) {
      if (child.type === 'br') return child;
      return wordSpan(key, child);
    }
    return child;
  };

  return renderChild;
}

interface AnimatedTitleProps {
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  children: React.ReactNode;
  /** Seconds before the first word starts — lets the eyebrow lead. */
  startDelay?: number;
  /** Seconds between each word/chunk. */
  wordDelay?: number;
}

export const AnimatedTitle: React.FC<AnimatedTitleProps> = ({
  as: Tag = 'h2',
  className = '',
  children,
  startDelay = 0.12,
  wordDelay = 0.045,
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduceMotion = useReducedMotion();
  const renderChild = useWordSplitter(inView, reduceMotion, {
    y: 18,
    blur: 8,
    duration: 0.6,
    startDelay,
    wordDelay,
  });

  return (
    <Tag ref={ref as any} className={className}>
      {Children.map(children, (child, i) => renderChild(child, i))}
    </Tag>
  );
};

interface AnimatedParagraphProps {
  as?: 'p' | 'div';
  className?: string;
  children: React.ReactNode;
  startDelay?: number;
  wordDelay?: number;
}

/** Body copy reveal — same word-by-word blur-in as AnimatedTitle, tuned lighter
 *  (smaller blur/rise, tighter stagger) so a full paragraph settles quickly. */
export const AnimatedParagraph: React.FC<AnimatedParagraphProps> = ({
  as: Tag = 'p',
  className = '',
  children,
  startDelay = 0.05,
  wordDelay = 0.012,
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduceMotion = useReducedMotion();
  const renderChild = useWordSplitter(inView, reduceMotion, {
    y: 8,
    blur: 4,
    duration: 0.45,
    startDelay,
    wordDelay,
  });

  return (
    <Tag ref={ref as any} className={className}>
      {Children.map(children, (child, i) => renderChild(child, i))}
    </Tag>
  );
};
