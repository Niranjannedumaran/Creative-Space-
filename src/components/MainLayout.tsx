import React from 'react';
import { Navbar } from './Navbar';
import { CTAFooter } from './CTAFooter';
import { BackToTop } from './BackToTop';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="bg-black min-h-screen text-white font-body selection:bg-white/20">
      <Navbar />
      <main>
        {children}
      </main>
      <CTAFooter />
      <BackToTop />
    </div>
  );
}
