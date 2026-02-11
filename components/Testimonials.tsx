
import React from 'react';

const TESTIMONIALS = [
  {
    name: 'Maria Silva',
    role: 'Aluna há 3 meses',
    comment: 'O curso mudou minha vida! Eu nunca imaginei que conseguiria fazer um vestido sozinha. Hoje já estou vendendo para as vizinhas!',
    avatar: 'https://i.pravatar.cc/150?u=maria'
  },
  {
    name: 'Luciana Ferreira',
    role: 'Aluna iniciante',
    comment: 'A didática é maravilhosa. Eu tinha medo da máquina, mas agora sinto total confiança. Os moldes são perfeitos.',
    avatar: 'https://i.pravatar.cc/150?u=luciana'
  },
  {
    name: 'Ana Paula',
    role: 'Aluna veterana',
    comment: 'O suporte é o diferencial. Estar no grupo de alunas me motiva todos os dias. Vale cada centavo do investimento.',
    avatar: 'https://i.pravatar.cc/150?u=anapaula'
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-indigo-950 mb-4 italic">O que dizem nossas alunas?</h2>
          <p className="text-gray-600">Junte-se a mais de 15.000 mulheres que transformaram sua paixão em lucro.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-3xl relative">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => <i key={i} className="fa-solid fa-star"></i>)}
              </div>
              <p className="text-gray-700 italic mb-6">"{t.comment}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full ring-2 ring-pink-500" />
                <div>
                  <h4 className="font-bold text-indigo-950">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
