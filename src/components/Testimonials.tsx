import React, { useState, useEffect, useRef } from 'react';
import { Quote, Star, Play, Pause } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
  video: string;
  type: 'user' | 'client' | 'expert';
}

const Testimonials: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Dr. Sarah Chen',
      role: 'Environmental Scientist',
      company: 'GreenTech Institute',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      quote: 'Green Tiles represents a paradigm shift in how we think about urban energy generation. The technology is brilliant in its simplicity and profound in its impact.',
      rating: 5,
      video: 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
      type: 'expert'
    },
    {
      id: '2',
      name: 'Michael Rodriguez',
      role: 'Facilities Director',
      company: 'Metro Airport Authority',
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      quote: 'Since installing Green Tiles, our energy costs have decreased by 30% while our sustainability rating has soared. Passengers are fascinated by the technology.',
      rating: 5,
      video: 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
      type: 'client'
    },
    {
      id: '3',
      name: 'Emma Thompson',
      role: 'Daily Commuter',
      company: 'London Underground',
      avatar: 'https://images.pexels.com/photos/2726111/pexels-photo-2726111.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      quote: 'It\'s incredible to know that my daily walk to work is actually contributing to clean energy. The tiles feel great underfoot and the lighting responds to movement.',
      rating: 5,
      video: 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
      type: 'user'
    },
    {
      id: '4',
      name: 'Prof. James Wilson',
      role: 'Renewable Energy Expert',
      company: 'Stanford University',
      avatar: 'https://images.pexels.com/photos/2182973/pexels-photo-2182973.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      quote: 'The efficiency and scalability of Green Tiles technology makes it one of the most promising innovations in urban renewable energy I\'ve seen in decades.',
      rating: 5,
      video: 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
      type: 'expert'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleVideoToggle = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const currentTestimonial = testimonials[activeTestimonial];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'expert': return 'purple';
      case 'client': return 'blue';
      case 'user': return 'emerald';
      default: return 'gray';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'expert': return 'Expert Review';
      case 'client': return 'Client Success';
      case 'user': return 'User Experience';
      default: return 'Testimonial';
    }
  };

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-900 to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-on-scroll opacity-0 transform translate-y-8 transition-all duration-1000">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
            What People Are Saying
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Hear from experts, clients, and users who are experiencing the transformative power of Green Tiles technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video Section */}
          <div className="animate-on-scroll opacity-0 transform translate-x-[-50px] transition-all duration-1000">
            <div className="relative bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-700/50 backdrop-blur-sm">
              <video
                ref={videoRef}
                className="w-full h-80 object-cover"
                muted
                loop
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              >
                <source src={currentTestimonial.video} type="video/mp4" />
              </video>
              
              {/* Video Controls Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent flex items-center justify-center">
                <button
                  onClick={handleVideoToggle}
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-4 rounded-full transition-all duration-300 transform hover:scale-110"
                >
                  {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                </button>
              </div>

              {/* Video Info Overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className={`inline-flex px-3 py-1 rounded-full text-xs font-medium bg-${getTypeColor(currentTestimonial.type)}-500/30 text-${getTypeColor(currentTestimonial.type)}-300 border border-${getTypeColor(currentTestimonial.type)}-500/30 mb-3`}>
                  {getTypeLabel(currentTestimonial.type)}
                </div>
                <h3 className="text-white font-bold text-lg">{currentTestimonial.name}</h3>
                <p className="text-gray-300 text-sm">{currentTestimonial.role} • {currentTestimonial.company}</p>
              </div>
            </div>
          </div>

          {/* Testimonial Content */}
          <div className="animate-on-scroll opacity-0 transform translate-x-[50px] transition-all duration-1000 delay-300">
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
              {/* Quote */}
              <div className="relative mb-8">
                <Quote className="h-12 w-12 text-emerald-400/30 absolute -top-2 -left-2" />
                <blockquote className="text-xl text-gray-300 leading-relaxed pl-8 italic">
                  "{currentTestimonial.quote}"
                </blockquote>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < currentTestimonial.rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-600'
                    }`}
                  />
                ))}
                <span className="text-gray-400 ml-2">({currentTestimonial.rating}/5)</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-emerald-400/30"
                />
                <div>
                  <h4 className="text-white font-bold text-lg">{currentTestimonial.name}</h4>
                  <p className="text-emerald-400 font-medium">{currentTestimonial.role}</p>
                  <p className="text-gray-400 text-sm">{currentTestimonial.company}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Navigation */}
        <div className="mt-12 flex justify-center gap-4 flex-wrap animate-on-scroll opacity-0 transform translate-y-8 transition-all duration-1000 delay-500">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              onClick={() => setActiveTestimonial(index)}
              className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-300 hover:scale-105 ${
                index === activeTestimonial
                  ? `bg-${getTypeColor(testimonial.type)}-500/20 border-${getTypeColor(testimonial.type)}-500/50 text-${getTypeColor(testimonial.type)}-400`
                  : 'bg-gray-800/30 border-gray-700/30 text-gray-400 hover:bg-gray-800/50'
              }`}
            >
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="text-left">
                <div className="font-medium text-sm">{testimonial.name}</div>
                <div className="text-xs opacity-80">{getTypeLabel(testimonial.type)}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-on-scroll opacity-0 transform translate-y-8 transition-all duration-1000 delay-700">
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-400 mb-2">500+</div>
            <div className="text-gray-400 text-sm">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">4.9/5</div>
            <div className="text-gray-400 text-sm">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">98%</div>
            <div className="text-gray-400 text-sm">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-400 mb-2">24/7</div>
            <div className="text-gray-400 text-sm">Support Available</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .animate-slide-in {
          opacity: 1 !important;
          transform: translateX(0) translateY(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;