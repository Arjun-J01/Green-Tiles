import React, { useState, useEffect, useRef } from 'react';
import { Layers, Zap, Battery, Lightbulb, MousePointer } from 'lucide-react';

interface TileComponent {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: React.ReactNode;
  position: { x: number; y: number; z: number };
}

const HowItWorks: React.FC = () => {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [isExploded, setIsExploded] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const tileComponents: TileComponent[] = [
    {
      id: 'surface',
      name: 'Walking Surface',
      description: 'Durable, slip-resistant surface designed for high foot traffic',
      color: 'from-gray-400 to-gray-600',
      icon: <Layers className="h-5 w-5" />,
      position: { x: 0, y: 0, z: 0 }
    },
    {
      id: 'sensor',
      name: 'Pressure Sensors',
      description: 'Advanced sensors detect weight and movement patterns',
      color: 'from-blue-400 to-blue-600',
      icon: <MousePointer className="h-5 w-5" />,
      position: { x: 0, y: 20, z: 0 }
    },
    {
      id: 'generator',
      name: 'Kinetic Generator',
      description: 'Converts mechanical energy from footsteps into electricity',
      color: 'from-emerald-400 to-emerald-600',
      icon: <Zap className="h-5 w-5" />,
      position: { x: 0, y: 40, z: 0 }
    },
    {
      id: 'battery',
      name: 'Energy Storage',
      description: 'High-capacity battery system stores generated power',
      color: 'from-yellow-400 to-orange-600',
      icon: <Battery className="h-5 w-5" />,
      position: { x: 0, y: 60, z: 0 }
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsExploded(true), 500);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-900 to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
            How Green Tiles Work
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Our revolutionary technology transforms every footstep into clean energy through advanced kinetic conversion.
          </p>
          <button
            onClick={() => setIsExploded(!isExploded)}
            className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            {isExploded ? 'Assemble View' : 'Exploded View'}
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Interactive 3D Model */}
          <div className="relative">
            <div className="bg-gray-800/50 rounded-2xl p-8 backdrop-blur-sm border border-gray-700/50">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">Interactive Tile Model</h3>
              
              {/* 3D Tile Container */}
              <div className="relative h-96 flex items-center justify-center perspective-1000">
                {tileComponents.map((component, index) => {
                  const isSelected = selectedComponent === component.id;
                  const explodedY = isExploded ? component.position.y * 3 : 0;
                  
                  return (
                    <div
                      key={component.id}
                      className={`absolute w-64 h-16 cursor-pointer transition-all duration-700 ease-out transform-gpu ${
                        isSelected ? 'scale-105 z-20' : 'z-10'
                      }`}
                      style={{
                        transform: `translateY(${explodedY}px) translateZ(${isSelected ? '20px' : '0px'})`,
                        transformStyle: 'preserve-3d'
                      }}
                      onClick={() => setSelectedComponent(selectedComponent === component.id ? null : component.id)}
                      onMouseEnter={() => {
                        if (!selectedComponent) setSelectedComponent(component.id);
                      }}
                    >
                      {/* Component Layer */}
                      <div className={`
                        w-full h-full rounded-xl bg-gradient-to-r ${component.color} 
                        shadow-xl border border-white/20 flex items-center justify-center
                        ${isSelected ? 'ring-4 ring-emerald-400/50 shadow-emerald-400/25' : ''}
                        hover:shadow-2xl transition-all duration-300
                      `}>
                        <div className="flex items-center gap-3 text-white">
                          {component.icon}
                          <span className="font-semibold">{component.name}</span>
                        </div>

                        {/* Energy Flow Lines */}
                        {index < tileComponents.length - 1 && !isExploded && (
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2">
                            <div className="w-px h-8 bg-gradient-to-b from-emerald-400 to-transparent animate-pulse" />
                          </div>
                        )}
                      </div>

                      {/* Glow Effect */}
                      <div className={`
                        absolute inset-0 rounded-xl bg-gradient-to-r ${component.color} 
                        blur-xl opacity-30 -z-10 transition-opacity duration-300
                        ${isSelected ? 'opacity-60' : ''}
                      `} />
                    </div>
                  );
                })}
              </div>

              {/* Component Details */}
              {selectedComponent && (
                <div className="mt-8 p-6 bg-gray-900/80 rounded-xl border border-gray-700/50 backdrop-blur-sm">
                  {(() => {
                    const component = tileComponents.find(c => c.id === selectedComponent);
                    return component ? (
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg bg-gradient-to-r ${component.color} text-white`}>
                          {component.icon}
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-white mb-2">{component.name}</h4>
                          <p className="text-gray-400">{component.description}</p>
                        </div>
                      </div>
                    ) : null;
                  })()}
                </div>
              )}
            </div>
          </div>

          {/* Step-by-Step Process */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-8">Energy Generation Process</h3>
            
            {[
              {
                step: '01',
                title: 'Pressure Detection',
                description: 'Advanced sensors detect when someone steps on the tile, measuring weight distribution and impact force.',
                icon: <MousePointer className="h-6 w-6" />,
                color: 'blue'
              },
              {
                step: '02',
                title: 'Kinetic Conversion',
                description: 'The mechanical energy from the footstep is captured and converted into electrical energy through our proprietary generator.',
                icon: <Zap className="h-6 w-6" />,
                color: 'emerald'
              },
              {
                step: '03',
                title: 'Energy Storage',
                description: 'Generated electricity is immediately stored in high-efficiency batteries for consistent power delivery.',
                icon: <Battery className="h-6 w-6" />,
                color: 'yellow'
              },
              {
                step: '04',
                title: 'Power Distribution',
                description: 'Stored energy powers LED lighting, sensors, or feeds back into the electrical grid for broader use.',
                icon: <Lightbulb className="h-6 w-6" />,
                color: 'purple'
              }
            ].map((process, index) => (
              <div 
                key={index}
                className="flex gap-6 p-6 bg-gray-800/30 rounded-xl border border-gray-700/30 hover:bg-gray-800/50 transition-all duration-300 group"
              >
                <div className={`
                  flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold
                  bg-gradient-to-r from-${process.color}-400 to-${process.color}-600 text-white
                  group-hover:scale-110 transition-transform duration-300
                `}>
                  {process.step}
                </div>
                
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-lg bg-${process.color}-500/20 text-${process.color}-400`}>
                      {process.icon}
                    </div>
                    <h4 className="text-xl font-semibold text-white">{process.title}</h4>
                  </div>
                  <p className="text-gray-400">{process.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
};

export default HowItWorks;