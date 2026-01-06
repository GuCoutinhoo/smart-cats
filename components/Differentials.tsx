
import React from 'react';
import { DIFFERENTIALS } from '../constants';

const Differentials: React.FC = () => {
  return (
    <section id="diferenciais" className="py-24 bg-white/5 scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-black mb-6">Por que escolher a <span className="text-[#00f2ff]">Smart Cat’s</span>?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Não somos apenas mais uma assistência. Somos o seu porto seguro para tecnologia com transparência e excelência.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {DIFFERENTIALS.map((item, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-[#00f2ff]/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#00f2ff] group-hover:scale-110 transition-all duration-300">
                <div className="group-hover:text-[#0a0a0c] transition-colors">
                    {item.icon}
                </div>
              </div>
              <h3 className="font-heading font-bold text-lg mb-3">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentials;
