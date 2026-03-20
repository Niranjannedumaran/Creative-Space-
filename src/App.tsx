import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Partners } from './components/Partners';
import { Stats } from './components/Stats';
import { FeaturesChess } from './components/FeaturesChess';
import { FeaturesGrid } from './components/FeaturesGrid';
import { StartSection } from './components/StartSection';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { Analytics } from './components/Analytics';
import { CTAFooter } from './components/CTAFooter';
import { BackToTop } from './components/BackToTop';

function App() {
  return (
    <div className="bg-black min-h-screen text-white font-body selection:bg-white/20 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <FeaturesGrid />
        <FeaturesChess />
        <Analytics />
        <StartSection />
        <Stats />
        <Testimonials />
        <Pricing />
      </main>
      <CTAFooter />
      <BackToTop />
    </div>
  );
}

export default App;
