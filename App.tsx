import React, { useState, useEffect } from 'react';

const App: React.FC = () => {
  const [time, setTime] = useState({ h: "09", m: "45", s: "00" });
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
        setTime({ h: "00", m: "00", s: "00" });
        return;
      }

      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTime({
        h: hours.toString().padStart(2, '0'),
        m: minutes.toString().padStart(2, '0'),
        s: seconds.toString().padStart(2, '0')
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const arsenalImages = [
    "https://i.imgur.com/ntl65eZ.png",
    "https://i.imgur.com/t1CxknC.png",
    "https://i.imgur.com/frGw3tX.png",
    "https://i.imgur.com/fjD6Mrt.png",
    "https://i.imgur.com/aF7AMUl.png",
    "https://i.imgur.com/f60p5Ls.png",
    "https://i.imgur.com/T8r4lld.png",
    "https://i.imgur.com/H78mfLO.png",
    "https://i.imgur.com/JtAwB0L.png",
    "https://i.imgur.com/Yv5iKB8.png"
  ];

  const categoryTags = [
    "Vestidos", "Camisetas", "Blusas", "Babylook", "Bermudas", "Leggings",
    "Suéter", "Bodys", "Pijamas", "Camisas", "Conjuntos", "Infantil",
    "Jersey", "Polos", "Top", "Ciclismo", "Short", "Jogger"
  ];

  const featuresItems = [
    { emoji: "👑", text: "+1500 Moldes Profesionales" },
    { emoji: "🛡️", text: "Probados por costureras experimentadas" },
    { emoji: "🎯", text: "3 categorías completas: femenino, masculino e infantil" },
    { emoji: "⭐", text: "Promedio de 7 tallas por modelo" },
    { emoji: "✅", text: "Escala real + margen de costura ya calculado" },
    { emoji: "📥", text: "PDF optimizado para impresión en casa" },
    { emoji: "👥", text: "Instrucciones paso a paso con fotos" },
    { emoji: "⭐", text: "Fotos de referencia de las prendas terminadas" },
    { emoji: "📈", text: "Modelos modernos y vendibles" }
  ];

  const stepsData = [
    {
      title: "Elige tu molde",
      desc: "Accede al catálogo digital e elige el modelo que desees",
      img: "https://imgur.com/AAxpRur.png"
    },
    {
      title: "Imprime en casa",
      desc: "Usa una impresora comum A4 — escala perfecta garantizada",
      img: "https://imgur.com/t8C0w4U.png"
    },
    {
      title: "Monta y cose",
      desc: "Sigue el paso a paso e cria prendas listas para vender",
      img: "https://imgur.com/Bb56fvd.png"
    }
  ];

  const testimonialData = [
    { name: "Ana Costa", image: "https://i.imgur.com/ZHvuaYU.png" },
    { name: "Carla Mendes", image: "https://i.imgur.com/MH4PXY4.png" },
    { name: "Lucia Santos", image: "https://i.imgur.com/VTfZmsT.png" },
    { name: "Patricia Oliveira", image: "https://i.imgur.com/3ea3OPA.png" },
    { name: "Fernanda Lima", image: "https://i.imgur.com/AQFtb2Z.png" },
    { name: "Maria Silva", image: "https://i.imgur.com/gpHSQDe.png" }
  ];

  const faqItems = [
    {
      q: "¿Necesito tener experiencia en costura?",
      a: "¡No! Los moldes incluyen instrucciones detalladas paso a paso y fotos explicativas. Incluso las principiantes logran resultados profesionales siguiendo nuestra guia completa."
    },
    {
      q: "¿Funciona para imprimir en qualquer impresora común?",
      a: "¡Sí! Todos los moldes estão optimizados para impresión en A4 comum. La escala está perfectly calibrada para impresoras domésticas, garantizando el tamanho exacto."
    },
    {
      q: "¿Los moldes estão realmente probados?",
      a: "¡Absolutamente! Cada molde fue aprobado por al menos 3 costureras profesionales antes de formar parte del kit. Esto garantiza que funcionen perfectamente desde el primer intento."
    },
    {
      q: "¿Puedo usar los moldes para vender prendas y ganar dinheiro?",
      a: "¡Claro! Este es el objetivo principal del kit. Puedes usar todos los moldes con fines comerciales, vendiendo las prendas que crees. Muchas clientas ya facturan miles cada mes."
    },
    {
      q: "¿Y si mi impresora no imprime en la escala correcta?",
      a: "Cada molde incluye una regla de verificación. Solo tienes que medirla y confirmar que esté en la escala correcta antes de recortar. Además, ofrecemos soporte técnico para resolver cualquier duda."
    },
    {
      q: "¿Cómo sé si estoy armando el molde correctamente?",
      a: "Todos los moldes incluyen una guia visual de armado, numeración de páginas y marcas de encaje. Siguiendo nuestras instrucciones, es prácticamente imposible armarlo mal."
    }
  ];

  const beforeItems = [
    "Miedo a equivocarte y perder tela cara",
    "Moldes dañados o sin escala confiable",
    "Tallas faltantes justo cuando las necesitas",
    "Frustración con un resultado final decepcionante",
    "Horas perdidas intentando entender instrucciones confusas"
  ];

  const afterItems = [
    "Moldes completos y probados, listos para uso inmediato",
    "Impresión perfecta en A4 (escala 100% garantizada)",
    "7 tallas por modelo (XS a XL)",
    "Modelos modernos que VENDEN",
    "Prendas hermosas cosidas con total seguridad"
  ];

  const scrollToCheckout = () => {
    const checkoutSection = document.getElementById('checkout');
    checkoutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen selection:bg-brand-red selection:text-white">
      {/* 1. Barra de Contagem Regressiva Topo */}
      <div className="bg-[#f7f1ed] border-b border-gray-100 py-3 px-4 text-center sticky top-0 z-50">
        <div className="flex items-center justify-center gap-4 text-[#1e293b]">
          <div className="flex items-center gap-2">
            <i className="fa-regular fa-clock text-lg"></i>
            <span className="text-xs md:text-sm font-[900] uppercase tracking-tighter">LA OFERTA TERMINA EN:</span>
          </div>
          
          <div className="flex items-center gap-1.5 font-bold text-xs md:text-sm">
            <div className="bg-[#f0e6e0] px-3 py-1.5 rounded-lg border border-white/50 shadow-sm min-w-[42px]">
              {time.h}h
            </div>
            <span className="text-gray-400">:</span>
            <div className="bg-[#f0e6e0] px-3 py-1.5 rounded-lg border border-white/50 shadow-sm min-w-[42px]">
              {time.m}m
            </div>
            <span className="text-gray-400">:</span>
            <div className="bg-[#f0e6e0] px-3 py-1.5 rounded-lg border border-white/50 shadow-sm min-w-[42px]">
              {time.s}s
            </div>
          </div>
        </div>
      </div>

      <main>
        {/* 2. Seção Hero */}
        <section className="pt-12 pb-16 px-4 text-center max-w-5xl mx-auto">
          <h1 className="hero-title text-4xl md:text-6xl lg:text-7xl font-[900] mb-12">
            MOLDES LISTOS<br />
            Y SIN ERRORES:<br />
            BASTA DE DESPERDICIAR<br />
            DINERO IN TELA
          </h1>

          <div className="relative mb-12 flex justify-center">
            <div className="relative w-full max-w-4xl px-2">
               <img 
                src="https://i.imgur.com/18PyO61.png" 
                alt="Arsenal de Moldes Mockup" 
                className="mx-auto w-full max-w-4xl drop-shadow-2xl transform hover:scale-[1.01] transition-transform duration-700"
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
              <span className="text-sm font-semibold text-gray-600 leading-snug">Siente orgullo al ver tus prendas siendo deseadas y compradas</span>
            </div>
            <div className="flex items-start gap-3">
              <i className="fa-solid fa-spa text-brand-red mt-1"></i>
              <span className="text-sm font-semibold text-gray-600 leading-snug">Haz de la costura tu terapia, tu arte y tu fonte de ingresos</span>
            </div>
          </div>

          <div className="max-w-lg mx-auto mb-10 p-[2px] bg-gradient-to-r from-[#ff6b6b] to-[#ff9f43] rounded-[2rem] shadow-xl overflow-hidden">
            <div className="bg-[#fff9f6] rounded-[1.9rem] py-8 px-6 text-center">
              <p className="text-[#ff6b6b] font-[900] text-lg md:text-xl uppercase tracking-tighter mb-2">
                PACK PROBADO POR +5000 COSTURERAS
              </p>
              <p className="text-gray-600 font-bold text-sm md:text-base leading-tight">
                Sin necesidad de rehacer prendas que quedaron torcidas o ajustadas
              </p>
            </div>
          </div>

          <div className="mb-10 text-center">
            <p className="text-gray-400 line-through text-xl mb-1 font-medium">De $ 97</p>
            <h2 className="text-4xl md:text-6xl font-[900] italic leading-normal mb-10">
              <span className="inline-block px-3 py-1 bg-clip-text text-transparent bg-gradient-to-r from-[#ff6b6b] to-[#ff9f43]">
                Por Solo $ 9,97
              </span>
            </h2>

            <div className="flex flex-wrap justify-center gap-3 mb-10 max-w-4xl mx-auto">
               <div className="bg-white border border-gray-100 rounded-full px-5 py-3 flex items-center gap-2 shadow-md">
                 <i className="fa-solid fa-circle-check text-green-500/60"></i>
                 <span className="text-gray-600 font-bold text-xs md:text-sm">Acceso inmediato</span>
               </div>
               <div className="bg-white border border-gray-100 rounded-full px-5 py-3 flex items-center gap-2 shadow-md">
                 <i className="fa-solid fa-circle-check text-green-500/60"></i>
                 <span className="text-gray-600 font-bold text-xs md:text-sm">Soporte técnico incluido</span>
               </div>
               <div className="bg-white border border-gray-100 rounded-full px-5 py-3 flex items-center gap-2 shadow-md">
                 <i className="fa-solid fa-circle-check text-green-500/60"></i>
                 <span className="text-gray-600 font-bold text-xs md:text-sm">Garantía total de satisfacción</span>
               </div>
            </div>

            <button 
              onClick={scrollToCheckout}
              className="bg-[#d9a5a5] hover:bg-[#c99595] text-white font-[900] py-6 px-12 md:px-24 rounded-2xl shadow-xl uppercase tracking-wider text-sm md:text-lg flex items-center justify-center gap-4 mx-auto transition-all transform hover:-translate-y-1"
            >
              <i className="fa-solid fa-cart-shopping"></i> ASEGURAR MIS MOLDES
            </button>
          </div>
        </section>

        {/* 3. Quadro Estilizado (Foto + Texto) */}
        <section className="py-12 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-[2rem] shadow-[0_15px_50px_rgba(0,0,0,0.1)] overflow-hidden border border-gray-100 relative">
              <div className="h-2 w-full bg-gradient-to-r from-[#ff6b6b]/30 via-[#ff9f43]/30 to-[#48c774]/30"></div>
              
              <div className="p-8 md:p-12 text-center">
                <div className="bg-white border border-gray-50 rounded-2xl shadow-lg p-2 md:p-4 mb-10 max-w-3xl mx-auto transform hover:scale-[1.01] transition-all">
                  <img 
                    src="https://i.imgur.com/n8hxH7U.png" 
                    alt="Garantía y Medios de Pago" 
                    className="w-full h-auto rounded-xl"
                  />
                </div>

                <div className="max-w-2xl mx-auto text-left relative pl-6">
                   <div className="absolute left-0 top-0 text-[#ff6b6b] opacity-20 text-6xl font-serif">"</div>
                   <p className="text-gray-500 font-medium italic text-xs md:text-sm leading-relaxed tracking-tight">
                    Marzo/2023: Perdí más de $380,00 en tela y una clienta por culpa de un molde defectuoso.<br /><br />
                    Fue entonces cuando decidí crear este acervo muy especial para mí: moldes realmente probados y aprobados.<br /><br />
                    ¿El resultado? Más de 5.000 costureras cosiendo con total segurança.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3.5 Seção ANTES vs DESPUÉS */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.06)] border border-red-100 overflow-hidden relative">
                <div className="h-2 w-full bg-[#f87171]"></div>
                <div className="p-10">
                  <h3 className="text-3xl font-black text-[#f87171] mb-10 flex items-center gap-4 italic uppercase tracking-tighter">
                    <span className="text-4xl">😩</span> ANTES:
                  </h3>
                  <div className="space-y-4">
                    {beforeItems.map((item, idx) => (
                      <div key={idx} className="bg-[#fff1f2] p-6 rounded-2xl flex items-center gap-4 border border-red-50/50">
                        <div className="w-2 h-2 rounded-full bg-[#f87171] shrink-0"></div>
                        <p className="text-gray-600 font-bold text-sm md:text-base leading-tight uppercase tracking-tight">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(34,197,94,0.1)] border border-green-100 overflow-hidden relative">
                <div className="h-2 w-full bg-[#22c55e]"></div>
                <div className="p-10">
                  <h3 className="text-3xl font-black text-[#22c55e] mb-10 flex items-center gap-4 italic uppercase tracking-tighter">
                    <span className="text-4xl">🤩</span> DESPUÉS:
                  </h3>
                  <div className="space-y-4">
                    {afterItems.map((item, idx) => (
                      <div key={idx} className="bg-[#f0fdf4] p-6 rounded-2xl flex items-center gap-4 border border-green-50/50">
                        <div className="w-6 h-6 rounded-full bg-white border-2 border-[#22c55e] flex items-center justify-center shrink-0">
                          <i className="fa-solid fa-check text-[#22c55e] text-[10px] font-black"></i>
                        </div>
                        <p className="text-gray-700 font-bold text-sm md:text-base leading-tight uppercase tracking-tight">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button 
                onClick={scrollToCheckout}
                className="bg-[#c9a5a5] hover:bg-[#b89494] text-white font-[900] py-6 px-16 md:px-24 rounded-3xl shadow-xl uppercase tracking-[0.1em] text-lg md:text-xl flex items-center justify-center gap-4 mx-auto transition-all transform hover:scale-105"
              >
                <i className="fa-solid fa-cart-shopping"></i> EMPEZAR AHORA
              </button>
            </div>
          </div>
        </section>

        {/* 4. Galería Arsenal Estilizada */}
        <section className="py-24 bg-[#efebdf]/30 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#e1a5a5] italic uppercase tracking-tight mb-4">
              UN VERDADERO ARSENAL DE MOLDES PROBADOS
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#e1a5a5] to-[#c8d4a5] mx-auto mb-16"></div>
            
            <div className="relative w-full overflow-hidden mb-20">
              <div className="marquee-container flex gap-4">
                {[...arsenalImages, ...arsenalImages].map((imgUrl, i) => (
                  <div key={i} className="w-[200px] h-[280px] shrink-0 rounded-2xl overflow-hidden shadow-lg border-2 border-white bg-white">
                    <img src={imgUrl} alt="Molde del Pack" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4 mb-16">
              {categoryTags.map((tag, i) => (
                <div key={i} className="bg-white py-3 px-4 rounded-xl shadow-sm border border-gray-50 flex items-center justify-center transform transition-transform hover:scale-105 cursor-default">
                  <span className="text-[#6b7280] font-bold text-xs md:text-sm uppercase tracking-tight">{tag}</span>
                </div>
              ))}
            </div>

            <p className="text-[#e1a5a5] font-black italic text-xl md:text-2xl mb-12 uppercase tracking-tighter">
              Y MUCHO MÁS...
            </p>

            <button 
              onClick={scrollToCheckout} 
              className="bg-[#d4b5b5] hover:bg-[#c9a5a5] text-white font-black py-5 px-12 rounded-2xl shadow-xl uppercase tracking-wider text-sm md:text-base flex items-center justify-center gap-3 mx-auto transition-all transform hover:-translate-y-1"
            >
              <i className="fa-solid fa-cart-shopping text-xl"></i> COMPRAR AHORA
            </button>
          </div>
        </section>

        {/* 6. Seção de Diferenciais (Cards com Emojis Estilo Clean) */}
        <section className="py-24 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
              {featuresItems.map((item, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 flex items-center gap-6 transition-transform hover:scale-[1.01]">
                   <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                      <span className="text-2xl grayscale opacity-70">
                        {item.emoji}
                      </span>
                   </div>
                   <p className="text-gray-500 font-medium text-sm md:text-base tracking-tight leading-snug">
                     {item.text}
                   </p>
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <button 
                onClick={scrollToCheckout}
                className="bg-[#d9a5a5] hover:bg-[#c99595] text-white font-black py-6 px-16 rounded-3xl shadow-xl uppercase tracking-wider text-sm md:text-lg inline-flex items-center justify-center gap-4 transition-all transform hover:-translate-y-1"
              >
                <i className="fa-solid fa-cart-shopping"></i> QUIERO MIS MOLDES
              </button>
            </div>
          </div>
        </section>

        {/* Seção: Passo a Passo e Resultado */}
        <section className="py-24 px-4 bg-[#fcfbf7]">
          <div className="max-w-6xl mx-auto">
            {/* Cards de Passo a Passo */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {stepsData.map((step, idx) => (
                <div key={idx} className="bg-white rounded-[2.5rem] p-8 shadow-[0_15px_45px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col items-center text-center group transition-all hover:-translate-y-2">
                   <div className="w-full aspect-square bg-white border border-gray-100 rounded-3xl shadow-inner mb-8 overflow-hidden p-2">
                      <img src={step.img} alt={step.title} className="w-full h-full object-cover rounded-2xl shadow-sm" />
                   </div>
                   <div className="w-10 h-0.5 bg-[#e1a5a5]/30 mb-6"></div>
                   <h3 className="text-[#e1a5a5] font-black text-xl mb-3 uppercase tracking-tight">{step.title}</h3>
                   <p className="text-gray-400 font-medium text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            {/* Quadro de Resultado */}
            <div className="max-w-3xl mx-auto mb-16">
               <div className="bg-white border-2 border-[#c8d4a5]/40 rounded-[2.5rem] p-10 text-center shadow-sm">
                  <h4 className="text-[#96a56b] font-black text-xl mb-2 flex items-center justify-center gap-2 italic">
                    <span className="text-2xl">💰</span> RESULTADO:
                  </h4>
                  <p className="text-gray-500 font-bold text-lg md:text-xl tracking-tight">
                    ¡Una sola prenda vendida ya paga la inversión completa!
                  </p>
               </div>
            </div>

            {/* Botão CTA da Seção */}
            <div className="text-center">
              <button 
                onClick={scrollToCheckout}
                className="bg-[#d4b5b5] hover:bg-[#c9a5a5] text-white font-black py-6 px-16 rounded-[2rem] shadow-xl uppercase tracking-[0.2em] text-sm md:text-lg inline-flex items-center justify-center gap-4 transition-all transform hover:scale-105"
              >
                <i className="fa-solid fa-cart-shopping"></i> EMPEZAR AHORA 🚀
              </button>
            </div>
          </div>
        </section>

        {/* 7. Testimonios */}
        <section className="py-24 bg-[#c99595]/80 text-white overflow-hidden relative">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-black italic mb-2 uppercase tracking-tighter">TESTIMONIOS REALES</h2>
            <p className="text-white/80 font-bold mb-16 text-xs md:text-sm uppercase tracking-tight">Mira lo que más de 5.000 clientes están diciendo</p>

            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-[0_35px_100px_rgba(0,0,0,0.15)] relative max-w-4xl mx-auto">
               {/* Imagem do Testemunho (WhatsApp Screenshot) */}
               <div className="w-full max-w-sm mx-auto mb-8 overflow-hidden rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] bg-gray-50 border border-gray-100">
                  <img 
                    src={testimonialData[currentTestimonial].image} 
                    alt="WhatsApp Testimonial" 
                    className="w-full h-auto transition-all duration-500 transform hover:scale-[1.02]"
                  />
               </div>

               {/* Nome da Pessoa (Estilo conforme imagem) */}
               <div className="mb-8">
                  <h4 className="text-[#e1a5a5] font-black text-xl md:text-2xl tracking-tighter">
                    {testimonialData[currentTestimonial].name}
                  </h4>
               </div>

               {/* Controles de Navegação (Setas e Pontos) */}
               <div className="flex justify-center items-center gap-6 w-full">
                  <button 
                    onClick={() => setCurrentTestimonial(prev => (prev - 1 + testimonialData.length) % testimonialData.length)} 
                    className="w-10 h-10 bg-[#f0fdf4] rounded-full flex items-center justify-center text-[#96a56b] hover:bg-[#96a56b]/10 transition-all shadow-sm border border-gray-50"
                  >
                    <i className="fa-solid fa-chevron-left text-xs"></i>
                  </button>
                  
                  <div className="flex gap-2">
                    {testimonialData.map((_, i) => (
                      <div 
                        key={i} 
                        onClick={() => setCurrentTestimonial(i)} 
                        className={`h-2.5 rounded-full cursor-pointer transition-all duration-300 ${i === currentTestimonial ? 'bg-[#c99595] w-6' : 'bg-gray-100 w-2.5'}`}
                      ></div>
                    ))}
                  </div>

                  <button 
                    onClick={() => setCurrentTestimonial(prev => (prev + 1) % testimonialData.length)} 
                    className="w-10 h-10 bg-[#f0fdf4] rounded-full flex items-center justify-center text-[#96a56b] hover:bg-[#96a56b]/10 transition-all shadow-sm border border-gray-50"
                  >
                    <i className="fa-solid fa-chevron-right text-xs"></i>
                  </button>
               </div>
            </div>
          </div>
        </section>

        {/* 8. Checkout */}
        <section id="checkout" className="py-24 px-4 bg-white">
          <div className="max-w-[420px] mx-auto text-center">
            <div className="mb-12">
              <h2 className="text-[#e1a5a5] font-black text-xl md:text-2xl uppercase tracking-tighter mb-2">OFERTA POR TIEMPO LIMITADO:</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-[#e1a5a5] to-[#96a56b] mx-auto"></div>
            </div>

            <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-2 border-[#48c774] overflow-hidden p-6 md:p-10 text-left relative">
               {/* Background accent decorativo */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff6b6b]/5 rounded-full blur-3xl -mr-16 -mt-16"></div>

               <h3 className="text-4xl font-black text-[#ff6b6b] leading-[1.1] mb-4 text-center">Kit Completo<br />de Moldes</h3>
               
               <p className="text-[10px] md:text-xs text-gray-400 text-center font-bold mb-8 uppercase tracking-tight">Todo lo que necesitas para crear prendas perfectas sin errores</p>

               <div className="space-y-3 mb-10">
                 {[
                   "+1500 Moldes Profesionales",
                   "Femenino, Masculino e Infantil",
                   "Acceso de por vida",
                   "Garantía de 7 días",
                   "Soporte Prioritario"
                 ].map((item, i) => (
                   <div key={i} className="bg-white border border-gray-100 rounded-xl py-3 px-4 flex items-center gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                     <div className="w-6 h-6 rounded-full bg-[#f0fdf4] flex items-center justify-center text-[#48c774] border border-[#48c774]/20 shrink-0">
                       <span className="text-[10px] font-black italic">c</span>
                     </div>
                     <span className="text-[11px] md:text-xs font-bold text-gray-500 uppercase tracking-tight leading-tight">{item}</span>
                   </div>
                 ))}
               </div>

               <div className="bg-[#f9f9f9] border border-dashed border-gray-200 rounded-2xl p-6 text-center mb-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white via-[#ff6b6b]/5 to-transparent pointer-events-none"></div>
                  
                  <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-1">Precio normal</p>
                  <p className="text-lg font-bold text-gray-300 line-through mb-4">De $ 97</p>
                  
                  <p className="text-[#ff6b6b] font-black text-[10px] uppercase tracking-widest mb-2">POR SOLO</p>
                  <div className="flex items-center justify-center gap-1 mb-2">
                     <span className="text-[#ff9f43] text-5xl md:text-6xl font-black italic tracking-tighter leading-none">$ 9,97</span>
                  </div>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tight">Pago único - Acceso inmediato</p>
               </div>

               <button className="w-full bg-[#64d06a] hover:bg-[#52c058] text-white font-black py-5 rounded-2xl shadow-[0_8px_25px_rgba(100,208,106,0.4)] uppercase tracking-wider text-sm md:text-base flex items-center justify-center gap-3 transition-all mb-4">
                  <i className="fa-solid fa-cart-shopping"></i> ACCEDER A LOS MOLDES AHORA
               </button>

               <div className="flex justify-center items-center gap-6">
                  <div className="flex items-center gap-1.5 opacity-40">
                    <i className="fa-solid fa-circle-check text-[10px] text-[#48c774]"></i>
                    <span className="text-[9px] font-black uppercase tracking-tight">Compra Segura</span>
                  </div>
                  <div className="flex items-center gap-1.5 opacity-40">
                    <i className="fa-solid fa-bolt text-[10px] text-[#ff9f43]"></i>
                    <span className="text-[9px] font-black uppercase tracking-tight">Acceso Inmediato</span>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* 9. Garantia - ESTILIZADA CONFORME IMAGEM */}
        <section className="py-24 px-4 bg-[#e6f4ea]">
          <div className="max-w-4xl mx-auto bg-white border-2 border-[#34a853] rounded-[2.5rem] p-10 md:p-16 text-center shadow-[0_15px_50px_rgba(0,0,0,0.05)]">
            <div className="w-16 h-16 mx-auto bg-[#e6f4ea] rounded-full mb-8 flex items-center justify-center text-[#34a853]">
              <i className="fa-solid fa-shield-halved text-2xl"></i>
            </div>
            
            <h3 className="text-[#34a853] font-black text-2xl md:text-3xl mb-6 tracking-tight">Garantía Incondicional de 7 Días</h3>
            
            <p className="text-gray-500 text-sm md:text-base font-medium max-w-2xl mx-auto leading-relaxed mb-10">
              Tienes 7 días completos para probar todos los moldes. Si por cualquier motivo no quedas satisfecha, te devolvemos el 100% de tu dinheiro, sin preguntas y sin burocracia. El riesgo es totalmente nuestro, porque tenemos absoluta certeza de la qualidade de nuestro kit.
            </p>
            
            <button 
              onClick={scrollToCheckout} 
              className="bg-[#34a853] hover:bg-[#2d9147] text-white font-black py-5 px-12 rounded-2xl shadow-xl uppercase tracking-wider text-[11px] md:text-xs flex items-center justify-center gap-3 mx-auto transition-all transform hover:scale-105"
            >
              <i className="fa-solid fa-shield-halved"></i> ASEGURAR MI KIT AHORA
            </button>
          </div>
        </section>

        {/* 10. FAQ - ESTILIZADO CONFORME IMAGEM */}
        <section className="py-24 px-4 bg-[#fcfbf7]">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-[#e1a5a5] font-black text-3xl md:text-4xl tracking-tight">Preguntas Frecuentes</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-[#e1a5a5] to-[#96a56b] mx-auto mt-3"></div>
            </div>
            
            <div className="space-y-4">
              {faqItems.map((item, i) => (
                <div key={i} className="bg-white rounded-[2rem] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.03)] border border-gray-50 transition-all hover:shadow-md">
                  <button 
                    onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                    className="w-full py-6 px-8 flex justify-between items-center group text-left"
                  >
                    <span className="text-sm md:text-base font-medium text-gray-500 leading-relaxed">{item.q}</span>
                    <i className={`fa-solid fa-chevron-down text-gray-200 text-xs transition-all duration-300 ${openFaqIndex === i ? 'rotate-180 text-[#e1a5a5]' : ''}`}></i>
                  </button>
                  {openFaqIndex === i && (
                    <div className="px-8 pb-8 pt-0 animate-fadeIn">
                       <div className="h-[1px] w-full bg-gray-50 mb-6"></div>
                       <p className="text-sm text-gray-400 leading-relaxed">
                          {item.a}
                       </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. CTA Final - ESTILO MAUVE/PALETA CONFORME IMAGEM */}
        <section className="py-20 bg-[#ab8080] text-white relative flex flex-col items-center justify-center">
          <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
            {/* Ícone de Aviso Circular */}
            <div className="w-20 h-20 md:w-24 md:h-24 bg-white/10 rounded-full flex items-center justify-center mb-8 border border-white/20">
              <i className="fa-solid fa-triangle-exclamation text-3xl md:text-4xl text-white"></i>
            </div>

            <h2 className="text-3xl md:text-5xl font-black italic mb-6 uppercase tracking-tight text-white">¡ÚLTIMA OPORTUNIDAD!</h2>
            
            <div className="space-y-6 mb-12">
               <p className="text-sm md:text-lg font-bold opacity-80 uppercase tracking-tight leading-tight">
                Quedan solo algunas horas para asegurar el kit.
               </p>
               <p className="text-lg md:text-2xl font-black italic uppercase tracking-tighter leading-snug">
                Basta de desperdicio. Basta de frustración. Solo imprimir, armar y lucrar.
               </p>
            </div>

            <button 
              onClick={scrollToCheckout} 
              className="bg-[#bda1a1] hover:bg-[#af9191] text-white font-[900] py-5 px-14 rounded-2xl shadow-xl uppercase tracking-widest text-sm md:text-lg flex items-center justify-center gap-3 transition-all transform hover:scale-[1.03] active:scale-95"
            >
              <i className="fa-solid fa-cart-shopping"></i> ASEGURAR AHORA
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