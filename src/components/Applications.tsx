import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Plane, ShoppingBag, Users, GraduationCap, Trees, Building } from 'lucide-react';

interface Application {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  stats: { label: string; value: string }[];
  benefits: string[];
}

const Applications: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);

  const applications: Application[] = [
    {
      id: 'airports',
      title: 'Airports',
      description: 'Transform busy terminals into energy generation hubs with thousands of daily passengers.',
      icon: <Plane className="h-6 w-6" />,
      image: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg',
      stats: [
        { label: 'Daily Passengers', value: '50,000+' },
        { label: 'Energy Generated', value: '2,500 kWh' },
        { label: 'CO₂ Saved', value: '1.2 tons' }
      ],
      benefits: [
        'Continuous 24/7 energy generation',
        'Reduced operational costs',
        'Enhanced sustainability profile'
      ]
    },
    {
      id: 'malls',
      title: 'Shopping Malls',
      description: 'Convert shopper foot traffic into renewable energy while enhancing the retail experience.',
      icon: <ShoppingBag className="h-6 w-6" />,
      image: 'https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg',
      stats: [
        { label: 'Daily Visitors', value: '25,000+' },
        { label: 'Energy Generated', value: '1,800 kWh' },
        { label: 'Cost Savings', value: '$300/day' }
      ],
      benefits: [
        'Interactive customer engagement',
        'Energy-efficient lighting',
        'Marketing opportunities'
      ]
    },
    {
      id: 'stadiums',
      title: 'Stadiums',
      description: 'Harness the energy of crowds during events to power venue operations and more.',
      icon: <Users className="h-6 w-6" />,
      image: 'https://images.pexels.com/photos/290795/pexels-photo-290795.jpeg',
      stats: [
        { label: 'Event Capacity', value: '80,000+' },
        { label: 'Energy Per Event', value: '5,000 kWh' },
        { label: 'Annual Savings', value: '$50,000' }
      ],
      benefits: [
        'Event-powered operations',
        'Fan engagement features',
        'Zero-emission events'
      ]
    },
    {
      id: 'schools',
      title: 'Schools & Universities',
      description: 'Educational institutions become living labs for sustainable energy while reducing costs.',
      icon: <GraduationCap className="h-6 w-6" />,
      image: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg',
      stats: [
        { label: 'Daily Students', value: '5,000+' },
        { label: 'Energy Generated', value: '800 kWh' },
        { label: 'Educational Value', value: 'Priceless' }
      ],
      benefits: [
        'STEM education opportunities',
        'Reduced facility costs',
        'Environmental awareness'
      ]
    },
    {
      id: 'parks',
      title: 'Public Parks',
      description: 'Solar-free energy generation in natural settings, powering lighting and facilities.',
      icon: <Trees className="h-6 w-6" />,
      image: 'https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg',
      stats: [
        { label: 'Daily Visitors', value: '3,000+' },
        { label: 'Energy Generated', value: '400 kWh' },
        { label: 'Lights Powered', value: '200+' }
      ],
      benefits: [
        'Sustainable park operations',
        'Enhanced safety lighting',
        'Minimal environmental impact'
      ]
    },
    {
      id: 'corporate',
      title: 'Corporate Buildings',
      description: 'Office buildings and corporate campuses generate energy from employee and visitor movement.',
      icon: <Building className="h-6 w-6" />,
      image: 'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg',
      stats: [
        { label: 'Daily Employees', value: '2,000+' },
        { label: 'Energy Generated', value: '600 kWh' },
        { label: 'ROI Period', value: '3 years' }
      ],
      benefits: [
        'Corporate sustainability goals',
        'Employee engagement',
        'Long-term cost reduction'
      ]
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % applications.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, applications.length]);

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

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % applications.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + applications.length) % applications.length);
    setIsAutoPlaying(false);
  };

  const currentApp = applications[currentSlide];

  return (
    <section id="applications" ref={sectionRef} className="py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll opacity-0 transform translate-y-8 transition-all duration-1000">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
            Real-World Applications
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Green Tiles seamlessly integrate into high-traffic environments, turning bustling spaces into clean energy generators.
          </p>
        </div>

        {/* Main Carousel */}
        <div className="relative bg-gray-900/50 rounded-3xl overflow-hidden backdrop-blur-sm border border-gray-800/50">
          <div className="grid lg:grid-cols-2 min-h-[600px]">
            {/* Image Section */}
            <div className="relative overflow-hidden">
              <img
                src={currentApp.image}
                alt={currentApp.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/40 to-transparent" />
              
              {/* Overlay Content */}
              <div className="absolute top-8 left-8 right-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400 backdrop-blur-sm">
                    {currentApp.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{currentApp.title}</h3>
                </div>
                <p className="text-gray-200 text-lg">{currentApp.description}</p>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gray-900/80 hover:bg-gray-900 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm hover:scale-110"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-gray-900/80 hover:bg-gray-900 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm hover:scale-110"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Content Section */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="mb-8">
                <h4 className="text-2xl font-bold text-white mb-4">Key Statistics</h4>
                <div className="grid grid-cols-1 gap-4">
                  {currentApp.stats.map((stat, index) => (
                    <div key={index} className="flex justify-between items-center p-4 bg-gray-800/50 rounded-xl border border-gray-700/50">
                      <span className="text-gray-400 font-medium">{stat.label}</span>
                      <span className="text-emerald-400 font-bold text-lg">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-2xl font-bold text-white mb-4">Key Benefits</h4>
                <div className="space-y-3">
                  {currentApp.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                      <span className="text-gray-300">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Progress Indicators */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
            {applications.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index);
                  setIsAutoPlaying(false);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-emerald-400 w-8' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Application Icons Grid */}
        <div className="mt-12 grid grid-cols-3 lg:grid-cols-6 gap-4 animate-on-scroll opacity-0 transform translate-y-8 transition-all duration-1000 delay-300">
          {applications.map((app, index) => (
            <button
              key={app.id}
              onClick={() => {
                setCurrentSlide(index);
                setIsAutoPlaying(false);
              }}
              className={`p-4 rounded-xl border transition-all duration-300 group ${
                index === currentSlide
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                  : 'bg-gray-800/30 border-gray-700/30 text-gray-400 hover:bg-gray-800/50 hover:text-emerald-400'
              }`}
            >
              <div className={`p-3 rounded-lg mb-3 transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-emerald-500/30' 
                  : 'bg-gray-700/50 group-hover:bg-emerald-500/20'
              }`}>
                {app.icon}
              </div>
              <div className="text-sm font-medium">{app.title}</div>
            </button>
          ))}
        </div>
      </div>

      <style jsx>{`
        .animate-fade-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Applications;