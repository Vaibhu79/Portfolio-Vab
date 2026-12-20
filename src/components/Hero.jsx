import React, { useEffect, useState } from 'react';
import { personalDetails } from '../data/portfolioData';

const HERO_TITLES = [
  'React Native & Full-Stack Developer',
  'Gen AI / Agentic AI Developer',
  'Full-Stack Web & Mobile Engineer',
  'Multi-Agent AI Systems Builder'
];

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeSpeed = isDeleting ? 70 : 120;
    const currentTitle = HERO_TITLES[currentIndex];
    
    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentTitle) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % HERO_TITLES.length);
      } else {
        setDisplayText(
          isDeleting 
            ? currentTitle.substring(0, displayText.length - 1)
            : currentTitle.substring(0, displayText.length + 1)
        );
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [displayText, currentIndex, isDeleting]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Overlay with Gradient Mesh */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1600')`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950/80 via-dark-950/95 to-dark-950" />
      
      {/* Animated Glowing Spheres */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-20 right-1/4 w-[30rem] h-[30rem] bg-purple-600/15 rounded-full blur-[140px] animate-float" style={{ animationDelay: '-3s' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pb-20">
        <div className="animate-fadeInUp">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-800/80 border border-dark-700/80 text-blue-400 text-sm font-medium mb-8 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
            <span>Building Mobile, Full-Stack & Gen/Agentic AI Products</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight">
            Hi, I'm{' '}
            <span className="gradient-text">{personalDetails.name}</span>
          </h1>
          
          <div className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-8 text-dark-200 min-h-[2.5em] flex items-center justify-center">
            <span>I'm a{' '}</span>
            <span className="text-blue-400 font-bold ml-2">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </div>
          
          <p className="text-lg sm:text-xl text-dark-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            {personalDetails.tagline} Experienced in building production-grade React Native mobile apps, responsive web platforms, multi-agent LangChain/LangGraph workflows, and grounded RAG assistants.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection('experience')}
              className="btn-primary px-8 py-4 rounded-full text-lg font-semibold text-white shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center gap-2"
            >
              View Experience
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 rounded-full text-lg font-semibold bg-dark-800/80 border border-dark-700 text-dark-200 hover:border-blue-500/50 hover:text-blue-400 transition-all duration-300 flex items-center gap-2 backdrop-blur-md"
            >
              Featured Projects
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>
            
            <a
              href={personalDetails.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full text-lg font-semibold border border-dark-700 text-dark-300 hover:border-purple-500 hover:text-purple-400 transition-all duration-300 flex items-center gap-2"
            >
              LinkedIn
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="w-6 h-10 border-2 border-dark-600/80 bg-dark-900/60 backdrop-blur-sm rounded-full flex justify-center shadow-md">
          <div className="w-1.5 h-3 bg-blue-400 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;