import React from 'react';
import Hero from '../components/sections/Hero';
import FeaturedEvents from '../components/sections/FeaturedEvents';
import Testimonials from '../components/sections/Testimonials';
import PageTransition from '../components/layout/PageTransition';

export default function Home() {
  return (
    <PageTransition>
      <div className="bg-primary min-h-screen">
        <Hero />
        <FeaturedEvents />
        <Testimonials />
      </div>
    </PageTransition>
  );
}
