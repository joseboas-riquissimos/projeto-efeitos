import React, { useRef, useEffect, useState } from 'react';

export const HorizontalAbout = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [trackWidth, setTrackWidth] = useState(0);

  // Measure the content width on mount and resize
  useEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        // Calculate total scrollable width: width of track - width of viewport
        const width = trackRef.current.scrollWidth;
        const viewport = window.innerWidth;
        setTrackWidth(width - viewport);
      }
    };
    
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const top = rect.top; // Distance from top of viewport
      const height = rect.height;
      const windowHeight = window.innerHeight;
      
      // The section is "active" for scrolling when the top reaches 0
      // It stays active until we scroll past (height - windowHeight)
      
      const scrollDist = -top;
      const maxScroll = height - windowHeight;
      
      let p = scrollDist / maxScroll;
      
      // Clamp p between 0 and 1
      p = Math.min(1, Math.max(0, p));
      
      setProgress(p);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    // 600vh height ensures we have plenty of vertical scroll space to map to the horizontal movement
    <div ref={sectionRef} className="relative h-[600vh] bg-[#24261f]">
      
      {/* 
         STICKY CONTAINER
         This element locks to top:0.
         IMPORTANT: For sticky to work, no parent should have overflow:hidden.
         We cleared that in App.tsx.
      */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">
        
        {/* Background Topography */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="topo-about" x="0" y="0" width="100%" height="100%" patternUnits="userSpaceOnUse">
                <path d="M0,50 Q250,0 500,50 T1000,50 T1500,50" fill="none" stroke="#ccff00" strokeWidth="0.5" />
                <path d="M0,150 Q300,100 600,150 T1200,150" fill="none" stroke="#ccff00" strokeWidth="0.5" />
                <path d="M0,250 Q150,200 400,250 T800,250 T1600,200" fill="none" stroke="#ccff00" strokeWidth="0.5" />
                <path d="M0,350 Q400,400 800,350 T1400,300" fill="none" stroke="#ccff00" strokeWidth="0.5" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#topo-about)" />
            </svg>
        </div>

        {/* Horizontal Track */}
        {/* 
           We translate strictly based on pixels now, not percentage of track width.
           This ensures we stop EXACTLY at the end of the content.
        */}
        <div 
            ref={trackRef}
            className="flex items-center pl-[5vw] pr-[10vw] gap-[10vw] md:gap-[15vw] will-change-transform w-max h-full"
            style={{ 
                transform: `translate3d(${-progress * trackWidth}px, 0, 0)`,
                transition: 'transform 0.05s linear' // Very slight smoothing
            }}
        >
            
            {/* --- PANEL 1: INTRO QUOTE --- */}
            {/* Added padding and adjusted text sizing/leading to prevent clipping */}
            <div className="flex-shrink-0 w-[90vw] md:w-[70vw] lg:w-[60vw] py-12 px-4 flex flex-col justify-center h-full">
                <div className="relative">
                    <span className="font-mono text-[#ccff00] text-xs uppercase tracking-widest mb-6 block animate-pulse">The Mindset</span>
                    
                    {/* Adjusted line-height to 1.15 and added padding-bottom */}
                    <h2 className="font-editorial text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl text-[#e2f0a5] leading-[1.15] tracking-tight pb-4">
                        It doesn’t matter <span className="text-white font-bold italic">where</span> you start, it’s <span className="text-white font-bold italic">how</span> you progress.
                    </h2>
                    
                    {/* Signature */}
                    <div className="mt-12 w-48 md:w-64 opacity-80">
                         <svg viewBox="0 0 200 100" className="w-full h-full">
                            <path d="M10,80 Q50,10 80,50 T150,30" fill="none" stroke="#ccff00" strokeWidth="2" />
                            <path d="M40,60 L180,40" fill="none" stroke="#ccff00" strokeWidth="1.5" />
                         </svg>
                    </div>
                </div>
            </div>

            {/* --- PANEL 2: IMAGE (Qatar) --- */}
            <div className="flex-shrink-0 relative mt-0 md:mt-32">
                <div className="flex items-end gap-6">
                     <span className="writing-vertical font-mono text-[10px] text-[#ccff00] uppercase tracking-widest rotate-180 h-32 hidden md:block">
                         Qatar, 2024 — Paddock Life
                     </span>
                     <div className="w-[300px] h-[500px] md:w-[400px] md:h-[600px] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 ease-out border-l border-white/10">
                        <img 
                            src="https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?q=80&w=1000&auto=format&fit=crop" 
                            alt="Walking Paddock" 
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
                        />
                     </div>
                </div>
            </div>

            {/* --- PANEL 3: IMAGE (Prize / Suit) --- */}
            <div className="flex-shrink-0 relative mb-0 md:mb-20 flex flex-col items-center justify-center">
                 <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] overflow-hidden grayscale contrast-125 hover:grayscale-0 transition-all duration-500 border border-white/10 rounded-full shadow-2xl">
                    <img 
                        src="https://images.unsplash.com/photo-1552066344-2464c1135c32?q=80&w=1000&auto=format&fit=crop" 
                        alt="Prize Giving" 
                        className="w-full h-full object-cover"
                    />
                 </div>
                 <span className="mt-8 font-mono text-xs text-[#ccff00] uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full border border-white/10">
                     FIA Prize Giving, 2024
                 </span>
            </div>

            {/* --- PANEL 4: GIANT HERO IMAGE (Miami) --- */}
            <div className="flex-shrink-0 relative w-[90vw] md:w-[70vw]">
                <span className="absolute -top-16 left-0 font-racing text-6xl text-white/5 uppercase select-none">Victory Lane</span>
                <div className="w-full h-[60vh] md:h-[80vh] overflow-hidden relative group border-t border-b border-[#ccff00]/30">
                    <img 
                        src="https://images.unsplash.com/photo-1634978474284-4860cc38f97c?q=80&w=2000&auto=format&fit=crop" 
                        alt="Victory" 
                        className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#24261f] via-transparent to-[#24261f] opacity-80" />
                    
                    {/* Floating Caption */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center max-w-2xl mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                        <p className="font-racing text-6xl md:text-8xl text-white uppercase leading-[0.8]">
                            History Made
                        </p>
                    </div>
                </div>
            </div>

            {/* --- PANEL 5: FUTURE (Helmet) --- */}
             <div className="flex-shrink-0 relative flex flex-col md:flex-row items-center gap-12 pr-20">
                 <div className="flex flex-col gap-4">
                    <div className="w-[300px] h-[250px] md:w-[500px] md:h-[400px] overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 border border-white/20">
                         <img 
                             src="https://images.unsplash.com/photo-1570280406792-bf58b7c59247?q=80&w=1000&auto=format&fit=crop" 
                             alt="2025 Helmet" 
                             className="w-full h-full object-cover"
                         />
                    </div>
                    <div className="flex justify-between items-center border-t border-white/20 pt-4">
                        <span className="font-mono text-xs text-[#ccff00] uppercase">Britain, 2025</span>
                        <div className="bg-[#ccff00] text-black text-[10px] font-bold px-2 py-1 uppercase">
                            Next Chapter
                        </div>
                    </div>
                 </div>
                 
                 <div className="hidden md:block w-[1px] h-64 bg-gradient-to-b from-transparent via-[#ccff00] to-transparent" />
                 
                 <div className="font-editorial text-3xl md:text-4xl text-white/50 w-64 text-center md:text-left">
                    "We are just getting started."
                 </div>
            </div>

        </div>

        {/* PROGRESS BAR INDICATOR */}
        <div className="absolute bottom-10 left-10 right-10 h-[1px] bg-white/10">
            <div 
                className="h-[2px] bg-[#ccff00] shadow-[0_0_10px_#ccff00]"
                style={{ width: `${progress * 100}%` }}
            />
        </div>

      </div>
      
      <style>{`
        .writing-vertical {
            writing-mode: vertical-rl;
            text-orientation: mixed;
        }
      `}</style>
    </div>
  );
};