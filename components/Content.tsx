import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { HelmetShowcase } from './HelmetShowcase';
import { HelmetInteractive } from './HelmetInteractive';
import { Hero } from './Hero';
import { HorizontalAbout } from './HorizontalAbout';
import { MixedMediaGrid } from './MixedMediaGrid';

const FadeIn = ({ children, delay = 0 }: { children?: React.ReactNode, delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className="reveal-on-scroll"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export const Content = () => {
  return (
    <>
      {/* 1. LIMITLESS HERO (Sticky Layer) */}
      {/* This sits "behind" the content and stays fixed as the rest scrolls over it */}
      <Hero />

      {/* 2. SCROLLING CONTENT (Curtain Layer) */}
      <div className="relative z-10 bg-[#050505] min-h-screen text-white border-t border-white/10 shadow-[0_-50px_100px_rgba(0,0,0,1)]">
        
        {/* Horizontal Scroll Section */}
        <HorizontalAbout />

        {/* Mixed Media Grid */}
        <MixedMediaGrid />

        <div className="max-w-[1600px] mx-auto px-6 py-24 md:py-32">
          
          {/* Intro Text */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32 items-end">
            <FadeIn>
              <h3 className="font-racing text-6xl md:text-8xl uppercase leading-[0.85] tracking-tight">
                Pushing <br />
                <span className="outline-text text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] to-transparent bg-[length:200%_100%] hover:bg-[100%_0] transition-all duration-500" style={{WebkitTextStroke: '1px #ccff00'}}>Limits.</span>
              </h3>
            </FadeIn>
            
            <FadeIn delay={200}>
              <div className="flex flex-col gap-8">
                <div className="w-full h-[1px] bg-white/20" />
                <p className="text-xl md:text-2xl text-neutral-400 leading-relaxed font-light">
                  Precision engineering meets digital artistry. We break down the barriers between the driver and the fan, delivering telemetry-driven experiences in real-time.
                </p>
                <button className="self-start flex items-center gap-3 px-8 py-3 bg-[#ccff00] text-black font-racing uppercase tracking-wider text-sm font-bold hover:bg-white transition-colors skew-x-[-12deg]">
                  <span className="skew-x-[12deg]">Full Bio</span>
                  <ArrowUpRight className="w-4 h-4 skew-x-[12deg]" />
                </button>
              </div>
            </FadeIn>
          </div>

          {/* 3D Helmet Card Section */}
          <FadeIn>
            <div className="mb-20">
              <div className="flex items-center gap-4 mb-8">
                  <div className="h-[1px] w-12 bg-[#ccff00]" />
                  <span className="font-mono text-sm text-neutral-400 uppercase tracking-widest">Aesthetic View</span>
              </div>
              <HelmetShowcase />
            </div>
          </FadeIn>

          {/* 3D Interactive Section */}
          <FadeIn delay={200}>
              <div className="mb-40 border-t border-white/10 pt-20">
                <HelmetInteractive />
              </div>
          </FadeIn>

          {/* Expanding Gallery */}
          <div className="mb-40">
            <FadeIn>
              <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-4">
                <h4 className="font-racing text-3xl uppercase">Featured Collections</h4>
                <span className="font-mono text-[#ccff00] text-sm">03 ITEMS</span>
              </div>
            </FadeIn>

            <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[600px]">
              {[
                  { 
                    id: '01', 
                    title: 'Grand Prix', 
                    subtitle: '2024 Season',
                    img: 'https://images.unsplash.com/photo-1534068590799-09895a701e3e?q=80&w=2000&auto=format&fit=crop' 
                  },
                  { 
                    id: '02', 
                    title: 'Merchandise', 
                    subtitle: 'Official Gear',
                    img: 'https://images.unsplash.com/photo-1552066344-2464c1135c32?q=80&w=2000&auto=format&fit=crop' 
                  },
                  { 
                    id: '03', 
                    title: 'Behind Scenes', 
                    subtitle: 'The Garage',
                    img: 'https://images.unsplash.com/photo-1580273916550-e323be2f815e?q=80&w=2000&auto=format&fit=crop' 
                  }
              ].map((item, index) => (
                <div 
                    key={item.id}
                    className="group relative flex-1 lg:hover:flex-[2] transition-[flex] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden rounded-xl border border-white/10 min-h-[300px]"
                >
                    {/* Background Image */}
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    {/* Content */}
                    <div className="absolute inset-0 p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                          <span className="font-racing text-4xl text-white/20 group-hover:text-[#ccff00] transition-colors duration-500">{item.id}</span>
                          <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-y-4 group-hover:translate-y-0 transition-all duration-500 bg-white/10 backdrop-blur-sm">
                              <ChevronRight className="w-5 h-5 text-white" />
                          </div>
                      </div>

                      <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <span className="text-[#ccff00] text-xs font-mono tracking-widest uppercase mb-2 block opacity-0 group-hover:opacity-100 transition-opacity delay-100">{item.subtitle}</span>
                          <h3 className="font-racing text-4xl lg:text-5xl uppercase leading-none">{item.title}</h3>
                      </div>
                    </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <FadeIn>
              <div className="relative border-t border-white/10 pt-20 flex flex-col items-center text-center">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-gradient-to-b from-white/20 to-transparent" />
                  
                  <h2 className="font-racing text-[12vw] leading-none text-[#111] hover:text-[#ccff00] transition-colors duration-700 select-none cursor-pointer">
                      NORRIS
                  </h2>
                  
                  <div className="flex gap-8 mt-12 font-racing uppercase tracking-widest text-sm text-neutral-500">
                      <a href="#" className="hover:text-white transition-colors">Instagram</a>
                      <a href="#" className="hover:text-white transition-colors">Twitter</a>
                      <a href="#" className="hover:text-white transition-colors">Youtube</a>
                  </div>
                  <span className="mt-8 font-mono text-xs text-neutral-700">© 2024 L4 RACING CONCEPT</span>
              </div>
          </FadeIn>

        </div>
      </div>
    </>
  );
};