import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import PageTransition from '../components/layout/PageTransition';

const images = [
  'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1540039155732-61ee01b297a7?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1478146896981-b80fe463b330?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1533174000220-e4a8335359e1?q=80&w=2070&auto=format&fit=crop'
];

function MasonryImage({ src, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  // Create subtle parallax based on column (index)
  const yOffset = index % 3 === 1 ? [50, -50] : (index % 3 === 2 ? [100, -100] : [0, 0]);
  const y = useTransform(scrollYProgress, [0, 1], yOffset);

  return (
    <motion.div 
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.2 }}
      className="relative group overflow-hidden rounded-xl mb-6 glass-panel p-2"
    >
      <div className="relative w-full pb-[120%] overflow-hidden rounded-lg">
        <motion.div 
          className="absolute inset-0 bg-cover bg-center grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
          style={{ backgroundImage: `url(${src})` }}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500" />
      </div>
    </motion.div>
  );
}

export default function GalleryPage() {
  return (
    <PageTransition>
      <div className="bg-primary min-h-screen pt-32 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <motion.h1 
              className="text-5xl md:text-7xl font-display font-light text-text-light mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              The Portfolio
            </motion.h1>
            <motion.p 
              className="text-accent-gold tracking-widest uppercase text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              A glimpse into our world
            </motion.p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {images.map((src, index) => (
              <MasonryImage key={index} src={src} index={index} />
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
