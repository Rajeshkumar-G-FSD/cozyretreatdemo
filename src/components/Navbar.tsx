import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: (serviceId?: string) => void;
  onOpenQuiz: () => void;
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'HOME', href: '#hero' },
    { name: 'ABOUT US', href: '#about-retreat' },
    { name: 'SERVICES', href: '#services' },
    { name: 'PORTFOLIO', href: '#projects' },
    { name: 'FACILITIES', href: '#facilities' },
    { name: 'PROCESS', href: '#process' },
    { name: 'REVIEWS', href: '#testimonials' },
    { name: 'JOURNAL', href: '#journal' },
    { name: 'CONTACT', href: '#footer' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-[#F8F3EA] z-50 w-full relative transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-5 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center group">
          <img
            src="/images/cozy_retreat_logo.png"
            alt="Cozy Retreat"
            className="h-12 sm:h-14 w-auto"
          />
        </a>

        {/* Desktop Navigation Links — 9 items need real room, so this only takes over from the
            mobile drawer at xl; below that the full list would overflow/clip off-screen. */}
        <nav className="hidden xl:flex items-center gap-5 2xl:gap-7 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#201b16]">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className={`hover:text-[#5e6540] transition-colors duration-200 relative py-1 ${
                idx === 0 ? 'text-[#201b16] font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#201b16]' : ''
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden xl:flex items-center">
          <button
            onClick={() => onOpenConsultation()}
            className="bg-[#4c5432] text-[#F8F3EA] px-6 py-3 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#3d4427] transition-all duration-300 shadow-sm"
          >
            BOOK A CONSULTATION
          </button>
        </div>

        {/* Mobile/Tablet Trigger — covers everything below xl, since the full nav needs xl+ to fit */}
        <div className="flex items-center gap-2 xl:hidden">
          <button
            onClick={() => onOpenConsultation()}
            className="bg-[#4c5432] text-[#F8F3EA] px-3.5 py-2 rounded-full text-[9px] font-bold tracking-[0.15em] uppercase"
          >
            BOOK
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#201b16] hover:text-[#5e6540] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#F8F3EA] border-b border-[#dfd9d1] px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-xs font-semibold tracking-widest uppercase text-[#201b16] hover:text-[#5e6540] py-2 border-b border-[#e3dcd4]/50"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full bg-[#4c5432] text-[#F8F3EA] py-3 rounded-full text-xs font-bold tracking-widest uppercase text-center"
            >
              BOOK A CONSULTATION
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
