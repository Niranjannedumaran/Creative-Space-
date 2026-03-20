import React from 'react';
import { Hero } from '../components/Hero';
import { Partners } from '../components/Partners';
import { Stats } from '../components/Stats';
import { Testimonials } from '../components/Testimonials';

export function Home() {
  return (
    <>
      <Hero />
      <Partners />
      <Stats />
      <Testimonials />
    </>
  );
}
