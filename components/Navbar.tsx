import React from 'react';
import { Menu } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 mix-blend-difference text-white">
      <div className="max-w-[1800px] mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#ccff00] text-black font-racing font-bold text-xl flex items-center justify-center -skew-x-12">
            <span>L4</span>
          </div>
          <span className="font-racing font-bold text-xl tracking-tighter uppercase hidden md:block">
            Norris Concept
          </span>
        </div>

        <div className="hidden md:flex items-center gap-12 font-racing uppercase tracking-widest text-sm font-medium">
          <a href="#" className="hover:text-[#ccff00] transition-colors">Store</a>
          <a href="#" className="hover:text-[#ccff00] transition-colors">Partners</a>
          <a href="#" className="hover:text-[#ccff00] transition-colors">Career</a>
        </div>

        <button className="flex items-center gap-2 font-racing uppercase text-sm tracking-widest group">
          <span className="group-hover:text-[#ccff00] transition-colors">Menu</span>
          <Menu className="w-6 h-6 group-hover:text-[#ccff00] transition-colors" />
        </button>
      </div>
    </nav>
  );
};