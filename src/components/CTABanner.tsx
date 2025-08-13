import React, { useRef, useEffect } from 'react';
import { ArrowRight, Zap, Users, Globe } from 'lucide-react';

const CTABanner: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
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
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-950 to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        
        {/* Energy Waves */}
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
            style={{
              top: `${30 + i * 20}%`,
              left: '-100%',
              right: '-100%',
              animation: `slide-right ${3 + i}s infinite ${i * 0.5}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA */}
        <div className="text-center mb-16 animate-on-scroll opacity-0 transform translate-y-8 transition-all duration-1000">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Power the Future
          </h2>
          <p className="text-2xl text-gray-300 mb-4 font-light">
            Be part of the energy revolution.
          </p>
          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Join thousands of forward-thinking organizations and individuals who are transforming everyday movement into sustainable energy.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/25 flex items-center justify-center gap-4">
              Get Involved
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button className="group bg-transparent border-2 border-emerald-400/50 hover:border-emerald-400 hover:bg-emerald-400/10 text-emerald-400 px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center gap-4">
              Schedule Demo
              <Zap className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Visual Elements */}
        <div className="animate-on-scroll opacity-0 transform translate-y-8 transition-all duration-1000 delay-300">
          <div className="relative bg-gradient-to-r from-gray-800/50 via-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-12 overflow-hidden">
            {/* Glowing Path Animation */}
            <div className="absolute inset-0 opacity-30">
              <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 animate-pulse" />
              
              {/* Footstep Markers */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-emerald-400/50 animate-ping"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
            </div>

            <div className="relative z-10 text-center">
              <h3 className="text-3xl font-bold text-white mb-8">
                Let's power the world together
              </h3>
              
              {/* Benefits Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="flex flex-col items-center gap-4">
                  <div className="p-4 bg-emerald-500/20 rounded-full text-emerald-400">
                    <Zap className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Clean Energy</h4>
                    <p className="text-gray-400 text-sm">Generate power from every step</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-center gap-4">
                  <div className="p-4 bg-blue-500/20 rounded-full text-blue-400">
                    <Users className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Community Impact</h4>
                    <p className="text-gray-400 text-sm">Connect people through shared energy</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-center gap-4">
                  <div className="p-4 bg-purple-500/20 rounded-full text-purple-400">
                    <Globe className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Global Reach</h4>
                    <p className="text-gray-400 text-sm">Scalable worldwide implementation</p>
                  </div>
                </div>
              </div>

              <p className="text-gray-300 text-lg font-medium">
                Ready to step into the future of sustainable energy?
              </p>
            </div>
          </div>
        </div>

        {/* Partnership Section */}
        <div className="mt-16 text-center animate-on-scroll opacity-0 transform translate-y-8 transition-all duration-1000 delay-500">
          <p className="text-gray-400 mb-8">Trusted by leading organizations worldwide</p>
          
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {/* Placeholder for partner logos - using text representations */}
            {[
              'Global Airport Authority',
              'Metro Transit Systems',
              'University Consortium',
              'Green Building Council',
              'Smart Cities Initiative'
            ].map((partner, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-gray-800/30 border border-gray-700/30 rounded-lg text-gray-400 text-sm font-medium hover:bg-gray-800/50 transition-all duration-300"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: grid-move 20s linear infinite;
        }

        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }

        @keyframes slide-right {
          from { transform: translateX(-100%); }
          to { transform: translateX(100%); }
        }

        .animate-fade-up {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
};

export default CTABanner;