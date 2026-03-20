import React from 'react';
import { HLSVideo } from './HLSVideo';

export function CTAFooter() {
  return (
    <footer className="relative w-full py-32 pb-8 flex flex-col bg-black overflow-hidden font-body">
      {/* Background HLS Video */}
      <HLSVideo
        src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
      />

      {/* Top and Bottom Fades */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-black to-transparent z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-black to-transparent z-[1]" />

      <div className="relative z-10 flex-col items-center justify-center text-center mt-32 px-6 max-w-4xl mx-auto flex-grow flex">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white tracking-tight leading-[0.9] mb-6">
          Your next website starts here.
        </h2>
        <p className="text-xl text-white/60 font-light mb-12">
          Book a free strategy call. See what AI-powered design can do.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 mb-24">
          <a
            href="tel:+919342044778"
            className="liquid-glass-strong rounded-full px-10 py-4 text-white hover:bg-white/10 transition-colors font-medium border border-white/20 flex items-center justify-center"
          >
            Book a Call
          </a>
          <button className="bg-white text-black rounded-full px-10 py-4 font-medium hover:bg-white/90 transition-colors">
            View Pricing
          </button>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/40 text-xs">
          © 2026 Creative Studio
        </p>
        <div className="flex gap-6 text-white/40 text-xs">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
