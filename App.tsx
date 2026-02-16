import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Content } from './components/Content';
import { LoadingScreen } from './components/LoadingScreen';

function App() {
  const [loading, setLoading] = useState(true);

  // Handle the completion of the loading sequence
  const handleLoadingComplete = () => {
    setLoading(false);
  };

  return (
    <div className="bg-[#050505] min-h-screen relative text-white selection:bg-[#ccff00] selection:text-black">
      
      {/* Loading Screen 
          NOTE: Place a video named 'loader.mp4' in your 'public/assets/videos/' folder.
      */}
      <LoadingScreen 
        mediaType="video"
        mediaUrl="/assets/videos/loader.mp4" 
        onComplete={handleLoadingComplete}
      />

      {/* Main App Content - Visible underneath the loading curtain */}
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0 fixed inset-0 overflow-hidden' : 'opacity-100 relative'}`}>
        {/* Cinematic Noise Overlay */}
        <div className="noise-bg"></div>
        
        <Navbar />
        
        <main>
          {/* Content handles LandoHero, HorizontalSection, Grid, etc. */}
          <Content />
        </main>
      </div>
    </div>
  );
}

export default App;