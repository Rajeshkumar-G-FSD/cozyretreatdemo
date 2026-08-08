import React from 'react';
import { Check } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const points = [
    { title: 'Wellness-focused design', desc: 'Circadian lighting, acoustic harmony, and biophilic material flow.' },
    { title: 'Sustainable & natural materials', desc: 'Non-toxic plasters, solid timber, organic cottons, and artisan stones.' },
    { title: 'Personalized, boutique approach', desc: 'Direct collaboration with Principal Designer Marisa for intimate detail.' },
    { title: 'Timeless, soulful spaces', desc: 'Designs built to transcend ephemeral trends and grow more beautiful with time.' },
  ];

  return (
    <section className="py-24 px-6 flex justify-end relative max-w-[1440px] mx-auto overflow-hidden">
      {/* Dark Olive Organic Badge Box */}
      <div className="bg-[#5e6540] text-[#F8F3EA] p-12 sm:p-16 md:p-20 md:w-3/4 lg:w-1/2 organic-shape shadow-2xl relative z-10 my-6">
        <h3 className="text-xs font-bold tracking-[0.25em] uppercase mb-8 text-[#dae2b4]">
          Why Choose Us
        </h3>

        <ul className="space-y-8">
          {points.map((p, idx) => (
            <li key={idx} className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#dae2b4]/20 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-5 h-5 text-[#dae2b4]" />
              </div>
              <div>
                <span className="block font-serif text-xl font-medium tracking-wide text-[#F8F3EA]">
                  {p.title}
                </span>
                <span className="block text-xs text-[#dae2b4] font-sans mt-1 leading-relaxed opacity-90">
                  {p.desc}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Decorative Organic Backdrop vector */}
      <div className="absolute bottom-0 right-0 w-80 h-80 opacity-15 pointer-events-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-[#5e6540]">
          <path d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.1,-46.3C90.4,-33.5,96,-18,95.5,-2.9C95,12.2,88.4,26.9,78.2,38.6C68,50.3,54.2,59,40.4,66.4C26.6,73.8,12.8,79.9,-1.1,81.8C-15,83.7,-30,81.4,-43.3,74.1C-56.6,66.8,-68.2,54.5,-75.7,40.5C-83.2,26.5,-86.6,10.8,-84.9,-4.3C-83.2,-19.4,-76.4,-33.9,-66.6,-45.3C-56.8,-56.7,-44.1,-65.1,-30.7,-72.4C-17.3,-79.7,-3.3,-85.9,10.1,-84.8C23.5,-83.7,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100) scale(1.1)" />
        </svg>
      </div>
    </section>
  );
};
