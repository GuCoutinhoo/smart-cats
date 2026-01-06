
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../constants';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-10"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#00f2ff] rounded-full blur-[160px] opacity-10 -z-10"></div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="font-heading text-5xl md:text-7xl font-black mb-10 leading-none">
          Resolva o problema do seu <br className="hidden md:block"/>
          <span className="text-[#00f2ff]">celular hoje mesmo.</span>
        </h2>
        
        <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-12">
          Não arrisque o seu aparelho. Fale agora com quem entende e receba um orçamento sem compromisso em menos de 5 minutos.
        </p>
        
        <div className="flex justify-center">
          <a 
            href={getWhatsAppUrl("Olá Smart Cat's! Preciso consertar meu celular hoje. Podemos agendar?")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 px-12 py-6 bg-[#00f2ff] hover:bg-[#00d8e4] text-[#0a0a0c] font-black text-xl uppercase tracking-tighter rounded-2xl shadow-[0_0_40px_rgba(0,242,255,0.4)] transition-all hover:scale-110 active:scale-95 group cursor-pointer z-20"
          >
            <MessageCircle className="w-8 h-8 group-hover:rotate-12 transition-transform" />
            Chamar no WhatsApp agora
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
