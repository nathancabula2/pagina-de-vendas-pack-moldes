import React, { useState, useEffect } from 'react';

const App: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState("09h : 45m : 00s");
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Contador regressivo para urgência real
  useEffect(() => {
    const targetTime = new Date().getTime() + (9 * 60 * 60 * 1000) + (45 * 60 * 1000);
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetTime - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft("00h : 00m : 00s");
        return;
      }

      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft(
        `${hours.toString().padStart(2, '0')}h : ${minutes.toString().padStart(2, '0')}m : ${seconds.toString().padStart(2, '0')}s`
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Imagens reais extraídas dos prints enviados (modelos do site original)
  const arsenalImages = [
    "https://costuradescomplicada.site/wp-content/uploads/2023/11/1-1.webp", // Blazer Azul
    "https://costuradescomplicada.site/wp-content/uploads/2023/11/2-1.webp", // Blusa de Poá
    "https://costuradescomplicada.site/wp-content/uploads/2023/11/3-1.webp", // Calça Flare Preta
    "https://costuradescomplicada.site/wp-content/uploads/2023/11/4-1.webp", // Pantalona Bege
    "https://costuradescomplicada.site/wp-content/uploads/2023/11/5-1.webp", // Calça Social Bege
    "https://costuradescomplicada.site/wp-content/uploads/2023/11/6.webp"     // Camisa Jeans / Saia
  ];

  const testimonialImages = [
    "https://i.imgur.com/ZHvuaYU.png",
    "https://i.imgur.com/MH4PXY4.png",
    "https://i.imgur.com/VTfZmsT.png",
    "https://i.imgur.com/3ea3OPA.png",
    "https://i.imgur.com/AQFtb2Z.png",
    "https://i.imgur.com/gpHSQDe.png"
  ];

  const faqItems = [
    {
      q: "¿Necesito tener experiencia en costura?",
      a: "¡No! Los moldes incluyen instructions detalladas paso a paso e fotos explicativas. Incluso las principiantes logran resultados profesionales siguiendo nuestra guía completa."
    },
    {
      q: "¿Funciona para imprimir en qualquer impresora común?",
      a: "¡Sí! Todos los moldes están optimizados para impresión en A4 común. La escala está perfectamente calibrada para impresoras domésticas, garantizando el tamaño exacto."
    },
    {
      q: "¿Los moldes están realmente probados?",
      a: "¡Absolutamente! Cada molde fue aprobado por al menos 3 costureras profesionales antes de formar parte del kit. Esto garantiza que funcionen perfectamente desde el primer intento."
    },
    {
      q: "¿Puedo usar los moldes para vender prendas y ganar dinero?",
      a: "¡Claro! Este es el objetivo principal del kit. Puedes usar todos los moldes con fines comerciales, vendiendo las prendas que crees. Muchas clientas ya facturan miles cada mes."
    },
    {
      q: "¿Y si mi impresora no imprime en la escala correcta?",
      a: "Cada molde incluye una regla de verificación. Solo tienes que medirla y confirmar que esté en la escala correcta antes de recortar. Además, ofrecemos soporte técnico para resolver cualquier duda."
    },
    {
      q: "¿Cómo sé si estoy armando el molde correctamente?",
      a: "Todos los moldes incluyen una guía visual de armado, numeración de páginas e marcas de encaje. Siguiendo nuestras instrucciones, es prácticamente imposible armarlo mal."
    }
  ];

  const scrollToCheckout = () => {
    const checkoutSection = document.getElementById('checkout');
    checkoutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen selection:bg-brand-red selection:text-white">
      {/* 1. Barra de Contagem Regressiva Topo */}
      <div className="bg-white border-b border-gray-100 py-2 px-4 text-center sticky top-0 z-50">
        <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500 flex items-center justify-center gap-2">
          <i className="fa-regular fa-clock text-brand-red"></i>
          LA OFERTA TERMINA EN: <span className="text-brand-red ml-1 font-mono">{timeLeft}</span>
        </p>
      </div>

      <main>
        {/* 2. Seção Hero */}
        <section className="pt-12 pb-16 px-4 text-center max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-brand-red italic leading-[1.1] mb-10 uppercase">
            MOLDES LISTOS<br />
            Y SIN ERRORES:<br />
            <span className="text-gray-800 not-italic">BASTA DE DESPERDICIAR<br />DINERO EN TELA</span>
          </h1>

          <div className="relative mb-12 flex justify-center">
            <div className="relative w-full max-w-4xl px-2">
               <img 
                src="https://costuradescomplicada.site/wp-content/uploads/2023/11/mockup-cel-819x1024.png" 
                alt="Arsenal de Moldes Mockup" 
                className="mx-auto w-full max-w-2xl drop-shadow-2xl transform hover:scale-[1.01] transition-transform duration-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12 text-left mb-12 max-w-3xl mx-auto">
            <div className="flex items-start gap-3">
              <i className="fa-solid fa-scissors text-brand-red mt-1"></i>
              <span className="text-sm font-semibold text-gray-600 leading-snug">¡Cose prendas que arrancan elogios, incluso siendo principiante!</span>
            </div>
            <div className="flex items-start gap-3">
              <i className="fa-solid fa-shirt text-brand-red mt-1"></i>
              <span className="text-sm font-semibold text-gray-600 leading-snug">Ten la libertad de vestir o vender lo que tú misma creas</span>
            </div>
            <div className="flex items-start gap-3">
              <i className="fa-solid fa-heart text-brand-red mt-1"></i>
              <span className="text-sm font-semibold text-gray-600 leading-snug">Siente orgullo al ver tus prendas sendo deseadas y compradas</span>
            </div>
            <div className="flex items-start gap-3">
              <i className="fa-solid fa-spa text-brand-red mt-1"></i>
              <span className="text-sm font-semibold text-gray-600 leading-snug">Haz de la costura tu terapia, tu arte y tu fonte de ingresos</span>
            </div>
          </div>

          <div className="bg-white border-2 border-brand-red/30 rounded-2xl p-5 mb-10 max-w-md mx-auto shadow-sm">
            <p className="text-brand-red font-black text-xs md:text-sm uppercase tracking-[0.15em]">
              PACK PROBADO POR +5000 COSTURERAS
            </p>
          </div>

          <div className="mb-10">
            <p className="text-gray-400 line-through text-xl mb-1 font-medium">De $ 97</p>
            <p className="text-brand-red text-6xl md:text-7xl font-black italic leading-none">Por solo $ 9,97</p>
          </div>

          <button 
            onClick={scrollToCheckout}
            className="cta-button pulse text-white font-black py-6 px-12 md:px-24 rounded-full shadow-2xl uppercase tracking-[0.2em] text-sm md:text-lg flex items-center justify-center gap-4 mx-auto"
          >
            <i className="fa-solid fa-cart-shopping"></i> ASEGURAR MIS MOLDES
          </button>
        </section>

        {/* 3. Seção de Contexto */}
        <section className="bg-white py-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
              <img 
                src="https://costuradescomplicada.site/wp-content/uploads/2023/11/arsenal-1024x576.png" 
                alt="Resultado Garantizado" 
                className="w-full h-auto mx-auto"
              />
            </div>
            <div className="p-10 text-center max-w-2xl mx-auto">
              <p className="text-gray-500 font-medium italic text-sm md:text-base leading-relaxed">
                "Marzo/2023: Perdí más de $380,00 en tela y una clienta por culpa de un molde defectuoso. Fue entonces cuando decidí crear este acervo muy especial para mí: moldes realmente probados y aprobados. ¿El resultado? Más de 5.000 costureras cosiendo con total segurança."
              </p>
            </div>
          </div>
        </section>

        {/* 4. Galería Marquee (Actualizada con imágenes reales) */}
        <section className="py-24 bg-[#fcfbf7] overflow-hidden">
          <div className="text-center px-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-brand-red italic uppercase tracking-tighter leading-none">
              UN VERDADERO ARSENAL DE MOLDES PROBADOS
            </h2>
          </div>
          
          <div className="relative w-full overflow-hidden mb-16">
            <div className="marquee-container flex gap-5">
              {[...arsenalImages, ...arsenalImages].map((imgUrl, i) => (
                <div key={i} className="w-[280px] h-[380px] shrink-0 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-white">
                  <img src={imgUrl} alt="Modelo de Ropa" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-6xl mx-auto text-center px-4">
            <button onClick={scrollToCheckout} className="cta-button text-white font-black py-5 px-16 rounded-full uppercase text-[10px] tracking-[0.3em] shadow-xl">
              COMPRAR AHORA
            </button>
          </div>
        </section>

        {/* 7. Testimonios */}
        <section className="py-24 bg-brand-red text-white overflow-hidden relative">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-6xl font-black italic mb-3 uppercase tracking-tighter leading-none">TESTIMONIOS REALES</h2>
            <p className="text-white/50 font-black mb-20 text-[10px] md:text-xs uppercase tracking-[0.5em]">Mira lo que más de 5.000 clientes están diciendo</p>

            <div className="bg-white rounded-[3rem] p-4 md:p-8 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] relative min-h-[400px] flex flex-col items-center justify-center">
               <div className="w-full max-w-sm mx-auto mb-10 overflow-hidden rounded-2xl shadow-sm bg-gray-50 border border-gray-100">
                  <img 
                    src={testimonialImages[currentTestimonial]} 
                    alt="WhatsApp Chat" 
                    className="w-full h-auto transition-all duration-500 transform hover:scale-[1.02]"
                  />
               </div>
               <div className="flex justify-center items-center gap-10 w-full pb-4">
                  <button onClick={() => setCurrentTestimonial(prev => (prev - 1 + testimonialImages.length) % testimonialImages.length)} className="w-14 h-14 border-2 border-gray-100 rounded-full flex items-center justify-center text-gray-300 hover:text-brand-red hover:border-brand-red hover:bg-brand-red/5 transition-all shadow-sm">
                    <i className="fa-solid fa-chevron-left text-xl"></i>
                  </button>
                  <div className="flex gap-2.5">
                    {testimonialImages.map((_, i) => (
                      <div key={i} onClick={() => setCurrentTestimonial(i)} className={`h-2.5 rounded-full cursor-pointer transition-all duration-300 ${i === currentTestimonial ? 'bg-brand-red w-10' : 'bg-gray-100 w-2.5'}`}></div>
                    ))}
                  </div>
                  <button onClick={() => setCurrentTestimonial(prev => (prev + 1) % testimonialImages.length)} className="w-14 h-14 border-2 border-gray-100 rounded-full flex items-center justify-center text-gray-300 hover:text-brand-red hover:border-brand-red hover:bg-brand-red/5 transition-all shadow-sm">
                    <i className="fa-solid fa-chevron-right text-xl"></i>
                  </button>
               </div>
            </div>
          </div>
        </section>

        {/* 8. Checkout */}
        <section id="checkout" className="py-24 px-4 bg-[#fcfbf7]">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-brand-red font-black italic text-xl mb-16 uppercase tracking-[0.4em]">OFERTA POR TIEMPO LIMITADO:</h2>
            <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-gray-50">
               <div className="p-12 md:p-20 border-b-[12px] border-green-500/10">
                  <h3 className="text-5xl md:text-6xl font-black text-brand-red italic mb-4 tracking-tighter uppercase leading-none">Kit Completo<br />de Moldes</h3>
                  <div className="bg-gray-50 rounded-[2.5rem] p-10 mb-12 border-4 border-dashed border-white shadow-inner">
                    <p className="text-[11px] font-black text-gray-300 line-through mb-2 tracking-widest">Precio normal De $97</p>
                    <p className="text-brand-red font-black italic text-xs uppercase tracking-[0.3em] mb-4">POR SOLO</p>
                    <p className="text-brand-red text-7xl md:text-8xl font-black italic leading-none">$ 9,97</p>
                  </div>
                  <button className="w-full bg-green-500 hover:bg-green-600 text-white font-black py-7 rounded-[2rem] shadow-2xl uppercase tracking-[0.2em] text-sm md:text-lg mb-6 flex items-center justify-center gap-4 transition-all">
                    <i className="fa-solid fa-cart-shopping"></i> ACCEDER A LOS MOLDES AHORA
                  </button>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pago único - Acceso inmediato</p>
               </div>
            </div>
          </div>
        </section>

        {/* 9. Garantia */}
        <section className="py-24 px-4 bg-white">
          <div className="max-w-4xl mx-auto bg-white border-2 border-green-50 rounded-[3.5rem] p-12 md:p-20 text-center shadow-sm">
            <div className="w-20 h-20 mx-auto bg-green-50 rounded-full mb-10 flex items-center justify-center text-green-500 border-4 border-white shadow-lg">
              <i className="fa-solid fa-shield-halved text-3xl"></i>
            </div>
            <h3 className="text-green-600 font-black text-3xl mb-6 italic uppercase tracking-tighter">Garantía Incondicional de 7 Días</h3>
            <p className="text-gray-400 text-sm md:text-lg font-bold max-w-2xl mx-auto leading-relaxed mb-12 uppercase tracking-tighter">
              Tienes 7 días completos para probar todos los moldes. Si por cualquier motivo no quedas satisfecha, te devolvemos el 100% de tu dinheiro, sin preguntas y sin burocracia.
            </p>
            <button onClick={scrollToCheckout} className="bg-green-500 hover:bg-green-600 text-white font-black py-5 px-16 rounded-full uppercase text-[11px] tracking-[0.3em] shadow-xl hover:scale-105 transition-transform">
              <i className="fa-solid fa-check-double mr-2"></i> ASEGURAR MI KIT AHORA
            </button>
          </div>
        </section>

        {/* 10. FAQ - Seção com Abas Funcionais */}
        <section className="py-24 px-4 bg-[#fcfbf7]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-brand-red font-black italic text-3xl mb-12 text-center uppercase tracking-tighter">Preguntas Frecuentes</h2>
            <div className="space-y-4">
              {faqItems.map((item, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:border-brand-red/30 transition-all">
                  <button 
                    onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                    className="w-full p-7 flex justify-between items-center group text-left"
                  >
                    <span className="text-[11px] md:text-xs font-black text-gray-500 uppercase tracking-widest leading-relaxed">{item.q}</span>
                    <i className={`fa-solid fa-chevron-down text-gray-200 text-xs transition-all duration-300 ${openFaqIndex === i ? 'rotate-180 text-brand-red' : ''}`}></i>
                  </button>
                  {openFaqIndex === i && (
                    <div className="px-7 pb-7 pt-0 animate-fadeIn">
                       <p className="text-[10px] md:text-xs font-bold text-gray-400 leading-relaxed uppercase tracking-tight bg-gray-50/50 p-4 rounded-xl border border-gray-50 shadow-inner">
                          {item.a}
                       </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. CTA Final */}
        <section className="py-32 bg-brand-red text-white relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-4xl md:text-7xl font-black italic mb-8 uppercase tracking-tighter leading-none">¡ÚLTIMA OPORTUNIDAD!</h2>
            <p className="text-2xl md:text-4xl font-black mb-16 italic uppercase tracking-tighter leading-tight">
              Quedan solo algunas horas para asegurar el kit.<br />
              Basta de desperdicio. Basta de frustración.<br />
              Solo imprimir, armar y lucrar.
            </p>
            <button onClick={scrollToCheckout} className="bg-white text-brand-red font-black py-7 px-20 rounded-full shadow-2xl uppercase tracking-[0.3em] text-sm md:text-lg hover:scale-110 transition-transform">
              <i className="fa-solid fa-cart-shopping mr-3"></i> ASEGURAR AHORA
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-white py-16 px-4 border-t border-gray-100 text-center">
        <p className="text-[9px] font-black text-gray-200 uppercase tracking-[0.4em] max-w-2xl mx-auto leading-relaxed">
          &copy; {new Date().getFullYear()} - Todos los derechos reservados. Costura Descomplicada.
        </p>
      </footer>
    </div>
  );
};

export default App;