import React, { useState } from 'react';
import { Scan, Disc, Cpu, Shield, Wind } from 'lucide-react';

export const HelmetInteractive = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [rotation, setRotation] = useState(0);

  // Asset Configuration
  const helmetImg = "https://images.unsplash.com/photo-1622185135505-2d795043dfeb?q=80&w=800&auto=format&fit=crop"; 
  const driverFace = "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=800&auto=format&fit=crop";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    
    // Calculate percentage from center (-0.5 to 0.5)
    const pct = (x / width) - 0.5;
    
    // Limit rotation to 35 degrees each side (Total range 70 degrees)
    const angle = pct * 70; 
    
    setRotation(angle);
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setRotation(0); // Reset to center
  };

  return (
    <section className="relative w-full py-32 flex flex-col items-center justify-center overflow-hidden bg-[#050505]">
      
      {/* Background Tech Grids */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(204,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(204,255,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px] opacity-30" />
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#ccff00]/20 to-transparent" />
      
      {/* Header for this section */}
      <div className="relative z-10 mb-20 text-center">
        <div className="flex items-center justify-center gap-2 text-[#ccff00] mb-2">
          <Scan className="w-5 h-5 animate-pulse" />
          <span className="font-mono text-xs tracking-widest uppercase">Tech Specification</span>
        </div>
        <h2 className="font-racing text-5xl md:text-6xl text-white uppercase tracking-tighter">
          Exploded <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#ccff00] to-transparent">View</span>
        </h2>
      </div>

      {/* 3D SCENE CONTAINER */}
      <div 
        className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px] perspective-1000 cursor-crosshair"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        
        {/* ROTATING WRAPPER */}
        {/* Handles the mouse-driven rotation */}
        <div 
          className="relative w-full h-full preserve-3d"
          style={{
            transform: `rotateY(${rotation}deg) ${isHovering ? 'scale(1.1)' : 'scale(1)'}`,
            transition: isHovering ? 'transform 0.1s cubic-bezier(0.215, 0.61, 0.355, 1)' : 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)'
          }}
        >

          {/* --- LAYER 1: BACK (The Driver/Interior) --- */}
          {/* Moves backwards on hover */}
          <div 
            className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ 
              transform: isHovering ? 'translateZ(-100px) rotateY(-5deg)' : 'translateZ(0px)' 
            }}
          >
            <div className="w-[80%] h-[80%] relative bg-neutral-900 border border-white/10 overflow-hidden rounded-2xl shadow-2xl">
              <img src={driverFace} className="w-full h-full object-cover opacity-50 grayscale mix-blend-luminosity" />
              <div className="absolute inset-0 bg-[#ccff00]/10 mix-blend-overlay" />
              
              {/* Internal HUD */}
              <div className="absolute top-4 left-4 font-mono text-[10px] text-[#ccff00]">
                <div>BIOMETRICS_ACTIVE</div>
                <div className="mt-1">O2_LEVEL: 98%</div>
              </div>
            </div>
            
            {/* Connecting Line (Only visible on hover) */}
            <div className={`absolute top-1/2 right-0 w-[100px] h-[1px] bg-[#ccff00]/50 origin-left transition-all duration-500 ${isHovering ? 'opacity-100 scale-x-100 translate-x-[50%]' : 'opacity-0 scale-x-0'}`} />
            <div className={`absolute top-1/2 right-[-110px] text-xs font-mono text-[#ccff00] transition-opacity duration-500 ${isHovering ? 'opacity-100 delay-100' : 'opacity-0'}`}>
              DRIVER_CORE
            </div>
          </div>


          {/* --- LAYER 2: MIDDLE (The Helmet Shell) --- */}
          {/* Stays in place relative to Z, but rotates with parent */}
          <div 
            className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ 
              transform: 'translateZ(0px)' 
            }}
          >
            <div className="w-full h-full relative">
               <img src={helmetImg} className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(204,255,0,0.2)]" />
            </div>
          </div>


          {/* --- LAYER 3: FRONT (Visor / HUD / Aero) --- */}
          {/* Moves forward on hover */}
          <div 
            className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{ 
              transform: isHovering ? 'translateZ(120px) rotateY(5deg)' : 'translateZ(0px)' 
            }}
          >
            {/* Digital HUD Overlay that floats off the helmet */}
            <div className={`w-full h-full border border-[#ccff00]/30 rounded-3xl bg-[#ccff00]/5 backdrop-blur-[2px] transition-opacity duration-300 flex flex-col justify-between p-6 ${isHovering ? 'opacity-100' : 'opacity-0'}`}>
                
                <div className="flex justify-between items-start">
                    <Scan className="w-8 h-8 text-[#ccff00]" />
                    <div className="text-right font-mono text-[10px] text-white">
                        <div>AERO_COEFF: 0.42</div>
                        <div>IMPACT_RATING: 10/10</div>
                    </div>
                </div>

                <div className="flex justify-center items-center">
                    <div className="w-20 h-20 rounded-full border border-[#ccff00] flex items-center justify-center animate-spin-slow-reverse">
                        <Disc className="w-16 h-16 text-[#ccff00]/50" />
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                    <div className="bg-black/50 p-2 rounded border border-white/10 text-center">
                        <Wind className="w-4 h-4 text-[#ccff00] mx-auto mb-1" />
                        <span className="text-[8px] uppercase block text-white/70">Flow</span>
                    </div>
                    <div className="bg-black/50 p-2 rounded border border-white/10 text-center">
                        <Shield className="w-4 h-4 text-[#ccff00] mx-auto mb-1" />
                        <span className="text-[8px] uppercase block text-white/70">Kevlar</span>
                    </div>
                    <div className="bg-black/50 p-2 rounded border border-white/10 text-center">
                        <Cpu className="w-4 h-4 text-[#ccff00] mx-auto mb-1" />
                        <span className="text-[8px] uppercase block text-white/70">Comms</span>
                    </div>
                </div>
            </div>

            {/* Connecting Line */}
            <div className={`absolute bottom-[20%] left-0 w-[100px] h-[1px] bg-[#ccff00]/50 origin-right transition-all duration-500 ${isHovering ? 'opacity-100 scale-x-100 translate-x-[-50%]' : 'opacity-0 scale-x-0'}`} />
            <div className={`absolute bottom-[20%] left-[-140px] text-xs font-mono text-[#ccff00] transition-opacity duration-500 ${isHovering ? 'opacity-100 delay-100' : 'opacity-0'}`}>
              VISOR_HUD_V2
            </div>

          </div>

        </div>

        {/* Floor Shadow */}
        <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 w-[200px] h-[20px] bg-[#ccff00] blur-[40px] rounded-[100%] opacity-20 transition-all duration-500"
             style={{ width: isHovering ? '300px' : '150px', opacity: isHovering ? 0.4 : 0.2 }}
        />
        
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        
        .animate-spin-slow-reverse {
            animation: spin-reverse 8s linear infinite;
        }
        
        @keyframes spin-reverse {
            0% { transform: rotate(360deg); }
            100% { transform: rotate(0deg); }
        }
      `}</style>
    </section>
  );
};