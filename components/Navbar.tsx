
import React from 'react';

interface NavbarProps {
  onCtaClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCtaClick }) => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-extrabold text-indigo-900 tracking-tighter">
              COSTURA <span className="text-pink-600">DESCOMPLICADA</span>
            </span>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#features" className="text-gray-600 hover:text-indigo-900 font-medium transition">O Curso</a>
            <a href="#modules" className="text-gray-600 hover:text-indigo-900 font-medium transition">Conteúdo</a>
            <a href="#testimonials" className="text-gray-600 hover:text-indigo-900 font-medium transition">Alunas</a>
            <button 
              onClick={onCtaClick}
              className="bg-green-600 text-white px-6 py-2 rounded-full font-bold hover:bg-green-700 transition shadow-md"
            >
              Matricule-se
            </button>
          </div>
          <div className="md:hidden">
             <button onClick={onCtaClick} className="text-indigo-900 focus:outline-none">
                <i className="fa-solid fa-bars text-2xl"></i>
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
