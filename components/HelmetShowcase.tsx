import React, { useRef, useState } from 'react';
import { Activity, Zap, Terminal, ChevronRight } from 'lucide-react';

export const HelmetShowcase = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    // Calculate rotation: Limit to 15 degrees max
    const rotateY = xPct * 20; 
    const rotateX = yPct * -20;

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setRotation({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  // Image: High end helmet shot
  const cardImage = "https://images.unsplash.com/photo-1570280406792-bf58b7c59247?q=80&w=1600&auto=format&fit=crop";

  return (
    <section className="w-full flex items-center justify-center py-20 perspective-2000">
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative w-full max-w-[1000px] h-[600px] transition-all duration-200 ease-out preserve-3d group cursor-none"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        }}
      >
        
        {/* --- LAYER 1: BACK SHADOW/GLOW (Deepest) --- */}
        <div 
          className="absolute inset-4 bg-[#ccff00] blur-[100px] rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 translate-z-[-50px]"
        />

        {/* --- LAYER 2: MAIN CARD BASE --- */}
        <div className="absolute inset-0 bg-[#0a0a0a] border border-white/10 overflow-hidden shadow-2xl translate-z-[0px]">
          
          {/* Background Image with subtle zoom on hover */}
          <div className="absolute inset-0 overflow-hidden">
             <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
                style={{ backgroundImage: `url(${cardImage})` }}
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
             
             {/* Grid Overlay */}
             <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
          </div>

        </div>

        {/* --- LAYER 3: FLOATING ELEMENTS (Parallax Foreground) --- */}
        
        {/* Top Right Data Block */}
        <div className="absolute top-10 right-10 flex flex-col items-end gap-2 translate-z-[40px] transition-transform duration-200">
            <div className="flex items-center gap-2 text-[#ccff00]">
                <Activity className="w-4 h-4 animate-pulse" />
                <span className="font-mono text-xs tracking-widest">LIVE_TELEMETRY</span>
            </div>
            <div className="h-[1px] w-32 bg-white/20" />
            <div className="text-right font-mono text-[10px] text-white/50 leading-tight">
                H_RATE: 164 BPM<br/>
                G_FORCE: 4.2 G<br/>
                TEMP: 32°C
            </div>
        </div>

        {/* Center Big Title */}
        <div className="absolute top-1/2 left-10 md:left-20 -translate-y-1/2 translate-z-[80px] transition-transform duration-200 pointer-events-none">
            <h2 className="text-8xl md:text-[10rem] font-racing font-bold text-white leading-[0.8] tracking-tighter mix-blend-overlay opacity-50 select-none">
                FOCUS
            </h2>
            <h2 className="text-8xl md:text-[10rem] font-racing font-bold text-transparent leading-[0.8] tracking-tighter absolute top-0 left-0 select-none"
                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.8)' }}>
                FOCUS
            </h2>
        </div>

        {/* Bottom Left Info */}
        <div className="absolute bottom-10 left-10 md:left-20 translate-z-[60px] transition-transform duration-200 flex flex-col items-start gap-4">
            <div className="bg-[#ccff00] text-black px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                Helmet Spec V4
            </div>
            <div className="max-w-md">
                <p className="text-white text-lg font-light leading-relaxed">
                    Designed for maximum aerodynamic efficiency and impact protection. 
                    <span className="text-white/40"> Custom fitted for high-G environments.</span>
                </p>
            </div>
        </div>

        {/* Bottom Right Interaction Hint */}
        <div className="absolute bottom-10 right-10 translate-z-[50px] transition-transform duration-200">
            <div className={`flex items-center gap-4 transition-all duration-300 ${isHovering ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-50'}`}>
                <span className="font-racing uppercase text-xl">View Details</span>
                <div className="w-10 h-10 rounded-full border border-[#ccff00] flex items-center justify-center bg-[#ccff00]/10 text-[#ccff00]">
                    <ChevronRight className="w-5 h-5" />
                </div>
            </div>
        </div>

        {/* Floating "Glitch" Elements */}
        <div className="absolute top-[20%] right-[30%] translate-z-[100px] pointer-events-none">
             <div className="w-20 h-20 border-l border-t border-[#ccff00]/50 absolute top-0 left-0" />
             <div className="w-20 h-20 border-r border-b border-[#ccff00]/50 absolute bottom-[-10px] right-[-10px]" />
        </div>

        {/* --- CUSTOM CURSOR FOLLOWER FOR THIS SECTION --- */}
        {isHovering && (
             <div 
                className="absolute z-50 w-32 h-32 border border-white/20 rounded-full flex items-center justify-center pointer-events-none mix-blend-difference"
                style={{ 
                    left: '50%', 
                    top: '50%',
                    transform: `translate(${rotation.y * 5}px, ${rotation.x * 5}px) scale(1.5)` 
                }}
             >
                <div className="w-1 h-1 bg-[#ccff00]" />
             </div>
        )}

      </div>
      
      <style>{`
        .perspective-2000 {
            perspective: 2000px;
        }
        .preserve-3d {
            transform-style: preserve-3d;
        }
        .translate-z-\[-50px\] { transform: translateZ(-50px); }
        .translate-z-\[0px\] { transform: translateZ(0px); }
        .translate-z-\[20px\] { transform: translateZ(20px); }
        .translate-z-\[40px\] { transform: translateZ(40px); }
        .translate-z-\[50px\] { transform: translateZ(50px); }
        .translate-z-\[60px\] { transform: translateZ(60px); }
        .translate-z-\[80px\] { transform: translateZ(80px); }
        .translate-z-\[100px\] { transform: translateZ(100px); }
      `}</style>
    </section>
  );
};
