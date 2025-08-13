import React, { useEffect, useRef, useState } from 'react';
import { TrendingUp, Zap, Leaf, Users } from 'lucide-react';

interface Stat {
  id: string;
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix: string;
  color: string;
  description: string;
}

const Statistics: React.FC = () => {
  const [animatedValues, setAnimatedValues] = useState<Record<string, number>>({});
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats: Stat[] = [
    {
      id: 'steps',
      icon: <Users className="h-8 w-8" />,
      value: 45234,
      label: 'Steps Taken Today',
      suffix: '+',
      color: 'emerald',
      description: 'Real-time footsteps across all Green Tiles installations'
    },
    {
      id: 'energy',
      icon: <Zap className="h-8 w-8" />,
      value: 1234,
      label: 'Energy Generated',
      suffix: ' kWh',
      color: 'blue',
      description: 'Clean energy produced from human movement'
    },
    {
      id: 'co2',
      icon: <Leaf className="h-8 w-8" />,
      value: 567,
      label: 'CO₂ Reduced',
      suffix: ' kg',
      color: 'green',
      description: 'Carbon emissions prevented through renewable energy'
    },
    {
      id: 'efficiency',
      icon: <TrendingUp className="h-8 w-8" />,
      value: 97,
      label: 'Efficiency Rate',
      suffix: '%',
      color: 'purple',
      description: 'Average energy conversion efficiency across installations'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCounters();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    stats.forEach((stat) => {
      let current = 0;
      const increment = stat.value / 60; // 60 frames for smooth animation
      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.value) {
          current = stat.value;
          clearInterval(timer);
        }
        setAnimatedValues(prev => ({
          ...prev,
          [stat.id]: Math.floor(current)
        }));
      }, 16); // ~60fps
    });
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <section id="statistics" ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-950 to-gray-900 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-20">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-emerald-400 rounded-full animate-float"
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDelay: Math.random() * 4 + 's',
              animationDuration: (3 + Math.random() * 2) + 's'
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
            Real-Time Impact
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            See the immediate environmental and energy impact of Green Tiles technology across our global network.
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => {
            const currentValue = animatedValues[stat.id] || 0;
            
            return (
              <div
                key={stat.id}
                className="group relative bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:bg-gray-800/50 transition-all duration-500 hover:scale-105 hover:border-emerald-500/30"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Background Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl bg-${stat.color}-500/20 text-${stat.color}-400 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>

                {/* Value */}
                <div className="mb-4">
                  <div className={`text-4xl xl:text-5xl font-bold text-${stat.color}-400 mb-2`}>
                    {stat.id === 'steps' ? formatNumber(currentValue) : currentValue.toLocaleString()}{stat.suffix}
                  </div>
                  <h3 className="text-lg font-semibold text-white">{stat.label}</h3>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">{stat.description}</p>

                {/* Animated Progress Bar */}
                <div className="mt-6 h-1 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r from-${stat.color}-400 to-${stat.color}-600 rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: hasAnimated ? '100%' : '0%' }}
                  />
                </div>

                {/* Live Indicator */}
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <div className={`w-2 h-2 bg-${stat.color}-400 rounded-full animate-pulse`} />
                  <span className="text-xs text-gray-500 font-medium">LIVE</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Impact Metrics */}
        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Global Impact Dashboard</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400 mb-2">24/7</div>
              <div className="text-white font-semibold mb-2">Continuous Operation</div>
              <div className="text-gray-400 text-sm">Green Tiles work around the clock, capturing energy from every footstep</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">150+</div>
              <div className="text-white font-semibold mb-2">Active Installations</div>
              <div className="text-gray-400 text-sm">Locations worldwide generating clean energy from foot traffic</div>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">∞</div>
              <div className="text-white font-semibold mb-2">Renewable Potential</div>
              <div className="text-gray-400 text-sm">Unlimited clean energy from the simple act of walking</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 0.8; }
        }

        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Statistics;