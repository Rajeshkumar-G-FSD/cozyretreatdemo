import React, { useState, useMemo } from 'react';
import {
  Home, Mountain, PawPrint, Clock, Sparkles, ConciergeBell, Sofa, Car,
  Search, Check, LucideIcon,
} from 'lucide-react';
import { FACILITY_CATEGORIES } from '../data/mockData';
import { FacilityCategory } from '../types';
import { AnimatedEyebrow, AnimatedTitle, AnimatedParagraph } from './AnimatedHeading';

const CATEGORY_ICONS: Record<FacilityCategory['iconName'], LucideIcon> = {
  facilities: Home,
  view: Mountain,
  pets: PawPrint,
  timing: Clock,
  amenities: Sparkles,
  services: ConciergeBell,
  seating: Sofa,
  transfers: Car,
};

export const FacilitiesSection: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(FACILITY_CATEGORIES[0].id);
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    if (!query.trim()) return FACILITY_CATEGORIES;
    const q = query.trim().toLowerCase();
    return FACILITY_CATEGORIES.filter(
      (cat) =>
        cat.label.toLowerCase().includes(q) ||
        cat.items.some((item) => item.toLowerCase().includes(q))
    );
  }, [query]);

  const activeCategory: FacilityCategory =
    filteredCategories.find((c) => c.id === activeCategoryId) || filteredCategories[0] || FACILITY_CATEGORIES[0];

  const visibleItems = useMemo(() => {
    if (!query.trim()) return activeCategory.items;
    const q = query.trim().toLowerCase();
    if (activeCategory.label.toLowerCase().includes(q)) return activeCategory.items;
    return activeCategory.items.filter((item) => item.toLowerCase().includes(q));
  }, [activeCategory, query]);

  const ActiveIcon = CATEGORY_ICONS[activeCategory.iconName];

  const totalCount = FACILITY_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <section id="facilities" className="py-20 sm:py-28 px-6 bg-[#F8F3EA] relative overflow-hidden">
      {/* Botanical Line Art Illustration */}
      <div className="absolute top-10 left-2 sm:left-8 w-40 sm:w-56 h-40 sm:h-56 pointer-events-none opacity-30 text-[#5e6540] -scale-x-100">
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M160 20 C140 60 100 120 40 180" strokeLinecap="round" />
          <path d="M160 20 C130 30 110 50 120 70 C140 60 155 40 160 20Z" fill="currentColor" fillOpacity="0.1" />
          <path d="M135 60 C105 70 85 90 95 110 C115 100 130 80 135 60Z" fill="currentColor" fillOpacity="0.1" />
          <path d="M100 105 C70 115 50 135 60 155 C80 145 95 125 100 105Z" fill="currentColor" fillOpacity="0.1" />
        </svg>
      </div>

      <div className="max-w-[1320px] mx-auto text-center mb-14 relative z-10">
        <AnimatedEyebrow className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8c7853] mb-3">
          THE OOTY VILLA
        </AnimatedEyebrow>
        <AnimatedTitle className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#201b16] leading-tight font-normal mb-4">
          Common facilities,<br />
          shared by <span className="italic font-serif text-[#5e6540]">every room.</span>
        </AnimatedTitle>
        <AnimatedParagraph className="text-sm sm:text-base text-[#504539] max-w-xl mx-auto leading-relaxed">
          {totalCount}+ comforts and conveniences available across the entire retreat &mdash; no matter which room you book.
        </AnimatedParagraph>
      </div>

      {/* Panel */}
      <div className="max-w-[1320px] mx-auto relative z-10 bg-[#EFE9DF] border border-[#e2dacd] rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row">
          {/* Sidebar */}
          <div className="md:w-[300px] shrink-0 md:border-r border-[#e2dacd] bg-[#EFE9DF]">
            {/* Search */}
            <div className="p-5 sm:p-6 border-b border-[#e2dacd]">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8c7853]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search facilities..."
                  className="w-full bg-[#F8F3EA] border border-[#dfd9d1] rounded-full pl-10 pr-4 py-2.5 text-sm text-[#201b16] placeholder:text-[#a89c85] focus:outline-none focus:border-[#5e6540] transition-colors"
                />
              </div>
            </div>

            {/* Category List */}
            <div className="flex md:block overflow-x-auto md:overflow-visible px-2 md:px-3 py-3 gap-1 md:gap-0 md:max-h-[520px] md:overflow-y-auto">
              {filteredCategories.length === 0 && (
                <p className="px-4 py-6 text-sm text-[#8c7853] italic">No facilities match "{query}".</p>
              )}
              {filteredCategories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.iconName];
                const isActive = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`shrink-0 md:w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl md:rounded-lg transition-all duration-200 whitespace-nowrap md:whitespace-normal ${
                      isActive
                        ? 'bg-[#4c5432] text-[#F8F3EA] shadow-sm'
                        : 'text-[#504539] hover:bg-[#e3dcd4]/60'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-[#F8F3EA]/15 text-[#F8F3EA]' : 'bg-[#F8F3EA] text-[#5e6540]'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.8} />
                    </span>
                    <span className={`text-sm font-medium ${isActive ? 'text-[#F8F3EA]' : 'text-[#201b16]'}`}>
                      {cat.label}
                    </span>
                    <span
                      className={`ml-auto text-[11px] font-semibold rounded-full px-2 py-0.5 ${
                        isActive ? 'bg-[#F8F3EA]/15 text-[#F8F3EA]' : 'bg-[#F8F3EA] text-[#8c7853]'
                      }`}
                    >
                      {cat.items.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 bg-[#FBF8F2] p-6 sm:p-9 md:max-h-[600px] md:overflow-y-auto">
            <div className="flex items-center gap-3 mb-7">
              <span className="w-11 h-11 rounded-full bg-[#4c5432] flex items-center justify-center shrink-0">
                <ActiveIcon className="w-5 h-5 text-[#F8F3EA]" strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#201b16] leading-snug">
                  {activeCategory.label}
                </h3>
                <p className="text-xs text-[#8c7853] font-medium tracking-wide">
                  {visibleItems.length} {visibleItems.length === 1 ? 'item' : 'items'} available
                </p>
              </div>
            </div>

            {visibleItems.length === 0 ? (
              <p className="text-sm text-[#8c7853] italic">No items match "{query}" in this category.</p>
            ) : (
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                {visibleItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#e9e3d5] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-[#5e6540]" strokeWidth={3} />
                    </span>
                    <span className="text-sm text-[#3a3128] leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
