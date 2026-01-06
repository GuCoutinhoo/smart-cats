
import React, { useState, useEffect } from 'react';
import { Cpu } from 'lucide-react';
import { getWhatsAppUrl } from '../constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Altura aproximada do navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="bg-[#00f2ff] p-1.5 rounded-lg group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(0,242,255,0.3)]">
            <Cpu className="text-[#0a0a0c] w-6 h-6" />
          </div>
          <span className="font-heading font-black text-xl tracking-tighter italic">SMART <span className="text-[#00f2ff]">CAT'S</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <a 
            href="#servicos" 
            onClick={(e) => scrollToSection(e, 'servicos')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Serviços
          </a>
          <a 
            href="#diferenciais" 
            onClick={(e) => scrollToSection(e, 'diferenciais')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Diferenciais
          </a>
          <a 
            href="#sobre" 
            onClick={(e) => scrollToSection(e, 'sobre')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Sobre
          </a>
        </div>

        <a 
          href={getWhatsAppUrl("Olá! Gostaria de entrar em contato para tirar algumas dúvidas sobre o meu celular.")}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#00f2ff] hover:bg-[#00d8e4] text-[#0a0a0c] px-6 py-2 rounded-full font-bold text-sm transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(0,242,255,0.4)]"
        >
          CONTATO
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
