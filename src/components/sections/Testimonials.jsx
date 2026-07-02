import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const testimonials = [
  {
    id: 1,
    quote: "Aura completely transformed our corporate gala into a mesmerizing cinematic experience. The attention to detail was beyond anything we had ever seen.",
    author: "Elena Rostova",
    role: "CEO, TechNova Global",
  },
  {
    id: 2,
    quote: "Our destination wedding in Lake Como felt like a beautifully directed film. They handled every intricate detail with invisible perfection.",
    author: "James & Sarah Montgomery",
    role: "Private Clients",
  },
  {
    id: 3,
    quote: "The only event agency I trust for our brand launches. Their creative vision consistently pushes the boundaries of modern luxury.",
    author: "Marcus Chen",
    role: "Creative Director, Maison Lux",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 px-6 md:px-12 bg-secondary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent-gold/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex justify-between items-end mb-16">
          <p className="text-accent-gold tracking-[0.3em] text-sm font-light uppercase">
            Client Stories
          </p>
          <div className="flex gap-4">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-charcoal flex items-center justify-center text-text-light hover:border-accent-gold hover:text-accent-gold transition-colors"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-charcoal flex items-center justify-center text-text-light hover:border-accent-gold hover:text-accent-gold transition-colors"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="glass-panel p-8 md:p-16 rounded-2xl relative min-h-[400px] flex items-center">
          <div className="absolute top-12 left-12 text-6xl text-accent-gold/20 font-serif">"</div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full relative z-10"
            >
              <h3 className="text-2xl md:text-4xl font-display font-light text-text-light leading-relaxed mb-12">
                {testimonials[currentIndex].quote}
              </h3>
              <div>
                <p className="text-accent-gold text-lg tracking-wide uppercase mb-1">
                  {testimonials[currentIndex].author}
                </p>
                <p className="text-text-muted font-light text-sm">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
