import React, { useEffect, useRef, useState } from 'react';
import { personalDetails, skillsData } from '../data/portfolioData';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const achievements = [
    {
      number: 'Aug 2025 – Present',
      title: 'React Native Dev @ I2R',
      description: 'Building production mobile apps'
    },
    // {
    //   number: 'BCA + MCA',
    //   title: 'Parul University',
    //   description: 'CGPA 7.26 | SGPA 8.32'
    // },
    {
      number: '3+',
      title: 'Internships & Roles',
      description: 'I2R, Voldebug, IBM AICTE'
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-dark-900/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
              About Me
            </h2>
            <p className="text-xl text-dark-300 max-w-3xl mx-auto mb-6">
              Passionate Gen/Agentic AI, React Native & Full Stack Developer creating intelligent digital experiences
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column - Profile Avatar Card */}
            <div className={`lg:col-span-5 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="relative">
                {/* Profile Visual Badge */}
                <div className="w-72 h-72 sm:w-80 sm:h-80 mx-auto bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl p-1 border border-dark-700/60 shadow-2xl backdrop-blur-md">
                  <div className="w-full h-full bg-dark-900 rounded-[22px] flex flex-col items-center justify-center p-6 text-center border border-dark-800">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-4xl font-extrabold text-white shadow-lg mb-4">
                      VC
                    </div>
                    <h3 className="text-xl font-bold text-dark-100">{personalDetails.name}</h3>
                    <p className="text-sm font-semibold text-blue-400 mt-1.5 leading-snug px-2">
                      {personalDetails.title}
                    </p>
                    <span className="mt-4 px-3 py-1 bg-dark-800 text-dark-300 text-xs rounded-full border border-dark-700">
                      📍 {personalDetails.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - About Content & Categorized Skills */}
            <div className={`lg:col-span-7 transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <h3 className="text-3xl font-bold text-dark-100 mb-6 leading-tight">
                Architecting AI, Mobile & Full-Stack Solutions with Modern Tech
              </h3>
              
              <p className="text-lg text-dark-300 mb-6 leading-relaxed">
                {personalDetails.bio}
              </p>

              {/* Categorized Skills Section */}
              <div className="space-y-6 mb-8">
                <h4 className="text-xl font-bold text-dark-100 flex items-center gap-2">
                  <span>⚡ Technical Expertise & Skill Matrix</span>
                </h4>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {skillsData.map((group, idx) => (
                    <div
                      key={idx}
                      className={`p-5 rounded-xl border transition-colors ${
                        group.featured
                          ? 'sm:col-span-2 bg-gradient-to-br from-blue-950/50 via-dark-800/70 to-purple-950/40 border-blue-500/40 hover:border-blue-400/70 shadow-lg shadow-blue-500/5'
                          : 'bg-dark-800/50 border-dark-700/60 hover:border-blue-500/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-bold text-dark-100 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{group.icon}</span>
                          <span>{group.category}</span>
                        </div>
                        {group.featured && (
                          <span className="px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
                            Core Focus
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors ${
                              group.featured
                                ? 'bg-dark-900/90 text-blue-100 border-blue-500/25 hover:border-blue-400/60 hover:text-white'
                                : 'bg-dark-900/80 text-dark-200 border-dark-700/50 hover:text-blue-300'
                            }`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Connect Button */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 btn-primary px-8 py-3.5 rounded-full text-white font-semibold shadow-lg hover:shadow-blue-500/20"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Let's Work Together
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Achievements Summary Cards */}
          <div className={`mt-20 transition-all duration-1000 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className={`grid gap-6 ${achievements.length === 2 ? 'md:grid-cols-2 max-w-4xl mx-auto' : 'md:grid-cols-3'}`}>
              {achievements.map((item, index) => (
                <div
                  key={index}
                  className="text-center p-6 bg-dark-800/40 rounded-2xl border border-dark-700/60 hover:border-blue-500/40 transition-all duration-300 shadow-md"
                >
                  <div className="text-3xl font-extrabold gradient-text mb-2">
                    {item.number}
                  </div>
                  <h4 className="text-lg font-bold text-dark-100 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-dark-400 text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;