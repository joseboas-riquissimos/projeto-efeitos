import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Using requestAnimationFrame for smooth performance
      requestAnimationFrame(() => {
        setOffset(window.scrollY);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax Calculation
  // We only calculate when the hero is somewhat visible to save resources, 
  // though sticky element stays in viewport for a while.
  const active = offset < window.innerHeight * 1.5;
  
  // Transition logic:
  // Scale up background slightly
  const scale = active ? 1 + offset * 0.0005 : 1;
  // Move text down faster than scroll
  const textTranslateY = active ? offset * 0.5 : 0;
  // Fade out text
  const opacity = active ? Math.max(0, 1 - offset / (window.innerHeight * 0.8)) : 0;

  return (
    <div 
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden sticky top-0 -z-10 bg-black"
      style={{
        zIndex: 0 
      }}
    >
      {/* Background Image with Parallax Scale */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-75 ease-linear will-change-transform"
        style={{
          // Use the high quality F1 car image
          backgroundImage: 'url("https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=2670&auto=format&fit=crop")',
          transform: `scale(${scale})`,
          // Darken for text readability
          filter: 'brightness(0.6)'
        }}
      />

      {/* Grid Overlay for Racing Aesthetic */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"
      />

      {/* Main Content */}
      <div 
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 will-change-transform"
        style={{
          transform: `translateY(${textTranslateY}px)`,
          opacity: opacity
        }}
      >
        <div className="overflow-hidden mb-2">
           <h2 className="text-[#ccff00] font-racing text-xl md:text-2xl uppercase tracking-[0.5em] animate-fade-in-up">
            Official Portfolio
          </h2>
        </div>
        
        <h1 className="font-racing text-7xl md:text-[12rem] leading-[0.85] font-bold uppercase italic tracking-tighter mix-blend-overlay text-white opacity-90 animate-fade-in-up delay-100">
          Limitless
        </h1>
        
        <div className="mt-8 flex items-center gap-4 animate-fade-in-up delay-200">
           <div className="h-[2px] w-12 bg-[#ccff00]" />
           <p className="font-sans text-white/80 max-w-md text-sm md:text-base leading-relaxed text-left">
             Experience the speed, precision, and passion of the world's most dynamic racing environment. Pushing boundaries on and off the track.
           </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white flex flex-col items-center gap-2 animate-bounce opacity-50"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <ArrowDown className="w-4 h-4" />
      </div>

      <style>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
      `}</style>
    </div>
  );
};