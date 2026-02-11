
import React from 'react';

const ITEMS = [
  "Para quem nunca tocou em uma máquina e quer começar do zero.",
  "Para quem já costura mas quer aprender modelagem profissional.",
  "Para quem deseja ter uma renda extra trabalhando em casa.",
  "Para quem quer economizar fazendo as próprias roupas e da família.",
  "Para quem busca um hobby relaxante e criativo.",
  "Para quem quer sair do amadorismo e ter acabamentos perfeitos."
];

export const ForWho: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="bg-pink-50 rounded-[3rem] p-10 md:p-20 border-2 border-dashed border-custom-pink/30">
          <h2 className="text-3xl md:text-5xl font-black text-center text-indigo-950 mb-12">Este curso é para você se...</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {ITEMS.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="bg-custom-pink text-white w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 shadow-md">
                   <i className="fa-solid fa-check"></i>
                </div>
                <p className="text-lg md:text-xl font-bold text-gray-700 leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
