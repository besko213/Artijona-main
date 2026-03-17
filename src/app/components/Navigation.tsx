import React, { useState, useEffect } from 'react';
import logoImage from '/src/assets/eb5c147c1ac9b78d080da582eb896ae16cd1e1aa.png';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 py-4'
    }`}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center">
          <img 
            src={logoImage}
            alt="Artijona Logo"
            className="h-8 sm:h-10 w-auto object-contain"
          />
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10">
          <button onClick={() => scrollToSection('about')} className="text-sm lg:text-base text-[#1A1A1A] hover:text-[#3C78D5] transition-colors">За нас</button>
          <button onClick={() => scrollToSection('services')} className="text-sm lg:text-base text-[#1A1A1A] hover:text-[#3C78D5] transition-colors">Услуги</button>
          <button onClick={() => scrollToSection('projects')} className="text-sm lg:text-base text-[#1A1A1A] hover:text-[#3C78D5] transition-colors">Проекти</button>
          <button onClick={() => scrollToSection('contact')} className="text-sm lg:text-base text-[#1A1A1A] hover:text-[#3C78D5] transition-colors">Контакт</button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-[#1A1A1A] p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-3">
            <button 
              onClick={() => scrollToSection('about')} 
              className="block w-full text-left py-2 text-[#1A1A1A] hover:text-[#3C78D5] transition-colors"
            >
              За нас
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="block w-full text-left py-2 text-[#1A1A1A] hover:text-[#3C78D5] transition-colors"
            >
              Услуги
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="block w-full text-left py-2 text-[#1A1A1A] hover:text-[#3C78D5] transition-colors"
               >
            
              Контакт
            </button>
            <button 
              onClick={() => scrollToSection('projects')} 
              className="block w-full text-left py-2 text-[#1A1A1A] hover:text-[#3C78D5] transition-colors"
            >
             Проекти
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
