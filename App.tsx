
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Differentials from './components/Differentials';
import Urgency from './components/Urgency';
import About from './components/About';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from './constants';

const App: React.FC = () => {
  // Simple reveal animation implementation
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => {
      el.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0c] selection:bg-[#00f2ff] selection:text-[#0a0a0c]">
      <Navbar />
      
      <main>
        <div className="reveal">
          <Hero />
        </div>
        
        <div className="reveal">
          <Services />
        </div>
        
        <div className="reveal">
          <Differentials />
        </div>
        
        <div className="reveal">
          <Urgency />
        </div>
        
        <div className="reveal">
          <About />
        </div>
        
        <div className="reveal">
          <FinalCTA />
        </div>
      </main>

      <Footer />

      {/* Persistent WhatsApp Floating Button */}
      <a 
        href={getWhatsAppUrl("Olá! Gostaria de falar com um especialista sobre o meu celular.")}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-[#25d366] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all group flex items-center gap-2 pr-2"
        aria-label="Falar no WhatsApp"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap pl-2 font-bold text-sm">
           Falar com um técnico
        </span>
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
};

export default App;
