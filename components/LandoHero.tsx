import React, { useState, useEffect } from 'react';
import { ArrowDownLeft, Disc, Globe, Zap } from 'lucide-react';

export const LandoHero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollPos, setScrollPos] = useState(0);

  // Parallax Logic
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize -1 to 1
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };

    const handleScroll = () => {
      setScrollPos(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-[#0a0a0a] overflow-hidden flex flex-col justify-center items-center pt-20">
      
      {/* 1. Dynamic Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />
      
      {/* 2. Layered Typography & Image Construction */}
      <div className="relative w-full max-w-[1600px] h-[80vh] flex items-center justify-center">

        {/* BACKGROUND TEXT (Outlined - Moves slightly opposite to mouse) */}
        <h1 
          className="absolute text-[15vw] md:text-[18vw] font-racing font-bold leading-none tracking-tighter text-transparent select-none z-0 transition-transform duration-100 ease-out opacity-30"
          style={{
            WebkitTextStroke: '1px #333',
            transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)`,
          }}
        >
          NORRIS
        </h1>

        {/* MAIN IMAGE (Center - Moves with mouse) */}
        {/* Using a specific crop style to simulate the cutout look */}
        <div 
          className="relative z-10 w-[80vw] md:w-[35vw] aspect-[3/4] overflow-hidden grayscale contrast-125 brightness-90 transition-transform duration-300 ease-out hover:grayscale-0 hover:contrast-100"
          style={{
             transform: `translate(${mousePos.x * 10}px, ${mousePos.y * 10}px) rotate(${mousePos.x * 2}deg)`,
             boxShadow: '0 0 100px rgba(0,0,0,0.8)'
          }}
        >
            <img 
              src="https://images.unsplash.com/photo-1599557234677-76813b24f5f9?q=80&w=1200&auto=format&fit=crop" 
              alt="Lando Portrait" 
              className="w-full h-full object-cover scale-110"
            />
            
            {/* Image Overlays (Glitch lines) */}
            <div className="absolute top-10 left-0 w-full h-[1px] bg-white/20 mix-blend-overlay" />
            <div className="absolute bottom-20 left-0 w-full h-[1px] bg-[#ccff00]/50 mix-blend-overlay" />
        </div>

        {/* FOREGROUND TEXT (Solid - Moves more to create depth) */}
        <h1 
          className="absolute text-[15vw] md:text-[18vw] font-racing font-bold leading-none tracking-tighter text-white mix-blend-difference select-none z-20 pointer-events-none transition-transform duration-100 ease-out"
          style={{
            transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px)`,
            textShadow: '10px 10px 0px rgba(0,0,0,0.5)'
          }}
        >
          LANDO
        </h1>

        {/* 3. Floating "Stickers" / UI Elements */}
        
        {/* Top Left: Year/Coords */}
        <div className="absolute top-[10%] left-[5%] md:left-[10%] z-30 flex flex-col gap-2 font-mono text-xs text-[#ccff00]">
           <div className="flex items-center gap-2">
             <Globe className="w-4 h-4 animate-spin-slow" />
             <span>51.4545° N, 2.5879° W</span>
           </div>
           <div className="bg-[#ccff00] text-black px-2 py-1 font-bold inline-block w-fit">
             EST. 1999
           </div>
        </div>

        {/* Bottom Right: Number 4 */}
        <div className="absolute bottom-[5%] right-[5%] z-30 transition-transform duration-500 hover:scale-110">
           <div className="relative">
              <span className="font-racing text-[8rem] leading-none text-[#ccff00] opacity-80">4</span>
              <span className="absolute top-0 left-1 font-racing text-[8rem] leading-none text-white mix-blend-overlay opacity-50">4</span>
              <ArrowDownLeft className="absolute bottom-4 -left-8 w-12 h-12 text-white animate-bounce" />
           </div>
        </div>

        {/* Floating Tag */}
        <div 
          className="absolute top-[30%] right-[15%] z-20 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-xl flex items-center gap-4 transition-transform duration-1000"
          style={{ transform: `translateY(${scrollPos * -0.2}px)` }}
        >
           <div className="w-10 h-10 bg-[#ccff00] rounded-full flex items-center justify-center text-black">
              <Zap className="w-5 h-5 fill-current" />
           </div>
           <div className="flex flex-col">
              <span className="text-white font-racing uppercase tracking-wider text-lg">Quadrant</span>
              <span className="text-white/50 text-xs font-mono">FOUNDER / CEO</span>
           </div>
        </div>

      </div>

      {/* 4. Marquee Strip at bottom */}
      <div className="absolute bottom-0 w-full bg-[#ccff00] text-black overflow-hidden py-2 border-t border-white flex">
        <div className="whitespace-nowrap flex gap-8 animate-marquee font-mono text-sm font-bold uppercase tracking-widest items-center">
            {Array(10).fill("").map((_, i) => (
                <React.Fragment key={i}>
                    <span>McLaren F1 Team</span>
                    <Disc className="w-3 h-3" />
                    <span>Bristol, UK</span>
                    <Disc className="w-3 h-3" />
                    <span>Lando Norris</span>
                    <Disc className="w-3 h-3" />
                </React.Fragment>
            ))}
        </div>
      </div>

      <style>{`
        .animate-spin-slow {
            animation: spin 10s linear infinite;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        .animate-marquee {
            animation: marquee 20s linear infinite;
        }
      `}</style>

    </section>
  );
};
