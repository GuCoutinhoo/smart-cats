
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, getWhatsAppUrl } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 relative overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-[#00f2ff] font-bold text-sm tracking-widest uppercase mb-2 block">O que fazemos</span>
            <h2 className="font-heading text-4xl md:text-5xl font-black italic uppercase">Nossas <span className="text-white/20">Soluções</span></h2>
          </div>
          <p className="text-gray-400 max-w-md">
            Oferecemos uma linha completa de serviços técnicos para garantir que seu smartphone funcione como novo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <div 
              key={index} 
              className="glass p-8 rounded-3xl group hover:border-[#00f2ff]/40 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#00f2ff]/5 rounded-full blur-2xl group-hover:bg-[#00f2ff]/10 transition-colors"></div>
              
              <div className="mb-6 p-4 inline-block bg-white/5 rounded-2xl group-hover:bg-[#00f2ff]/10 transition-colors">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-heading font-bold mb-4 group-hover:text-[#00f2ff] transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-400 mb-8 leading-relaxed">
                {service.description}
              </p>
              
              <a 
                href={getWhatsAppUrl(`Olá! Vi no site o serviço de "${service.title}" e gostaria de mais informações.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-[#00f2ff] hover:gap-3 transition-all"
              >
                Quero esse serviço
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          ))}
          
          <a 
            href={getWhatsAppUrl("Olá! Meu celular está com um problema que não encontrei na lista. Poderiam me ajudar?")}
            target="_blank"
            rel="noopener noreferrer"
            className="glass p-8 rounded-3xl border-dashed border-white/20 flex flex-col items-center justify-center text-center group hover:border-[#00f2ff]/40 cursor-pointer transition-all"
          >
             <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-2xl font-light text-white/50">+</span>
             </div>
             <p className="font-heading text-lg font-bold text-white/50 group-hover:text-white transition-colors">Outros problemas?</p>
             <p className="text-sm text-gray-500 mt-2">Clique aqui para falar conosco</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
