
import React from 'react';

const MODULES_DATA = [
  { id: 'Módulo 01', title: 'Fundamentos da Costura', desc: 'Conhecendo materiais, tipos de agulhas, linhas e preparação.' },
  { id: 'Módulo 02', title: 'Domine a Máquina', desc: 'Como passar linha, regular pontos e fazer manutenção básica.' },
  { id: 'Módulo 03', title: 'Modelagem na Prática', desc: 'Saia, Blusa, Vestido e Calça: O guia definitivo.' },
  { id: 'Módulo 04', title: 'Corte e Estruturação', desc: 'Como economizar tecido e posicionar moldes corretamente.' },
  { id: 'Módulo 05', title: 'Acabamentos Invisíveis', desc: 'Zíperes, bainhas e forros com cara de loja de shopping.' },
  { id: 'Módulo 06', title: 'Venda suas Peças', desc: 'Como precificar e atrair suas primeiras clientes.' }
];

export const Modules: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 italic mb-4">Um conteúdo completo, do iniciante ao avançado!</h2>
          <div className="w-20 h-1.5 bg-custom-pink mx-auto"></div>
        </div>
        
        <div className="space-y-6">
          {MODULES_DATA.map((module, idx) => (
            <div key={idx} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border-l-8 border-custom-pink flex gap-6 items-center hover:shadow-md transition-shadow">
              <span className="hidden md:block text-gray-300 font-black text-5xl opacity-50">{idx + 1}</span>
              <div>
                <h3 className="text-xs font-black text-custom-pink uppercase tracking-widest mb-1">{module.id}</h3>
                <h4 className="text-xl md:text-2xl font-black text-gray-900 mb-2">{module.title}</h4>
                <p className="text-gray-500 font-medium">{module.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
