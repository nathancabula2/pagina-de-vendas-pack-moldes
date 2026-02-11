
import React from 'react';

const BONUS_LIST = [
  {
    title: '300 Moldes Prontos',
    price: 'R$ 297,00',
    description: 'Moldes em PDF de saias, vestidos, blusas e calças para você imprimir e cortar imediatamente.',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=400'
  },
  {
    title: 'Comunidade VIP de Alunas',
    price: 'R$ 197,00',
    description: 'Um grupo exclusivo no WhatsApp para trocar ideias e tirar dúvidas com outras alunas.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=400'
  },
  {
    title: 'Guia de Reformas e Ajustes',
    price: 'R$ 97,00',
    description: 'Aprenda a fazer bainhas, trocar zíperes e ajustar roupas prontas com perfeição.',
    image: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?auto=format&fit=crop&q=80&w=400'
  }
];

export const Bonuses: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block bg-yellow-400 text-indigo-950 px-4 py-1 rounded-full font-black text-sm uppercase mb-4 shadow-sm">Super Bônus Exclusivos</span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 italic">Inscreva-se hoje e ganhe tudo isso:</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {BONUS_LIST.map((bonus, idx) => (
            <div key={idx} className="relative group bg-pink-50 rounded-[2rem] p-1 border-2 border-white shadow-xl hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute -top-4 -right-4 bg-green-500 text-white w-16 h-16 rounded-full flex flex-col items-center justify-center font-black text-[10px] shadow-lg border-4 border-white rotate-12 group-hover:rotate-0 transition-transform">
                <span>GRÁTIS</span>
              </div>
              <img src={bonus.image} className="w-full h-48 object-cover rounded-t-[1.8rem]" alt={bonus.title} />
              <div className="p-8">
                <h3 className="text-xl font-black text-gray-900 mb-2">{bonus.title}</h3>
                <p className="text-gray-500 font-medium mb-4 text-sm leading-relaxed">{bonus.description}</p>
                <div className="pt-4 border-t border-pink-100 flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-400 uppercase">Valor Real:</span>
                  <span className="text-sm font-black text-gray-400 line-through italic">{bonus.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
