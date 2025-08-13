import React, { useEffect, useRef } from 'react';
import { AlertTriangle, Zap, TrendingUp, Leaf } from 'lucide-react';

const ProblemSolution: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-950 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-red-400 via-orange-400 to-emerald-400 bg-clip-text text-transparent">
            The Problem & Our Solution
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Millions of people walk through public spaces daily, generating massive amounts of untapped kinetic energy. 
            Green Tiles transforms this wasted potential into clean, renewable power.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Problem Side */}
          <div className="animate-on-scroll opacity-0 transform translate-x-[-50px] transition-all duration-1000">
            <div className="relative group">
              {/* Video Container */}
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <video
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source src="https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 via-transparent to-transparent" />
                
                {/* Problem Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-3 mb-3">
                    <AlertTriangle className="h-8 w-8 text-red-400" />
                    <h3 className="text-2xl font-bold text-white">Wasted Energy</h3>
                  </div>
                  <p className="text-gray-200">
                    Billions of footsteps generate kinetic energy that simply dissipates as heat, 
                    representing a massive untapped renewable resource.
                  </p>
                </div>
              </div>

              {/* Problem Statistics */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-red-400 mb-1">24B+</div>
                  <div className="text-sm text-gray-400">Daily Footsteps Wasted</div>
                </div>
                <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-orange-400 mb-1">∞</div>
                  <div className="text-sm text-gray-400">Renewable Potential Lost</div>
                </div>
              </div>
            </div>
          </div>

          {/* Solution Side */}
          <div className="animate-on-scroll opacity-0 transform translate-x-[50px] transition-all duration-1000 delay-300">
            <div className="relative group">
              {/* Solution Visualization */}
              <div className="relative bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-2xl p-8 border border-emerald-500/20 shadow-2xl overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <Zap className="h-8 w-8 text-emerald-400" />
                    <h3 className="text-2xl font-bold text-white">Green Tiles Solution</h3>
                  </div>

                  {/* Energy Flow Animation */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 group-hover:translate-x-2 transition-transform duration-500">
                      <div className="w-4 h-4 bg-emerald-400 rounded-full animate-pulse" />
                      <span className="text-gray-300">Step Detection</span>
                      <div className="flex-1 h-px bg-gradient-to-r from-emerald-400 to-transparent" />
                    </div>
                    
                    <div className="flex items-center gap-4 group-hover:translate-x-2 transition-transform duration-500 delay-100">
                      <div className="w-4 h-4 bg-blue-400 rounded-full animate-pulse" />
                      <span className="text-gray-300">Energy Capture</span>
                      <div className="flex-1 h-px bg-gradient-to-r from-blue-400 to-transparent" />
                    </div>
                    
                    <div className="flex items-center gap-4 group-hover:translate-x-2 transition-transform duration-500 delay-200">
                      <div className="w-4 h-4 bg-purple-400 rounded-full animate-pulse" />
                      <span className="text-gray-300">Power Generation</span>
                      <div className="flex-1 h-px bg-gradient-to-r from-purple-400 to-transparent" />
                    </div>
                  </div>
                </div>

                {/* Animated Background */}
                <div className="absolute inset-0 opacity-30">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-emerald-400 rounded-full animate-float"
                      style={{
                        left: Math.random() * 100 + '%',
                        top: Math.random() * 100 + '%',
                        animationDelay: Math.random() * 4 + 's',
                        animationDuration: (2 + Math.random() * 2) + 's'
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Solution Benefits */}
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-center group hover:bg-emerald-500/20 transition-colors duration-300">
                  <TrendingUp className="h-6 w-6 text-emerald-400 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-sm font-medium text-emerald-400">Efficient</div>
                </div>
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 text-center group hover:bg-blue-500/20 transition-colors duration-300">
                  <Zap className="h-6 w-6 text-blue-400 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-sm font-medium text-blue-400">Scalable</div>
                </div>
                <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-center group hover:bg-green-500/20 transition-colors duration-300">
                  <Leaf className="h-6 w-6 text-green-400 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-sm font-medium text-green-400">Clean</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }

        .animate-fade-in {
          opacity: 1 !important;
          transform: translateX(0) !important;
        }

        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ProblemSolution;