import React, { useState } from 'react';
import { Menu, X, Sparkles, Calendar } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: (serviceId?: string) => void;
  onOpenQuiz: () => void;
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenQuiz }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Process', href: '#process' },
    { name: 'Journal', href: '#journal' },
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
    <header className="bg-[#F8F3EA]/90 backdrop-blur-md sticky top-0 z-40 w-full border-b border-[#dfd9d1]/40 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-6 py-5 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <svg className="w-8 h-8 text-[#5e6540] transition-transform duration-300 group-hover:rotate-12" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13h-13L12 6.5z" />
          </svg>
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-semibold tracking-wide text-[#201b16] leading-tight">
              terra
            </span>
            <span className="text-[10px] font-sans tracking-[0.25em] uppercase text-[#5e6540] font-semibold -mt-1">
              interiors
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-[0.18em] uppercase text-[#504539]">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className={`hover:text-[#5e6540] transition-colors duration-200 relative py-1 ${
                idx === 0 ? 'text-[#5e6540] font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#5e6540]' : ''
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenQuiz}
            className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#5e6540] border border-[#5e6540]/30 hover:bg-[#5e6540]/10 px-4 py-2.5 rounded-full transition-all duration-200"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#c4774f]" />
            <span>Find Your Style</span>
          </button>
          
          <button
            onClick={() => onOpenConsultation()}
            className="bg-[#5e6540] text-[#F8F3EA] px-6 py-2.5 rounded-full text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#464d2a] transition-all duration-200 shadow-sm flex items-center gap-2 group"
          >
            <Calendar className="w-3.5 h-3.5 opacity-80 group-hover:scale-110 transition-transform" />
            <span>Book Consultation</span>
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => onOpenConsultation()}
            className="bg-[#5e6540] text-[#F8F3EA] px-3.5 py-2 rounded-full text-[10px] font-semibold tracking-[0.1em] uppercase"
          >
            Book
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
        <div className="md:hidden bg-[#F8F3EA] border-b border-[#dfd9d1] px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-sm font-semibold tracking-widest uppercase text-[#201b16] hover:text-[#5e6540] py-2 border-b border-[#e3dcd4]/50"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-2 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuiz();
              }}
              className="w-full flex items-center justify-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#5e6540] border border-[#5e6540] py-3 rounded-full"
            >
              <Sparkles className="w-4 h-4 text-[#c4774f]" />
              <span>Take Style Quiz</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full bg-[#5e6540] text-[#F8F3EA] py-3 rounded-full text-xs font-semibold tracking-widest uppercase text-center"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
