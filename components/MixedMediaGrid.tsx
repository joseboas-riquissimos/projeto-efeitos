import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Quote, AlertCircle } from 'lucide-react';

// --- SUB-COMPONENTS ---

// 1. SMART VIDEO (Local HTML5 Playback)
interface SmartVideoProps {
  id: string;
  src: string;       // Local path, e.g., "/assets/videos/race.mp4"
  poster: string;    // Local path, e.g., "/assets/images/poster.jpg"
  activeVideoId: string | null;
  setActiveVideoId: (id: string | null) => void;
  className?: string;
  title?: string;
}

const SmartVideo = ({ id, src, poster, activeVideoId, setActiveVideoId, className = "", title = "Feed" }: SmartVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isPlaying = activeVideoId === id;
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!videoRef.current) return;
    
    if (isPlaying) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            // Automatic playback started!
            if (videoRef.current) videoRef.current.muted = false;
          })
          .catch((error) => {
            // Auto-play was prevented
            console.warn("Video playback prevented:", error);
            setActiveVideoId(null);
          });
      }
    } else {
      videoRef.current.pause();
      if (videoRef.current) videoRef.current.muted = true;
    }
  }, [isPlaying, setActiveVideoId]);

  const togglePlay = () => {
    if (isPlaying) {
      setActiveVideoId(null);
    } else {
      setHasError(false); // Reset error state on retry
      setActiveVideoId(id);
    }
  };

  return (
    <div 
      className={`relative group overflow-hidden bg-[#111] border border-white/10 transition-all duration-500 ${className} ${isPlaying ? 'border-white/50 shadow-[0_0_30px_rgba(204,255,0,0.1)]' : 'hover:border-white/30'}`}
    >
      {/* HTML5 Video Element for Local Files */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        loop
        playsInline
        className={`w-full h-full object-cover transition-opacity duration-500 ${isPlaying ? 'opacity-100' : 'opacity-60 group-hover:opacity-80'}`}
        onError={() => setHasError(true)}
      />
      
      {/* Error State Display */}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-20 text-white/50">
          <AlertCircle className="w-8 h-8 mb-2 text-red-500" />
          <span className="text-xs font-mono uppercase">Media Offline</span>
          <span className="text-[8px] font-mono mt-1 text-white/30">{src}</span>
        </div>
      )}

      {/* Play Button Overlay */}
      <div 
        onClick={togglePlay}
        className={`absolute inset-0 flex items-center justify-center cursor-pointer z-10 transition-opacity duration-300 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}
      >
        <div className={`w-20 h-20 rounded-full border border-white/30 bg-black/40 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${isPlaying ? 'scale-90 hover:scale-100' : 'group-hover:scale-110 group-hover:bg-[#ccff00] group-hover:border-[#ccff00]'}`}>
           {isPlaying ? (
             <Pause className="w-8 h-8 text-white fill-white" />
           ) : (
             <Play className="w-8 h-8 text-white fill-white ml-1 group-hover:text-black group-hover:fill-black transition-colors" />
           )}
        </div>
      </div>

      {/* Label */}
      <div className="absolute top-4 left-4 font-mono text-[10px] uppercase text-[#ccff00] tracking-widest bg-black/50 px-2 py-1 backdrop-blur-md border border-white/10 z-20 pointer-events-none">
        {title}
      </div>
    </div>
  );
};

// 2. HOVER CAROUSEL
const HoverCarousel = ({ images, className = "", label = "Gallery" }: { images: string[], className?: string, label?: string }) => {
  const [index, setIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (!isHovering) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 1200); 
    return () => clearInterval(interval);
  }, [isHovering, images.length]);

  return (
    <div 
      className={`relative overflow-hidden border border-white/10 bg-[#0a0a0a] transition-all duration-500 ${className} group`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        setIndex(0);
      }}
    >
      {images.map((img, i) => (
        <div 
          key={i}
          className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
        >
          <img src={img} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
        </div>
      ))}
      
      <div className="absolute bottom-4 left-4 flex gap-1 z-10">
        {images.map((_, i) => (
          <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-[#ccff00]' : 'w-2 bg-white/30'}`} />
        ))}
      </div>

      <div className="absolute top-4 right-4 font-mono text-[9px] text-white/70 uppercase tracking-widest border border-white/20 px-2 py-1 rounded-full bg-black/40 backdrop-blur-sm">
         {label}
      </div>
    </div>
  );
};

// 3. POLAROID TESTIMONIAL
const PolaroidTestimonial = ({ text, author, role, image }: { text: string, author: string, role: string, image: string }) => {
  return (
    <div className="group relative h-full w-full bg-[#0f0f0f] border border-white/10 p-8 flex flex-col items-center justify-center text-center overflow-hidden transition-all duration-500 hover:border-[#ccff00]/30">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ccff00_1px,transparent_1px)] [background-size:16px_16px]" />
      <Quote className="w-10 h-10 text-[#ccff00]/50 mb-6 transition-all duration-500 group-hover:-translate-y-2 group-hover:text-[#ccff00]" />
      <div className="relative z-10">
        <p className="font-racing text-2xl md:text-3xl text-white leading-tight mb-8">"{text}"</p>
        <div className="flex items-center justify-center gap-4">
           <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20">
              <img src={image} alt={author} className="w-full h-full object-cover" />
           </div>
           <div className="text-left">
              <div className="font-racing uppercase tracking-wider text-sm text-white">{author}</div>
              <div className="font-mono text-[10px] text-[#ccff00]">{role}</div>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN GRID COMPONENT ---

export const MixedMediaGrid = () => {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  /**
   * CONFIGURAÇÃO DE ARQUIVOS LOCAIS
   * Certifique-se de que os arquivos existam na pasta 'public/assets/...'
   */
  
  // Caminhos das Imagens
  const imgF1Car = "/assets/images/car_launch.jpg";
  const imgHelmet = "/assets/images/helmet_detail.jpg";
  const imgGarage = "/assets/images/garage_team.jpg";
  const imgWheel = "/assets/images/wheel_tech.jpg";
  const imgCrowd = "/assets/images/fans_crowd.jpg";
  const imgProfile = "/assets/images/lando_profile.jpg";
  
  // Caminhos dos Vídeos (MP4)
  const vidLaunch = "/assets/videos/launch_cinematic.mp4";
  const vidPitstop = "/assets/videos/pitstop_raw.mp4";
  const vidOnboard = "/assets/videos/onboard_highlight.mp4";

  // Fallback (Imagens do Unsplash caso não tenha os arquivos locais ainda)
  // Use isso apenas para teste se não tiver baixado os arquivos
  const unsplashFallback = "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800";

  return (
    <section className="relative w-full bg-[#050505] py-32 px-4 md:px-10 border-t border-white/10">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12 flex items-end justify-between border-b border-white/10 pb-6">
         <h3 className="font-racing text-5xl md:text-7xl text-white uppercase tracking-tighter leading-none">
            Media <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ccff00] to-white">Hub</span>
         </h3>
         <div className="flex items-center gap-2 text-[#ccff00] font-mono text-xs animate-pulse">
            <div className="w-2 h-2 rounded-full bg-[#ccff00]" />
            LOCAL FEED
         </div>
      </div>

      {/* Grid Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 h-auto md:h-[1200px]">
        
        {/* 1. LARGE VIDEO (MCL38 Reveal / Cinematic) */}
        <div className="md:col-span-2 md:row-span-2">
           <SmartVideo 
             id="v1"
             src={vidLaunch}
             poster={imgF1Car} // Use uma imagem local ou fallback
             title="Cinematic Launch"
             activeVideoId={activeVideoId}
             setActiveVideoId={setActiveVideoId}
             className="h-full w-full"
           />
        </div>

        {/* 2. QUOTE 1 */}
        <div className="md:col-span-1 md:row-span-1">
           <PolaroidTestimonial 
             text="We don't chase records. We chase perfection."
             author="Andrea Stella"
             role="Team Principal"
             image={imgProfile}
           />
        </div>

        {/* 3. SQUARE CAROUSEL (Tech Details) */}
        <div className="md:col-span-1 md:row-span-1">
           <HoverCarousel 
             label="Tech Specs"
             className="h-full w-full"
             images={[imgWheel, imgGarage, imgHelmet]}
           />
        </div>

        {/* 4. VERTICAL VIDEO (Short / Pitstop) */}
        <div className="md:col-span-1 md:row-span-2">
           <SmartVideo 
             id="v2"
             src={vidPitstop}
             poster={unsplashFallback} // Fallback se não tiver poster local
             title="Pit Lane Cam"
             activeVideoId={activeVideoId}
             setActiveVideoId={setActiveVideoId}
             className="h-full w-full"
           />
        </div>

        {/* 5. WIDE CAROUSEL (Atmosphere) */}
        <div className="md:col-span-1 md:row-span-1">
            <HoverCarousel 
             label="Atmosphere"
             className="h-full w-full"
             images={[imgCrowd, imgGarage]}
           />
        </div>

        {/* 6. BIG QUOTE */}
        <div className="md:col-span-2 md:row-span-1">
           <PolaroidTestimonial 
             text="The car is an extension of my body. The data is my heartbeat."
             author="Lando Norris"
             role="Driver #4"
             image={imgHelmet}
           />
        </div>

        {/* 7. WIDE BOTTOM CAROUSEL (Garage) */}
        <div className="md:col-span-2 md:row-span-1">
           <HoverCarousel 
             label="Garage Access"
             className="h-full w-full"
             images={[imgGarage, imgF1Car, imgWheel]}
           />
        </div>

         {/* 8. SMALL VIDEO (Onboard/Highlights) */}
         <div className="md:col-span-2 md:row-span-1">
           <SmartVideo 
             id="v3"
             src={vidOnboard}
             poster={imgF1Car}
             title="Highlights 2024"
             activeVideoId={activeVideoId}
             setActiveVideoId={setActiveVideoId}
             className="h-full w-full"
           />
        </div>

      </div>
    </section>
  );
};