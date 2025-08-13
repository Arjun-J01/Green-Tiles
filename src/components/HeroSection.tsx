import React, { useEffect, useRef } from 'react';
import { Play, ArrowRight, Zap, Battery, Leaf } from 'lucide-react';

const HeroSection: React.FC = () => {
  const tileRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 3D Tile Animation
    const tile = tileRef.current;
    if (tile) {
      const handleMouseMove = (e: MouseEvent) => {
        const rect = tile.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
        
        tile.style.transform = `
          perspective(1000px) 
          rotateX(${y * 15}deg) 
          rotateY(${x * 15}deg) 
          translateZ(20px)
        `;
      };

      const handleMouseLeave = () => {
        tile.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      };

      tile.addEventListener('mousemove', handleMouseMove);
      tile.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        tile.removeEventListener('mousemove', handleMouseMove);
        tile.removeEventListener('mouseleave', handleMouseLeave);
      };
    }

    // Particle Animation
    const createParticle = () => {
      if (!particlesRef.current) return;
      
      const particle = document.createElement('div');
      particle.className = 'absolute w-1 h-1 bg-emerald-400 rounded-full opacity-70';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = '100%';
      particle.style.animation = 'float-up 4s linear forwards';
      
      particlesRef.current.appendChild(particle);
      
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 4000);
    };

    const particleInterval = setInterval(createParticle, 200);
    
    return () => {
      clearInterval(particleInterval);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover opacity-20"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 via-gray-900/30 to-gray-900/80" />
      </div>

      {/* Particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="block bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Green Tiles
              </span>
            </h1>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-300 mb-4">
              Power Beneath Every Step
            </h2>
            
            <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl">
              Revolutionary flooring technology that transforms human movement into clean, sustainable energy. 
              Every step you take powers a brighter future.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3 mb-8 justify-center lg:justify-start">
              <span className="flex items-center gap-2 px-4 py-2 bg-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium">
                <Zap className="h-4 w-4" />
                Kinetic Energy
              </span>
              <span className="flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-full text-blue-400 text-sm font-medium">
                <Battery className="h-4 w-4" />
                Energy Storage
              </span>
              <span className="flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-full text-green-400 text-sm font-medium">
                <Leaf className="h-4 w-4" />
                Zero Emissions
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="group bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/25 flex items-center justify-center gap-3">
                Explore Technology
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              <button className="group bg-transparent border-2 border-emerald-400/50 hover:border-emerald-400 hover:bg-emerald-400/10 text-emerald-400 px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-3">
                <Play className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* 3D Tile Model */}
          <div className="flex justify-center lg:justify-end">
            <div 
              ref={tileRef}
              className="relative w-80 h-80 cursor-pointer transition-transform duration-300"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Main Tile */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 rounded-xl shadow-2xl">
                {/* Surface Pattern */}
                <div className="absolute inset-4 grid grid-cols-4 gap-2">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div
                      key={i}
                      className="bg-white/20 rounded-sm animate-pulse"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
                
                {/* Energy Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/50 to-blue-500/50 rounded-xl blur-xl animate-pulse" />
                
                {/* Energy Lines */}
                <div className="absolute inset-0 overflow-hidden rounded-xl">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
                      style={{
                        top: `${30 + i * 20}%`,
                        left: '-100%',
                        right: '-100%',
                        animation: `slide-right 2s infinite ${i * 0.5}s`
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Side Shadow */}
              <div 
                className="absolute inset-0 bg-gray-800/50 rounded-xl transform translate-x-2 translate-y-2 -z-10"
                style={{ transform: 'translateX(8px) translateY(8px) translateZ(-20px)' }}
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-emerald-400 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-up {
          from {
            transform: translateY(0);
            opacity: 0.7;
          }
          to {
            transform: translateY(-100vh);
            opacity: 0;
          }
        }

        @keyframes slide-right {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(100%);
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;