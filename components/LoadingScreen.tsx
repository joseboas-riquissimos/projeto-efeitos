import React, { useEffect, useState } from 'react';
import { LoadingScreenProps } from '../types';

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onComplete,
}) => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Total duration of the fake loading sequence
    const duration = 3500; 
    const start = Date.now();

    const frame = () => {
      const now = Date.now();
      // Calculate progress 0 to 100
      const p = Math.min(100, ((now - start) / duration) * 100);
      
      setProgress(p);

      if (now < start + duration) {
        requestAnimationFrame(frame);
      } else {
        // When 100% is reached, trigger the exit animation
        setIsComplete(true);
        setTimeout(onComplete, 1000); // Wait for curtain slide animation to finish
      }
    };

    requestAnimationFrame(frame);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#1a1c10] flex flex-col items-center justify-center overflow-hidden transition-transform duration-[1.2s] ease-[cubic-bezier(0.87,0,0.13,1)] ${
        isComplete ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      
      {/* 1. Background Topographic Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="loading-topo" x="0" y="0" width="100%" height="100%" patternUnits="userSpaceOnUse">
               <path d="M0,50 Q250,0 500,50 T1000,50 T1500,50" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,150 Q300,100 600,150 T1200,150" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,250 Q150,200 400,250 T800,250 T1600,200" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,350 Q400,400 800,350 T1400,300" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,450 Q200,500 500,450 T1000,400" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,650 Q250,600 500,650 T1000,750" fill="none" stroke="#ccff00" strokeWidth="0.5" />
               <path d="M0,850 Q300,800 600,850 T1200,950" fill="none" stroke="#ccff00" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#loading-topo)" />
        </svg>
      </div>

      {/* 2. Giant Background Marquee */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full select-none opacity-5 mix-blend-overlay">
        <div className="animate-marquee-infinite whitespace-nowrap">
            <span className="font-editorial text-[25vh] leading-none text-[#ccff00] px-10">
                LANDO NORRIS — FOREVER FORWARD — LN4 — 
            </span>
            <span className="font-editorial text-[25vh] leading-none text-[#ccff00] px-10">
                LANDO NORRIS — FOREVER FORWARD — LN4 — 
            </span>
        </div>
      </div>

      {/* 3. Center Content: Logo Placeholder & Signature Animation */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Placeholder Logo Area */}
        <div className="mb-12 opacity-80 animate-pulse">
            <div className="w-12 h-12 border border-[#ccff00] flex items-center justify-center">
                <span className="font-racing font-bold text-[#ccff00]">LN</span>
            </div>
        </div>

        {/* The Signature - Draws based on progress */}
        <div className="w-[80vw] md:w-[600px] h-[200px] md:h-[300px] relative">
            <svg viewBox="0 0 600 300" className="w-full h-full drop-shadow-[0_0_15px_rgba(204,255,0,0.5)]">
                {/* 
                  pathLength="1" allows us to use 0 to 1 for dashoffset cleanly.
                  We control 'strokeDashoffset' via React state 'progress'.
                */}
                <path 
                    d="M 50 150 C 100 100, 150 250, 200 150 S 300 50, 350 150 S 250 250, 300 200 S 450 100, 500 200"
                    fill="none"
                    stroke="#ccff00"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength="1"
                    style={{
                        strokeDasharray: 1,
                        strokeDashoffset: 1 - (progress / 100),
                        transition: 'stroke-dashoffset 0.1s linear'
                    }}
                />
                {/* Second stroke for style complexity */}
                <path 
                    d="M 180 200 L 400 120"
                    fill="none"
                    stroke="#ccff00"
                    strokeWidth="4"
                    strokeLinecap="round"
                    pathLength="1"
                    style={{
                        strokeDasharray: 1,
                        strokeDashoffset: 1 - (Math.max(0, progress - 50) / 50), // Starts drawing halfway through
                        transition: 'stroke-dashoffset 0.1s linear'
                    }}
                />
            </svg>
        </div>

      </div>

      {/* 4. Loader Percentage (Bottom Right) */}
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12">
        <div className="flex items-end gap-2 text-[#ccff00]">
            <span className="font-racing text-6xl md:text-8xl leading-none tracking-tighter">
                {Math.floor(progress)}
            </span>
            <span className="font-mono text-xl mb-2">%</span>
        </div>
      </div>

      {/* 5. Footer Metadata (Bottom Left) */}
      <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 flex flex-col gap-1 text-[#ccff00]/60 font-mono text-[10px] uppercase tracking-widest">
        <span>System: Online</span>
        <span>Loc: 51.45° N, 2.58° W</span>
      </div>

      <style>{`
        @keyframes marquee-infinite {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
        }
        .animate-marquee-infinite {
            animation: marquee-infinite 20s linear infinite;
        }
      `}</style>

    </div>
  );
};
