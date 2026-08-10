import React, { useState } from 'react';
import { JOURNAL_ARTICLES } from '../data/mockData';
import { JournalArticle } from '../types';
import { ArrowRight, BookOpen, Clock, X } from 'lucide-react';
import { AnimatedEyebrow, AnimatedTitle } from './AnimatedHeading';

export const JournalSection: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  return (
    <section id="journal" className="py-24 px-6 bg-[#F8F3EA] max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <div>
          <AnimatedEyebrow className="text-xs font-bold tracking-[0.25em] uppercase text-[#504539] mb-2">
            From the Journal
          </AnimatedEyebrow>
          <AnimatedTitle className="text-4xl sm:text-5xl font-serif text-[#201b16]">
            Insights on organic living & space design.
          </AnimatedTitle>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {JOURNAL_ARTICLES.map((article) => (
          <div
            key={article.id}
            onClick={() => setActiveArticle(article)}
            className="group cursor-pointer bg-[#f0e9df] rounded-3xl p-6 sm:p-8 border border-[#dfd9d1]/60 flex flex-col justify-between hover:shadow-xl transition-all duration-300"
          >
            <div>
              <div className="overflow-hidden rounded-2xl mb-6">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-[#5e6540] mb-3">
                <span className="bg-[#5e6540]/10 px-3 py-1 rounded-full">{article.category}</span>
                <span className="flex items-center gap-1 text-[#504539]">
                  <Clock className="w-3 h-3" />
                  {article.readTime}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#201b16] mb-3 group-hover:text-[#5e6540] transition-colors leading-snug">
                {article.title}
              </h3>

              <p className="text-sm text-[#504539] font-sans leading-relaxed mb-6">
                {article.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-[#dfd9d1]/50 flex items-center justify-between">
              <span className="text-xs text-[#504539]">By {article.author} • {article.date}</span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#5e6540] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Article <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Article Modal */}
      {activeArticle && (
        <div className="fixed inset-0 bg-[#201b16]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#F8F3EA] max-w-3xl w-full rounded-3xl p-8 sm:p-10 border border-[#dfd9d1] relative max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#e3dcd4] transition-colors"
            >
              <X className="w-6 h-6 text-[#201b16]" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#5e6540] mb-4">
              <BookOpen className="w-4 h-4" />
              <span>{activeArticle.category} • {activeArticle.readTime}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#201b16] mb-4">
              {activeArticle.title}
            </h2>

            <p className="text-xs text-[#504539] mb-6">By {activeArticle.author} — Published {activeArticle.date}</p>

            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="w-full h-80 object-cover rounded-2xl mb-8"
            />

            <div className="space-y-4 text-base text-[#201b16] font-sans leading-relaxed mb-8">
              {activeArticle.content.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <button
              onClick={() => setActiveArticle(null)}
              className="w-full bg-[#5e6540] text-[#F8F3EA] py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#464d2a] transition-colors"
            >
              Close Article
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
