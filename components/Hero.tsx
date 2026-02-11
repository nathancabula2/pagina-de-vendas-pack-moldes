
import React from 'react';

interface HeroProps {
  onCtaClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 gradient-soft overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-6">
          Aprenda a Costurar e Modelar do <span className="text-custom-pink italic underline decoration-wavy decoration-1">Zero ao Profissional</span> em Poucos Dias!
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto font-medium leading-relaxed">
          O método passo a passo mais completo do Brasil para você criar suas próprias peças com acabamento de boutique, mesmo começando do absoluto zero.
        </p>

        {/* VSL Video Area */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative aspect-video bg-black rounded-3xl shadow-[0_20px_50px_rgba(255,0,102,0.2)] overflow-hidden border-4 border-white group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&q=80&w=1200" 
              alt="Preview do Curso" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
               <div className="bg-custom-pink/90 p-6 md:p-8 rounded-full mb-6 floating">
                  <i className="fa-solid fa-play text-4xl md:text-5xl ml-2"></i>
               </div>
               <p className="text-xl md:text-2xl font-black uppercase tracking-tighter drop-shadow-lg">Toque para ouvir o vídeo</p>
            </div>
          </div>
          
          <div className="mt-6 flex flex-wrap justify-center gap-6 md:gap-12 opacity-80">
            <span className="flex items-center gap-2 font-bold text-gray-500 text-sm">
              <i className="fa-solid fa-volume-high text-custom-pink"></i> Ative o Som
            </span>
            <span className="flex items-center gap-2 font-bold text-gray-500 text-sm">
              <i className="fa-solid fa-shield-halved text-custom-pink"></i> Ambiente Seguro
            </span>
          </div>
        </div>

        <button 
          onClick={onCtaClick}
          className="bg-green-500 hover:bg-green-600 text-white text-xl md:text-3xl font-black py-6 px-10 md:px-20 rounded-2xl shadow-[0_10px_30px_rgba(34,197,94,0.4)] cta-pulse uppercase tracking-wide transition-all transform hover:-translate-y-1"
        >
          Sim! Quero Aprender a Costurar
        </button>
        
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex -space-x-4">
             {[1, 2, 3, 4, 5].map(i => (
               <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" alt="Aluna" />
             ))}
             <div className="w-12 h-12 rounded-full border-4 border-white bg-custom-pink text-white flex items-center justify-center font-bold text-xs shadow-sm">+15k</div>
          </div>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Junte-se a mais de 15.000 alunas satisfeitas</p>
        </div>
      </div>
    </section>
  );
};
