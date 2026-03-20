import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollToPlugin);

export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = id === '#' ? 0 : id;
    gsap.to(window, {
      duration: 1.2,
      scrollTo: { y: target, autoKill: true },
      ease: "power4.inOut"
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "circOut" }}
          className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 w-full"
        >
          {/* Left: Logo Image */}
          <div className="flex-shrink-0">
            <motion.div 
              whileHover={{ rotateY: 15, rotateX: -10, scale: 1.1, perspective: 1000 }}
              className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center cursor-pointer shadow-2xl relative group"
            >
              <img 
                src="/logo.jpg" 
                alt="Creative Space" 
                className="w-full h-full object-cover relative z-10" 
              />
              <div className="absolute inset-0 bg-white/10 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          </div>

          {/* Center: Nav links and button */}
          <div className="liquid-glass rounded-full flex items-center p-1.5 pl-6 gap-6">
            <div className="hidden md:flex items-center gap-8 text-sm font-body text-white/50">
              <a href="#" onClick={(e) => scrollToSection(e, '#')} className="hover:text-white transition-colors">Home</a>
              <a href="#services" onClick={(e) => scrollToSection(e, '#services')} className="hover:text-white transition-colors">Services</a>
              <a href="#work" onClick={(e) => scrollToSection(e, '#work')} className="hover:text-white transition-colors">Work</a>
              <a href="#process" onClick={(e) => scrollToSection(e, '#process')} className="hover:text-white transition-colors">Process</a>
              <a href="#pricing" onClick={(e) => scrollToSection(e, '#pricing')} className="hover:text-white transition-colors">Pricing</a>
            </div>
            <a 
              href="#pricing"
              onClick={(e) => scrollToSection(e, '#pricing')}
              className="bg-white text-black rounded-full px-5 py-2.5 flex items-center gap-2 hover:bg-white/90 transition-colors font-medium shadow-xl"
            >
              Get Started
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right spacer for centering */}
          <div className="w-12 h-12 hidden md:block opacity-0"></div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
