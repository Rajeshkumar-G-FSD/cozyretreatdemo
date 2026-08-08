import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { ChevronLeft, ChevronRight, X, Check } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [submittedReview, setSubmittedReview] = useState(false);

  const [newReview, setNewReview] = useState({
    name: '',
    location: '',
    quote: '',
  });

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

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

  return (
    <section className="py-20 sm:py-28 px-6 bg-[#F8F3EA] relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto text-center relative z-10">
        {/* Header */}
        <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8c7853] mb-3">
          KIND WORDS
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#201b16] mb-14 font-normal leading-tight">
          Stories from our clients.
        </h2>

        {/* Carousel Container */}
        <div className="flex items-center justify-between gap-3 sm:gap-6">
          {/* Previous Arrow */}
          <button
            onClick={prevTestimonial}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#d6cebf] flex items-center justify-center text-[#201b16] hover:bg-[#4c5432] hover:text-[#F8F3EA] transition-colors shrink-0 bg-[#F8F3EA]"
            aria-label="Previous story"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* 3 Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {TESTIMONIALS.map((testimonial, idx) => {
              const isFocused = idx === currentIndex;
              return (
                <div
                  key={testimonial.id}
                  className={`text-left bg-[#F8F3EA] p-6 sm:p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 relative border border-[#e8e1d5] ${
                    idx !== currentIndex ? 'hidden md:flex' : 'flex'
                  } ${isFocused ? 'shadow-sm' : ''}`}
                >
                  <div>
                    {/* Double Quote Mark */}
                    <div className="font-serif text-3xl sm:text-4xl text-[#5e6540] font-normal leading-none mb-3">
                      “ “
                    </div>
                    {/* Quote text */}
                    <p className="text-xs sm:text-sm text-[#201b16] font-sans leading-relaxed mb-6 font-normal">
                      "{testimonial.quote}"
                    </p>
                  </div>

                  {/* Author info */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#e2dacd]">
                    <div>
                      <p className="font-bold text-xs tracking-[0.15em] uppercase text-[#201b16]">
                        — {testimonial.name}
                      </p>
                      <p className="text-xs text-[#504539] font-sans font-normal mt-0.5">
                        {testimonial.location}
                      </p>
                    </div>
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Next Arrow */}
          <button
            onClick={nextTestimonial}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#d6cebf] flex items-center justify-center text-[#201b16] hover:bg-[#4c5432] hover:text-[#F8F3EA] transition-colors shrink-0 bg-[#F8F3EA]"
            aria-label="Next story"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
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
                <p className="text-xs text-[#504539] font-sans">Your story has been received and will be curated onto our testimonial wall.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4 text-left">
                <h3 className="font-serif text-2xl font-bold text-[#201b16]">Share Your Experience</h3>
                <p className="text-xs text-[#504539]">We love hearing how your home has nurtured your well-being.</p>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                    Your Name(s)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Sarah & Michael M."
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
                    placeholder="e.g., Austin, Texas"
                    value={newReview.location}
                    onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                    className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#504539] mb-1">
                    Your Reflection / Story
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe how the design process and final space impacted your lifestyle..."
                    value={newReview.quote}
                    onChange={(e) => setNewReview({ ...newReview, quote: e.target.value })}
                    className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-4 py-2.5 text-sm text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#4c5432] text-[#F8F3EA] py-3.5 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#3d4427] transition-colors mt-2"
                >
                  Submit Story
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

