import React from 'react';
import { Sparkles } from 'lucide-react';

interface LogoProps {
  src?: string;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ src, className = "" }) => {
  if (src) {
    return <img src={src} alt="Brand Logo" className={`h-16 w-auto object-contain ${className}`} />;
  }

  return (
    <div className={`flex items-center gap-2 text-white ${className}`}>
      <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/20">
        <Sparkles className="w-8 h-8 text-amber-300" />
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold tracking-tighter font-serif leading-none">LUMINA</span>
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/70">Creative Studio</span>
      </div>
    </div>
  );
};