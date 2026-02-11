
import React from 'react';

const FEATURE_LIST = [
  {
    icon: 'fa-solid fa-video',
    title: 'Aulas em Alta Definição',
    description: 'Assista de onde quiser: celular, tablet ou computador, quantas vezes precisar.'
  },
  {
    icon: 'fa-solid fa-scissors',
    title: 'Modelagem Profissional',
    description: 'Aprenda a criar seus próprios moldes de forma simples, sem cálculos chatos.'
  },
  {
    icon: 'fa-solid fa-award',
    title: 'Certificado Incluso',
    description: 'Seja reconhecida como uma costureira profissional com nosso certificado.'
  },
  {
    icon: 'fa-solid fa-infinity',
    title: 'Acesso Vitalício',
    description: 'Pague uma única vez e tenha acesso ao curso e todas as atualizações para sempre.'
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12">
          {FEATURE_LIST.map((feature, idx) => (
            <div key={idx} className="text-center group">
              <div className="w-20 h-20 bg-pink-50 text-custom-pink rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:bg-custom-pink group-hover:text-white transition-all duration-300 transform group-hover:-rotate-6">
                <i className={`${feature.icon} text-3xl`}></i>
              </div>
              <h3 className="text-xl font-black mb-4 text-gray-900 leading-tight">{feature.title}</h3>
              <p className="text-gray-500 font-medium">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
