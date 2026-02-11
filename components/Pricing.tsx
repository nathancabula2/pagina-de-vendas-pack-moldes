
import React from 'react';

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-pink-50 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-custom-pink/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="bg-white rounded-[3rem] shadow-2xl border-4 border-white overflow-hidden">
          <div className="bg-custom-pink py-6 text-center text-white font-black text-xl uppercase tracking-widest">
            Oferta Especial: Inscrição com 80% OFF
          </div>
          
          <div className="p-8 md:p-16 text-center">
             <div className="mb-10">
                <h3 className="text-2xl font-bold text-gray-400 line-through mb-2">Preço original: R$ 497,90</h3>
                <p className="text-lg font-bold text-gray-600 mb-6 uppercase tracking-widest">Hoje por apenas:</p>
                <div className="flex items-center justify-center gap-2">
                   <span className="text-3xl font-bold text-gray-900">12x de</span>
                   <span className="text-7xl md:text-9xl font-black text-custom-pink italic leading-none">R$ 9</span>
                   <div className="flex flex-col items-start leading-none">
                      <span className="text-3xl font-bold text-custom-pink">,74</span>
                   </div>
                </div>
                <p className="mt-4 text-xl font-bold text-gray-700">ou R$ 97,90 à vista no Pix ou Boleto</p>
             </div>

             <div className="space-y-4 mb-10 max-w-sm mx-auto text-left">
                {[
                  "Acesso Vitalício ao Método",
                  "Biblioteca com +300 Moldes",
                  "Suporte Direto com a Professora",
                  "Certificado Profissional Incluso",
                  "Grupo Secreto de Alunas"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 font-bold text-gray-600">
                    <i className="fa-solid fa-circle-check text-green-500"></i> {item}
                  </div>
                ))}
             </div>

             <button className="w-full bg-green-500 hover:bg-green-600 text-white text-xl md:text-3xl font-black py-8 rounded-3xl shadow-2xl cta-pulse uppercase tracking-wider transition-all mb-8">
                Quero Minha Vaga Agora!
             </button>

             <div className="flex flex-col items-center gap-4">
                <img src="https://hotmart.com/img/compra-segura-v2.png" className="h-8 md:h-12" alt="Segurança" />
                <p className="text-xs font-bold text-gray-400 uppercase">🔒 Transação 100% protegida por criptografia</p>
             </div>
          </div>
        </div>

        {/* Guarantee Section */}
        <div className="mt-12 flex flex-col md:flex-row items-center gap-8 bg-white/50 p-8 rounded-[2rem] border-2 border-dashed border-gray-200">
           <img src="https://cdn-icons-png.flaticon.com/512/2600/2600292.png" className="w-32 h-32" alt="Garantia" />
           <div>
              <h4 className="text-2xl font-black text-gray-900 mb-2 italic underline decoration-custom-pink decoration-2">Você tem 7 Dias de Garantia Total!</h4>
              <p className="text-gray-600 font-medium">Assista as aulas, baixe os moldes e tire suas dúvidas. Se em até 7 dias você achar que o curso não é para você, basta pedir o reembolso e devolvemos 100% do seu dinheiro. Simples assim!</p>
           </div>
        </div>
      </div>
    </section>
  );
};
