import React, { useMemo } from 'react';
import { ROOM_CATEGORIES, PROPERTY_INFO, TESTIMONIALS } from '../data/mockData';
import { RoomCategory } from '../types';
import { BedDouble, Briefcase, Users, TreePine, MapPin, CalendarCheck, Star } from 'lucide-react';
import { AnimatedEyebrow, AnimatedTitle, AnimatedParagraph } from './AnimatedHeading';

const ROOM_ICONS: Record<RoomCategory['iconName'], React.ElementType> = {
  deluxe: BedDouble,
  executive: Briefcase,
  family: Users,
  villa: TreePine,
};

export const AboutPropertySection: React.FC = () => {
  const avgRating = useMemo(() => {
    const rated = TESTIMONIALS.filter((t) => typeof t.rating === 'number');
    if (!rated.length) return 5;
    return rated.reduce((sum, t) => sum + (t.rating || 0), 0) / rated.length;
  }, []);

  return (
    <section id="about-retreat" className="py-20 sm:py-28 px-6 bg-[#F8F3EA] relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <AnimatedEyebrow className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8c7853] mb-3">
            THE PROPERTY
          </AnimatedEyebrow>
          <AnimatedTitle className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#201b16] leading-tight font-normal mb-5">
            About <span className="italic font-serif text-[#5e6540]">Cozy Retreat,</span> Ooty.
          </AnimatedTitle>
          <AnimatedParagraph className="text-sm sm:text-base text-[#504539] leading-relaxed">
            A haven for travelers seeking comfort, elegance, and warm hospitality. Established in{' '}
            {PROPERTY_INFO.established}, Cozy Retreat sits near {PROPERTY_INFO.landmark} in Udagamandalam,
            offering easy access to Ooty's key attractions along with genuinely attentive, personal service.
          </AnimatedParagraph>

          {/* Trust strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-7 text-xs font-medium text-[#504539]">
            <span className="inline-flex items-center gap-1.5">
              <CalendarCheck className="w-3.5 h-3.5 text-[#5e6540]" />
              Established {PROPERTY_INFO.established}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#5e6540]" />
              Udagamandalam, Ooty
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-[#e08a3c] text-[#e08a3c]" />
              {avgRating.toFixed(1)} rated by our guests
            </span>
          </div>
        </div>

        {/* Room Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-14">
          {ROOM_CATEGORIES.map((room) => {
            const Icon = ROOM_ICONS[room.iconName];
            return (
              <div
                key={room.id}
                className="bg-[#EFE9DF] border border-[#e2dacd] rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-[#4c5432] rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Icon className="w-5 h-5 text-[#F8F3EA]" strokeWidth={1.8} />
                </div>
                <h3 className="font-serif text-lg text-[#201b16] mb-2">{room.name}</h3>
                <p className="text-xs text-[#504539] leading-relaxed">{room.description}</p>
              </div>
            );
          })}
        </div>

        {/* Commitment to Excellence */}
        <div className="bg-[#4c5432] text-[#F8F3EA] rounded-[32px] px-8 py-10 sm:px-12 sm:py-12 text-center max-w-3xl mx-auto relative overflow-hidden">
          <div
            className="absolute -top-10 -left-10 w-40 h-40 rounded-full pointer-events-none opacity-40"
            style={{ background: 'radial-gradient(circle, rgba(248,243,234,0.14), transparent 70%)' }}
          />
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#c4bba8] mb-4 relative z-10">
            OUR COMMITMENT
          </p>
          <p className="font-serif text-xl sm:text-2xl leading-snug relative z-10">
            Every detail is thoughtfully curated, from check-in to check-out &mdash; so your stay at Cozy Retreat
            feels effortless, comfortable, and truly memorable.
          </p>
        </div>
      </div>
    </section>
  );
};
