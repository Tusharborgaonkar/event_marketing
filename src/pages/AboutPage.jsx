import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import About from '../components/sections/About';
import ExperienceTimeline from '../components/sections/ExperienceTimeline';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import PageTransition from '../components/layout/PageTransition';

function AboutHero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-primary"
    >
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <div 
          className="w-full h-full bg-cover bg-center opacity-40 grayscale"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/60 to-primary" />
      </motion.div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
        <motion.p 
          className="text-accent-gold tracking-[0.3em] text-sm md:text-base font-light uppercase mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Our Story
        </motion.p>
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-display font-light text-text-light mb-8 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Curating the <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-[#FFF2CD] to-accent-gold">Extraordinary</span>
        </motion.h1>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="bg-primary min-h-screen">
        <AboutHero />
        <About />
        <ExperienceTimeline />
        <WhyChooseUs />
      </div>
    </PageTransition>
  );
}
