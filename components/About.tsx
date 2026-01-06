
import React from 'react';
import { ShieldCheck, UserCheck, Star } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 relative overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
           <img 
            src="https://picsum.photos/id/1/800/600" 
            alt="Workplace" 
            className="rounded-[3rem] shadow-2xl opacity-80"
          />
          <div className="mt-8 grid grid-cols-3 gap-4">
             <div className="glass p-4 rounded-2xl text-center">
                <ShieldCheck className="w-6 h-6 text-[#00f2ff] mx-auto mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">100% Seguro</span>
             </div>
             <div className="glass p-4 rounded-2xl text-center">
                <UserCheck className="w-6 h-6 text-[#00f2ff] mx-auto mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Qualificado</span>
             </div>
             <div className="glass p-4 rounded-2xl text-center">
                <Star className="w-6 h-6 text-[#00f2ff] mx-auto mb-2" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Premium</span>
             </div>
          </div>
        </div>
        
        <div>
          <span className="text-[#00f2ff] font-bold text-sm tracking-widest uppercase mb-4 block">Sobre nós</span>
          <h2 className="font-heading text-4xl md:text-5xl font-black mb-8 leading-tight">Excelência técnica <br/>em cada detalhe.</h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            A Smart Cat’s nasceu com o propósito de transformar o mercado de assistência técnica. Sabemos que o seu celular não é apenas um aparelho, é sua ferramenta de trabalho, sua comunicação e suas memórias.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            Nossa equipe é formada por especialistas certificados que utilizam tecnologia de ponta para diagnósticos precisos e reparos duradouros. Com foco total na transparência, garantimos a melhor experiência de manutenção do mercado.
          </p>
          
          <div className="space-y-4">
             <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-[#00f2ff]"></div>
                <span className="font-bold">Laboratório próprio de alta tecnologia</span>
             </div>
             <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-[#00f2ff]"></div>
                <span className="font-bold">Peças certificadas com procedência</span>
             </div>
             <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-[#00f2ff]"></div>
                <span className="font-bold">Suporte personalizado via WhatsApp</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
