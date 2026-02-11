
import React, { useState } from 'react';

const QUESTIONS = [
  {
    q: 'O curso é indicado para quem nunca costurou?',
    a: 'Sim! Começamos do zero absoluto, ensinando desde as ferramentas básicas até as técnicas avançadas.'
  },
  {
    q: 'Como recebo o acesso ao curso?',
    a: 'Imediatamente após a confirmação do pagamento, você receberá um e-mail com seus dados de login para nossa plataforma exclusiva.'
  },
  {
    q: 'Preciso de uma máquina industrial para começar?',
    a: 'De forma alguma. Você pode começar com qualquer máquina doméstica, até as mais simples.'
  },
  {
    q: 'Quanto tempo tenho acesso ao curso?',
    a: 'O acesso é vitalício! Você pode assistir às aulas quantas vezes quiser, para sempre.'
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-indigo-950 italic">Dúvidas Frequentes</h2>
        </div>

        <div className="space-y-4">
          {QUESTIONS.map((item, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-indigo-50 transition-colors"
              >
                <span className="font-bold text-indigo-950">{item.q}</span>
                <i className={`fa-solid fa-chevron-down text-indigo-400 transition-transform ${openIndex === idx ? 'rotate-180' : ''}`}></i>
              </button>
              {openIndex === idx && (
                <div className="p-6 border-t border-gray-100 text-gray-600 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
