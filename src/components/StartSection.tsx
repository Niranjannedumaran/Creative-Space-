import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HLSVideo } from './HLSVideo';

export function StartSection() {
  return (
    <section id="process" className="relative w-full min-h-[700px] py-32 px-6 md:px-16 lg:px-24 flex items-center justify-center bg-black overflow-hidden">
      {/* Background HLS Video */}
      <HLSVideo
        src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-60"
      />
      
      {/* Top and Bottom Fades */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-black to-transparent z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-black to-transparent z-[1]" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl text-center">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white mb-8 inline-block">
            Strategy & Execution
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading italic text-white tracking-tight leading-[0.9] mb-8">
            Engineered for growth.<br/>Built for scale.
          </h2>
          <p className="text-white/60 text-lg font-body font-light mb-12 max-w-2xl mx-auto">
            Our systematic approach transforms complex business logic into intuitive, high-performance digital experiences.
          </p>

          <a 
            href="#pricing"
            className="liquid-glass-strong rounded-full px-8 py-4 flex items-center gap-2 text-white hover:bg-white/10 transition-colors font-medium inline-flex items-center"
          >
            Get Started
            <ArrowUpRight className="w-5 h-5" />
          </a>
      </div>
    </section>
  );
}
