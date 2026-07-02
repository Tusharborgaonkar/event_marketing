import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const images = [
  'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1470229722913-7c090be5c520?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1516997121675-4c2d1684aa3e?q=80&w=2072&auto=format&fit=crop',
];

export default function Gallery() {
  const scrollContainerRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.gallery-item');
      
      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + scrollContainerRef.current.offsetWidth,
        }
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="gallery" className="bg-primary overflow-hidden" ref={wrapperRef}>
      <div className="h-screen w-full flex items-center relative pl-6 md:pl-12">
        
        {/* Intro Text */}
        <div className="absolute top-24 left-6 md:left-12 z-10 pointer-events-none mix-blend-difference">
          <p className="text-accent-gold tracking-[0.3em] text-sm font-light uppercase mb-2">
            Visual Storytelling
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-light text-text-light">
            GALLERY
          </h2>
        </div>

        {/* Horizontal Scroll Container */}
        <div ref={scrollContainerRef} className="flex gap-8 md:gap-16 items-center flex-nowrap w-[300vw] md:w-[250vw]">
          {images.map((img, index) => (
            <motion.div 
              key={index} 
              className="gallery-item w-[80vw] md:w-[60vw] h-[60vh] md:h-[70vh] flex-shrink-0 rounded-xl overflow-hidden relative group"
            >
              <div 
                className="w-full h-[120%] absolute top-[-10%] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url(${img})` }}
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white text-sm uppercase tracking-widest px-6 py-3 border border-white/50 backdrop-blur-md rounded-full">
                  View Full
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
