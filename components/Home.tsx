import React from 'react';
import { HomeProps } from '../types';
import { Logo } from './Logo';
import { ArrowRight, Play, LayoutGrid, Users } from 'lucide-react';

export const Home: React.FC<HomeProps> = ({ onRestart }) => {
  return (
    <div className="min-h-screen bg-neutral-900 text-white selection:bg-amber-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-white/10 bg-neutral-900/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Logo />
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
            <a href="#" className="hover:text-white transition-colors">Work</a>
            <a href="#" className="hover:text-white transition-colors">Studio</a>
            <a href="#" className="hover:text-white transition-colors">News</a>
            <button 
              onClick={onRestart}
              className="px-4 py-2 text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            >
              Replay Intro
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight mb-8 leading-[1.1]">
              We craft <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-indigo-200">digital</span> experiences.
            </h1>
            <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl leading-relaxed mb-12">
              Welcome to the homepage. This content appears smoothly after the loading sequence completes. We specialize in motion, interaction, and design.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <button className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-neutral-200 transition-all hover:pr-10">
                Start Project
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="flex items-center gap-3 px-8 py-4 rounded-full font-semibold border border-white/20 hover:bg-white/5 transition-colors">
                <Play className="w-4 h-4 fill-current" />
                Showreel
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Grid Content Preview */}
      <section className="border-t border-white/5 bg-neutral-900/50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: LayoutGrid, title: "Interface Design", desc: "Pixel perfect layouts tailored to your brand needs." },
              { icon: Users, title: "User Experience", desc: "Research-backed flows that convert visitors into customers." },
              { icon: Play, title: "Motion Graphics", desc: "Adding life to static interfaces with fluid animations." }
            ].map((item, idx) => (
              <div key={idx} className="p-8 border border-white/5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
                <item.icon className="w-10 h-10 text-neutral-500 mb-6 group-hover:text-amber-300 transition-colors" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};