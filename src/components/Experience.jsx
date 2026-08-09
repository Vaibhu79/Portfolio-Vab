import React, { useEffect, useRef, useState } from 'react';
import { experiencesData } from '../data/portfolioData';

const Experience = () => {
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

  return (
    <section id="experience" ref={sectionRef} className="py-24 bg-dark-950 relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-semibold mb-4">
            <span>💼 Career Journey</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Professional Experience
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto mb-6">
            Production engineering experience building React Native mobile apps & React.js web interfaces
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-dark-700/80 ml-4 sm:ml-8 lg:ml-32 space-y-12">
          {experiencesData.map((exp, index) => (
            <div
              key={exp.id}
              className={`relative pl-6 sm:pl-10 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Timeline Dot Indicator */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-dark-900 border-2 border-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500" />
              </div>

              {/* Experience Card */}
              <div className="bg-gradient-to-br from-dark-900/90 to-dark-800/80 p-6 sm:p-8 rounded-2xl border border-dark-700/60 hover:border-blue-500/40 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-dark-700/50">
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-2xl font-bold text-dark-50">
                        {exp.role}
                      </h3>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-full border border-blue-500/30">
                        {exp.type}
                      </span>
                    </div>
                    <div className="text-lg font-semibold text-blue-400 mt-1 flex items-center gap-2">
                      <span>🏢 {exp.company}</span>
                      <span className="text-dark-500">•</span>
                      <span className="text-dark-300 text-sm font-normal">📍 {exp.location}</span>
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-dark-800 text-dark-200 text-sm font-medium rounded-xl border border-dark-700/80 self-start md:self-center shrink-0">
                    🗓️ {exp.period}
                  </div>
                </div>

                {/* Highlights List */}
                <ul className="space-y-3 mb-6 text-dark-300 text-base leading-relaxed">
                  {exp.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-blue-400 font-bold mt-1 text-sm">▹</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies Used */}
                <div className="pt-2">
                  <div className="text-xs font-semibold text-dark-400 uppercase tracking-wider mb-3">
                    Technologies & Skills Applied:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-dark-800 text-blue-300 text-xs font-medium rounded-lg border border-dark-700 hover:border-blue-500/40 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
