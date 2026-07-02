import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import clsx from 'clsx';

const services = [
  {
    title: 'Weddings',
    description: 'Bespoke destination and luxury weddings curated to perfection.',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop',
  },
  {
    title: 'Corporate Galas',
    description: 'High-end corporate events, product launches, and exclusive retreats.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop',
  },
  {
    title: 'Private Parties',
    description: 'Intimate, ultra-luxury gatherings, from milestone birthdays to anniversaries.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Concerts & Festivals',
    description: 'Massive scale entertainment with flawless VIP experiences.',
    image: 'https://images.unsplash.com/photo-1540039155732-61ee01b297a7?q=80&w=2070&auto=format&fit=crop',
  },
];

export default function Services() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="services" ref={containerRef} className="py-32 px-6 md:px-12 bg-secondary relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.h2 
            className="text-4xl md:text-6xl font-display font-light text-text-light mb-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            OUR EXPERTISE
          </motion.h2>
          <motion.div 
            className="w-24 h-[1px] bg-accent-gold mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="group relative h-[400px] md:h-[500px] rounded-xl overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Image */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-700"
        style={{ backgroundImage: `url(${service.image})` }}
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

      {/* Content */}
      <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
        <h3 className="text-3xl md:text-4xl font-display font-light text-text-light mb-4 group-hover:text-accent-gold transition-colors duration-500">
          {service.title}
        </h3>
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: isHovered ? 'auto' : 0, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden"
        >
          <p className="text-text-muted font-light leading-relaxed">
            {service.description}
          </p>
          <div className="mt-6 flex items-center gap-4 text-accent-gold uppercase tracking-widest text-xs">
            <span>Explore</span>
            <div className="w-8 h-[1px] bg-accent-gold" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
