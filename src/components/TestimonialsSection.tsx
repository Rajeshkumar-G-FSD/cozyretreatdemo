import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data/mockData';
import { Testimonial } from '../types';
import { ChevronLeft, ChevronRight, ChevronDown, X, Check, Star, ThumbsUp, PenLine } from 'lucide-react';
import { AnimatedEyebrow, AnimatedTitle } from './AnimatedHeading';
import { DecryptText } from './DecryptText';

// How long a slide stays up, once its quote has fully decrypted, before auto-advancing
const READ_MS = 2800;

// Every card — short review or long — renders at this same fixed height;
// the quote area scrolls internally rather than truncating or resizing the card.
const CARD_HEIGHT = 420;

// Avatar background rotates through the site's own palette so initials-only
// avatars still feel designed rather than default-grey.
const AVATAR_COLORS = ['#4c5432', '#be6e46', '#5e6540', '#8c7853'];

const GoogleMark: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.56 2.7-3.87 2.7-6.62z" fill="#4285F4" />
    <path d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.81.54-1.85.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.96v2.33A9 9 0 0 0 9 18z" fill="#34A853" />
    <path d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.03l2.99-2.33z" fill="#FBBC05" />
    <path d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.97l2.99 2.33C4.66 5.17 6.65 3.58 9 3.58z" fill="#EA4335" />
  </svg>
);

const StarRow: React.FC<{ rating: number; size?: string }> = ({ rating, size = 'w-3.5 h-3.5' }) => (
  <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`${size} ${i < rating ? 'fill-[#e08a3c] text-[#e08a3c]' : 'fill-transparent text-[#d6cebf]'}`}
        strokeWidth={1.5}
      />
    ))}
  </div>
);

const QUOTE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

const ReviewCard: React.FC<{
  testimonial: Testimonial;
  index: number;
  compact?: boolean;
  decrypt?: boolean;
  onQuoteRevealed?: () => void;
}> = ({ testimonial, index, compact, decrypt, onQuoteRevealed }) => {
  const initials = testimonial.avatar || testimonial.name.charAt(0);
  const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];
  const quoteRef = useRef<HTMLDivElement>(null);
  const [hasMore, setHasMore] = useState(false);

  // Only true when the quote genuinely doesn't fit — drives an honest
  // "scroll for more" cue rather than a fake one shown on every card.
  const checkOverflow = useCallback(() => {
    const el = quoteRef.current;
    if (!el) return;
    // Hides itself once the reader has scrolled down to the last of the text.
    setHasMore(el.scrollHeight - el.clientHeight - el.scrollTop > 4);
  }, []);

  useEffect(() => {
    checkOverflow();
    const el = quoteRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(checkOverflow);
    observer.observe(el);
    return () => observer.disconnect();
  }, [checkOverflow, testimonial.quote]);

  const handleRevealed = useCallback(() => {
    checkOverflow();
    onQuoteRevealed?.();
  }, [checkOverflow, onQuoteRevealed]);

  return (
    <div
      className={`flex flex-col h-full bg-[#FBF8F2] border border-[#e8e1d5] rounded-[26px] p-6 sm:p-7 ${
        compact ? 'shadow-lg' : 'shadow-sm'
      }`}
    >
      {/* Top row: avatar / name / date */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 text-[#F8F3EA] text-sm font-bold tracking-tight"
            style={{ backgroundColor: avatarColor }}
          >
            {initials}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-sm text-[#201b16] truncate">{testimonial.name}</p>
            <div className="flex items-center gap-1.5 text-[11px] text-[#8c7853] font-medium">
              <GoogleMark className="w-3 h-3" />
              <span>Google review</span>
            </div>
          </div>
        </div>
        {testimonial.date && (
          <span className="text-[11px] text-[#8c7853] font-medium whitespace-nowrap shrink-0 pt-1">
            {testimonial.date}
          </span>
        )}
      </div>

      {/* Rating */}
      {typeof testimonial.rating === 'number' && (
        <div className="flex items-center gap-2 mb-3">
          <StarRow rating={testimonial.rating} />
          <span className="text-xs font-bold text-[#201b16]">{testimonial.rating.toFixed(1)}</span>
        </div>
      )}

      {/* Tags */}
      {testimonial.tags && testimonial.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {testimonial.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#5e6540] bg-[#5e6540]/10 border border-[#5e6540]/15 rounded-full px-2.5 py-1"
            >
              <ThumbsUp className="w-2.5 h-2.5" />
              {tag}
            </span>
          ))}
          {testimonial.tags.length > 4 && (
            <span className="text-[10.5px] font-medium text-[#8c7853] px-1 py-1">
              +{testimonial.tags.length - 4} more
            </span>
          )}
        </div>
      )}

      {/* Quote — full text always, scrolling inside its own space rather than
          truncating, so every card can share the same fixed height. */}
      <div className="relative flex-1 min-h-0">
        <div ref={quoteRef} onScroll={checkOverflow} className="h-full overflow-y-auto pr-1 -mr-1">
          <p className="text-[13px] sm:text-sm text-[#3a3128] font-sans leading-relaxed">
            {decrypt ? (
              <DecryptText
                text={testimonial.quote}
                characters={QUOTE_CHARS}
                speed={45}
                duration={32}
                onComplete={handleRevealed}
              />
            ) : (
              testimonial.quote
            )}
          </p>
        </div>

        {/* Honest "there's more" cue — only rendered when the text truly overflows */}
        {hasMore && (
          <div className="absolute bottom-0 left-0 right-1 flex items-end justify-center pb-0.5 pt-6 pointer-events-none bg-gradient-to-t from-[#FBF8F2] to-transparent">
            <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#8c7853] bg-[#FBF8F2] px-2 rounded-full">
              Scroll for more
              <ChevronDown className="w-3 h-3" />
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [submittedReview, setSubmittedReview] = useState(false);
  // Whether the active card's quote has finished decrypting — the read
  // timer (and thus the auto-advance) only starts once this flips true.
  const [quoteRevealed, setQuoteRevealed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const [newReview, setNewReview] = useState({ name: '', location: '', quote: '' });

  const count = TESTIMONIALS.length;

  const avgRating = useMemo(() => {
    const rated = TESTIMONIALS.filter((t) => typeof t.rating === 'number');
    if (!rated.length) return 5;
    return rated.reduce((sum, t) => sum + (t.rating || 0), 0) / rated.length;
  }, []);

  const goTo = useCallback((idx: number) => {
    setCurrentIndex(((idx % count) + count) % count);
  }, [count]);

  const next = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const prev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  // A new slide means a fresh decrypt is starting — reset until it reports back done.
  useEffect(() => {
    setQuoteRevealed(false);
  }, [currentIndex]);

  const handleQuoteRevealed = useCallback(() => setQuoteRevealed(true), []);

  // Autoplay — advance READ_MS after the active card's text has actually finished
  // decrypting (not on a fixed timer that could fire mid-scramble), paused on
  // hover/focus, skipped for reduced-motion users.
  useEffect(() => {
    if (!quoteRevealed || isPaused || prefersReducedMotion) return;
    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % count);
    }, READ_MS);
    return () => clearTimeout(timer);
  }, [quoteRevealed, isPaused, prefersReducedMotion, count]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.quote) return;
    setSubmittedReview(true);
    setTimeout(() => {
      setSubmittedReview(false);
      setShowReviewModal(false);
      setNewReview({ name: '', location: '', quote: '' });
    }, 2000);
  };

  // Signed offset from the active card, shortest direction around the loop
  const offsetOf = (idx: number) => {
    let raw = idx - currentIndex;
    raw = ((raw % count) + count) % count;
    if (raw > count / 2) raw -= count;
    return raw;
  };

  const spacing = prefersReducedMotion ? 40 : 250;
  const angle = prefersReducedMotion ? 0 : 30;
  const springTransition = prefersReducedMotion
    ? { duration: 0.25 }
    : { type: 'spring' as const, stiffness: 260, damping: 30 };

  return (
    <section id="testimonials" className="py-20 sm:py-28 px-6 bg-[#F8F3EA] relative overflow-hidden">
      {/* Botanical Line Art */}
      <div className="absolute bottom-6 left-2 sm:left-8 w-40 sm:w-56 h-40 sm:h-56 pointer-events-none opacity-20 text-[#5e6540] scale-y-[-1]">
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M160 20 C140 60 100 120 40 180" strokeLinecap="round" />
          <path d="M160 20 C130 30 110 50 120 70 C140 60 155 40 160 20Z" fill="currentColor" fillOpacity="0.1" />
          <path d="M135 60 C105 70 85 90 95 110 C115 100 130 80 135 60Z" fill="currentColor" fillOpacity="0.1" />
        </svg>
      </div>

      <div className="max-w-[1320px] mx-auto text-center relative z-10">
        {/* Header */}
        <AnimatedEyebrow className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8c7853] mb-3">
          GUEST REVIEWS
        </AnimatedEyebrow>
        <AnimatedTitle className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#201b16] mb-5 font-normal leading-tight">
          Loved by our <span className="italic font-serif text-[#5e6540]">guests.</span>
        </AnimatedTitle>

        {/* Aggregate rating */}
        <div className="inline-flex items-center gap-3 bg-[#EFE9DF] border border-[#e2dacd] rounded-full pl-4 pr-5 py-2 mb-14">
          <GoogleMark className="w-5 h-5" />
          <span className="text-lg font-bold text-[#201b16] tabular-nums">
            <DecryptText text={avgRating.toFixed(1)} speed={55} duration={16} />
          </span>
          <StarRow rating={Math.round(avgRating)} size="w-4 h-4" />
          <span className="text-xs text-[#504539] font-medium">
            &middot; {count} Google reviews
          </span>
        </div>

        {/* ---- Desktop: 3D coverflow carousel ---- */}
        <div
          className="hidden md:block relative"
          style={{ perspective: '1400px' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="relative flex items-center justify-center" style={{ height: CARD_HEIGHT }}>
            {TESTIMONIALS.map((t, idx) => {
              const offset = offsetOf(idx);
              const abs = Math.abs(offset);
              const visible = abs <= 2;
              return (
                <motion.div
                  key={t.id}
                  className={`absolute top-1/2 left-1/2 w-[360px] ${offset !== 0 ? 'cursor-pointer' : ''}`}
                  style={{
                    marginLeft: '-180px',
                    marginTop: -CARD_HEIGHT / 2,
                    transformStyle: 'preserve-3d',
                  }}
                  animate={{
                    x: offset * spacing,
                    rotateY: -offset * angle,
                    scale: 1 - Math.min(abs, 2) * 0.1,
                    opacity: visible ? 1 - abs * 0.32 : 0,
                    zIndex: 50 - abs,
                  }}
                  transition={springTransition}
                  onClick={() => offset !== 0 && goTo(idx)}
                  aria-hidden={offset !== 0}
                >
                  <div style={{ height: CARD_HEIGHT }}>
                    <ReviewCard
                      testimonial={t}
                      index={idx}
                      compact={offset === 0}
                      decrypt={offset === 0}
                      onQuoteRevealed={offset === 0 ? handleQuoteRevealed : undefined}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ---- Mobile: single-card slide ---- */}
        <div
          className="md:hidden relative overflow-hidden"
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={TESTIMONIALS[currentIndex].id}
              initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -40 }}
              transition={springTransition}
            >
              <div style={{ height: CARD_HEIGHT }}>
                <ReviewCard
                  testimonial={TESTIMONIALS[currentIndex]}
                  index={currentIndex}
                  compact
                  decrypt
                  onQuoteRevealed={handleQuoteRevealed}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-5 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#d6cebf] flex items-center justify-center text-[#201b16] hover:bg-[#4c5432] hover:text-[#F8F3EA] transition-colors shrink-0 bg-[#F8F3EA]"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-1.5 max-w-[220px] sm:max-w-none overflow-x-auto sm:overflow-visible px-1">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => goTo(idx)}
                aria-label={`Show review from ${t.name}`}
                aria-current={idx === currentIndex}
                className={`h-1.5 rounded-full transition-all duration-300 shrink-0 ${
                  idx === currentIndex ? 'w-6 bg-[#4c5432]' : 'w-1.5 bg-[#d6cebf] hover:bg-[#a29883]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#d6cebf] flex items-center justify-center text-[#201b16] hover:bg-[#4c5432] hover:text-[#F8F3EA] transition-colors shrink-0 bg-[#F8F3EA]"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Write a review CTA */}
        <button
          onClick={() => setShowReviewModal(true)}
          className="inline-flex items-center gap-2 mt-10 text-xs font-bold tracking-[0.15em] uppercase text-[#5e6540] hover:text-[#3d4427] transition-colors"
        >
          <PenLine className="w-3.5 h-3.5" />
          Share your stay
        </button>
      </div>

      {/* Review Submission Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-[#201b16]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#F8F3EA] max-w-md w-full rounded-3xl p-8 border border-[#dfd9d1] relative shadow-2xl animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowReviewModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#e3dcd4] transition-colors"
            >
              <X className="w-6 h-6 text-[#201b16]" />
            </button>

            {submittedReview ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-[#4c5432] text-[#F8F3EA] rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#201b16]">Thank You!</h3>
                <p className="text-xs text-[#504539] font-sans">Your story has been received and will be curated onto our reviews wall.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4 text-left">
                <h3 className="font-serif text-2xl font-bold text-[#201b16]">Share Your Stay</h3>
                <p className="text-xs text-[#504539]">We'd love to hear how your time at Cozy Retreat felt.</p>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Priya S."
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                    City & State
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Chennai, Tamil Nadu"
                    value={newReview.location}
                    onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                    className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                    Your Stay, In Your Words
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about the rooms, the food, the view, the staff..."
                    value={newReview.quote}
                    onChange={(e) => setNewReview({ ...newReview, quote: e.target.value })}
                    className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#4c5432] text-[#F8F3EA] py-3.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#3d4427] transition-colors mt-2"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
