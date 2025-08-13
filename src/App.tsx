import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProblemSolution from './components/ProblemSolution';
import HowItWorks from './components/HowItWorks';
import Applications from './components/Applications';
import Statistics from './components/Statistics';
import Testimonials from './components/Testimonials';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import SoundManager from './components/SoundManager';

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden">
      <SoundManager />
      <Header />
      <main>
        <HeroSection />
        <ProblemSolution />
        <HowItWorks />
        <Applications />
        <Statistics />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;