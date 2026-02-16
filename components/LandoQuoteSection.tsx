import React, { useRef, useEffect, useState } from 'react';

export const LandoQuoteSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-[80vh] md:h-screen bg-[#1a1c10] overflow-hidden flex flex-col items-center justify-center py-20"
    >
      {/* 1. Topographic Lines Background (SVG Pattern) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="topo" x="0" y="0" width="100%" height="100%" patternUnits="userSpaceOnUse">
               <path d="M0,50 Q250,0 500,50 T1000,50 T1500,50" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,150 Q300,100 600,150 T1200,150" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,250 Q150,200 400,250 T800,250 T1600,200" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,350 Q400,400 800,350 T1400,300" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,450 Q200,500 500,450 T1000,400" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,650 Q250,600 500,650 T1000,750" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,850 Q300,800 600,850 T1200,950" fill="none" stroke="#ccff00" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#topo)" />
        </svg>
      </div>

      {/* 2. Top Header Label */}
      <div className="absolute top-10 flex flex-col items-center z-30">
        <div className="w-10 h-10 border border-[#ccff00] flex items-center justify-center mb-4">
           <span className="font-racing font-bold text-[#ccff00]">LN</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">Message From Lando</span>
      </div>

      {/* 3. The Marquee Text (Background Layer) */}
      <div className="absolute top-1/2 -translate-y-1/2 w-full select-none mix-blend-overlay opacity-80 z-10">
        <div className="animate-marquee-slow whitespace-nowrap">
          <span className="font-editorial text-[15vw] leading-none text-[#e2f0a5] uppercase px-4">
            At Home We Did It — Forever A British — Grand Prix Winner —
          </span>
          <span className="font-editorial text-[15vw] leading-none text-[#e2f0a5] uppercase px-4">
            At Home We Did It — Forever A British — Grand Prix Winner —
          </span>
        </div>
      </div>

      {/* 4. Central Image */}
      <div className="relative z-20 w-[300px] h-[400px] md:w-[400px] md:h-[500px] overflow-hidden shadow-2xl grayscale contrast-125">
        <div className="absolute inset-0 bg-[#1a1c10] opacity-30 mix-blend-multiply z-10" />
        <img 
          src="https://images.unsplash.com/photo-1599557234677-76813b24f5f9?q=80&w=1200&auto=format&fit=crop"
          alt="Lando Close Up" 
          className="w-full h-full object-cover scale-110"
        />
      </div>

      {/* 5. The Signature Overlay (Foreground) */}
      <div className={`absolute z-40 w-full max-w-4xl h-full flex items-center justify-center pointer-events-none transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <svg viewBox="0 0 600 400" className="w-full h-full md:w-[150%] md:h-[150%] -rotate-12">
          {/* A wild scribbled path to simulate the signature */}
          <path 
            d="M 100 200 Q 150 100 250 250 T 350 150 T 150 250 T 450 100 T 500 300 Q 300 350 200 300 T 400 250"
            fill="none" 
            stroke="#ccff00" 
            strokeWidth="8"
            strokeLinecap="round"
            className="path-signature"
          />
        </svg>
      </div>

      {/* Styles for animations */}
      <style>{`
        @keyframes marquee-slow {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-slow {
          animation: marquee-slow 30s linear infinite;
        }

        /* Signature Draw Animation */
        .path-signature {
          stroke-dasharray: 2000;
          stroke-dashoffset: 2000;
          animation: draw 2.5s cubic-bezier(0.55, 0, 0.1, 1) forwards;
          animation-delay: 0.5s;
        }
        
        @keyframes draw {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>

    </section>
  );
};
