import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import heroVideo from '../../assets/videos/hero_video.mp4';

export default function Hero() {
  const headingRef = useRef(null);

  useEffect(() => {
    const chars = headingRef.current.innerText.split('');
    headingRef.current.innerHTML = '';
    chars.forEach(char => {
      const span = document.createElement('span');
      span.innerText = char === ' ' ? '\u00A0' : char;
      span.style.opacity = '0';
      span.style.transform = 'translateY(50px)';
      span.style.display = 'inline-block';
      headingRef.current.appendChild(span);
    });

    gsap.to(headingRef.current.children, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.05,
      ease: 'power4.out',
      delay: 1
    });
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video 
          src={heroVideo}
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/50 to-primary" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-accent-gold tracking-[0.3em] text-sm md:text-base font-light mb-6 uppercase"
        >
          Elevating Experiences
        </motion.p>
        <h1 
          ref={headingRef}
          className="text-5xl md:text-7xl lg:text-9xl font-display font-light text-text-light mb-8 leading-tight tracking-tighter"
        >
          LUXURY DEFINED
        </h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
        >
          <p className="max-w-2xl mx-auto text-text-muted font-light text-lg md:text-xl mb-12">
            We orchestrate cinematic, award-winning events for those who demand nothing but the absolute best.
          </p>
          <button className="glass-panel px-8 py-4 text-text-light uppercase tracking-widest text-sm hover:bg-accent-gold hover:text-primary transition-all duration-300">
            Discover Our Vision
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-[0.2em] text-text-muted">Scroll</span>
        <div className="w-[1px] h-16 bg-charcoal relative overflow-hidden">
          <motion.div 
            className="w-full h-full bg-accent-gold"
            initial={{ y: '-100%' }}
            animate={{ y: '100%' }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
