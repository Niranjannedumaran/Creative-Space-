import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { BlurText } from './BlurText';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.8;
    }
  }, []);

  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black px-6">
      {/* Background video */}
      <video
        ref={videoRef}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero_bg.jpeg"
        className="absolute top-[20%] left-0 w-full h-auto object-contain z-0 opacity-80"
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-black/5 z-0 pointer-events-none" />
      <div 
        className="absolute bottom-0 left-0 right-0 z-[1] h-[300px] pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, black)' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center container mx-auto px-4 h-full">
        {/* Badge */}
        <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white/50 mb-8 inline-flex items-center gap-3">
          <span className="bg-white/90 text-black text-xs font-semibold px-3 py-1 rounded-full">
            New
          </span>
          <span className="text-sm font-medium text-white/70">
            Introducing AI-powered web design.
          </span>
        </div>

        {/* Heading */}
        <BlurText 
          text="Performance-Driven Web Engineering"
          className="text-5xl md:text-7xl lg:text-8xl font-heading italic text-white/90 tracking-tight leading-[0.9] mb-8"
        />
        
        {/* Subtext */}
        <motion.p 
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-white/60 text-lg md:text-xl font-body font-light max-w-2xl mx-auto mb-12"
        >
          High-conversion architecture. Enterprise performance. AI-accelerated delivery for the modern business.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <a 
            href="#pricing"
            className="liquid-glass-strong rounded-full px-8 py-4 flex items-center gap-2 text-white font-medium hover:bg-white/10 transition-colors"
          >
            Get Started
            <ArrowUpRight className="w-5 h-5" />
          </a>
          
          <button className="text-white flex items-center gap-2 px-6 py-4 rounded-full hover:bg-white/5 transition-colors group">
            <span className="bg-white/10 p-2 rounded-full group-hover:bg-white/20 transition-colors">
              <Play className="w-4 h-4" />
            </span>
            Watch the Film
          </button>
        </motion.div>
      </div>
    </section>
  );
}
