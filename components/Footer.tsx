
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="mb-8">
           <h2 className="text-2xl font-black text-gray-900 italic">Costura <span className="text-custom-pink">Descomplicada</span></h2>
        </div>
        
        <div className="flex justify-center gap-6 mb-10">
          <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-custom-pink hover:text-white transition"><i className="fa-brands fa-facebook-f"></i></a>
          <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-custom-pink hover:text-white transition"><i className="fa-brands fa-instagram"></i></a>
          <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-custom-pink hover:text-white transition"><i className="fa-brands fa-whatsapp"></i></a>
        </div>

        <p className="text-gray-400 text-[10px] md:text-xs max-w-3xl mx-auto mb-8 uppercase font-bold tracking-tighter">
          AVISO LEGAL: Todo o conteúdo aqui disponibilizado é de responsabilidade exclusiva da marca Costura Descomplicada. Resultados podem variar de pessoa para pessoa. Este site não tem vínculo com o Facebook Inc. ou Google Inc.
        </p>

        <div className="text-xs font-bold text-gray-400 flex flex-wrap justify-center gap-x-8 gap-y-2 uppercase tracking-widest">
          <span>&copy; {new Date().getFullYear()} - Todos os Direitos Reservados</span>
          <a href="#" className="hover:text-custom-pink">Política de Privacidade</a>
          <a href="#" className="hover:text-custom-pink">Termos de Uso</a>
        </div>
      </div>
    </footer>
  );
};
