import React, { useEffect, useRef, useState } from 'react';
import { certificationsData } from '../data/portfolioData';

const Certifications = () => {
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
    <section id="certifications" ref={sectionRef} className="py-24 bg-dark-900/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm font-semibold mb-4">
            <span>📜 Validated Competencies</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
            Certifications & Credentials
          </h2>
          <p className="text-xl text-dark-300 max-w-3xl mx-auto mb-6">
            Industry recognized certifications in Agentic AI, Cyber Security, Python, C Programming & Big Data
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificationsData.map((cert, index) => (
            <div
              key={cert.id}
              className={`p-6 rounded-2xl border transition-all duration-300 card-hover flex flex-col justify-between ${
                cert.featured
                  ? 'md:col-span-2 lg:col-span-4 bg-gradient-to-br from-orange-950/35 via-dark-800/80 to-purple-950/35 border-orange-500/40 hover:border-orange-400/70 shadow-lg shadow-orange-500/10'
                  : 'bg-dark-800/60 border-dark-700/80 hover:border-purple-500/40'
              } ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <span className="text-4xl">{cert.icon}</span>
                    {cert.featured && (
                      <span className="px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/30">
                        Featured • Oracle Certified
                      </span>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${cert.badgeColor}`}>
                    {cert.year}
                  </span>
                </div>

                <h3 className={`font-bold text-dark-100 mb-2 ${cert.featured ? 'text-2xl' : 'text-xl'}`}>
                  {cert.title}
                </h3>
                <div className="text-sm font-semibold text-purple-400 mb-4 flex items-center gap-1.5 flex-wrap">
                  <span>🏅 {cert.issuer}</span>
                  {cert.validity && (
                    <>
                      <span className="text-dark-500">•</span>
                      <span className="text-dark-300 text-xs font-medium">Valid: {cert.validity}</span>
                    </>
                  )}
                </div>

                <p className="text-dark-300 text-sm leading-relaxed mb-6">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-dark-700/50 flex items-center justify-between gap-3 flex-wrap text-xs text-dark-400">
                <span className="flex items-center gap-1 text-green-400 font-medium">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Verified Credential
                </span>
                {cert.credentialId && (
                  <span className="px-2.5 py-1 rounded-md bg-dark-900/80 border border-dark-700/70 font-mono text-[11px] text-dark-300">
                    ID: {cert.credentialId}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
