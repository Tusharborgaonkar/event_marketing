import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const events = [
  {
    id: 1,
    title: 'Royal Destination Wedding',
    location: 'Lake Como, Italy',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop',
    size: 'large', // grid layout modifier
  },
  {
    id: 2,
    title: 'Tech Summit 2026',
    location: 'Dubai, UAE',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop',
    size: 'small',
  },
  {
    id: 3,
    title: 'Monaco Grand Prix Gala',
    location: 'Monte Carlo, Monaco',
    image: 'https://images.unsplash.com/photo-1516997121675-4c2d1684aa3e?q=80&w=2072&auto=format&fit=crop',
    size: 'medium',
  },
  {
    id: 4,
    title: 'Exclusive Brand Launch',
    location: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1470229722913-7c090be5c520?q=80&w=2070&auto=format&fit=crop',
    size: 'small',
  },
];

export default function FeaturedEvents() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [100, -200]);

  return (
    <section id="events" ref={containerRef} className="py-32 px-6 md:px-12 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24">
          <div>
            <p className="text-accent-gold tracking-[0.3em] text-sm font-light uppercase mb-4">
              Portfolio
            </p>
            <h2 className="text-4xl md:text-6xl font-display font-light text-text-light leading-tight">
              FEATURED<br />WORKS
            </h2>
          </div>
          <button className="text-text-muted hover:text-accent-gold transition-colors uppercase tracking-widest text-sm mt-8 md:mt-0 flex items-center gap-4 group">
            View All Projects
            <div className="w-12 h-[1px] bg-charcoal group-hover:bg-accent-gold transition-colors" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Column 1 */}
          <motion.div style={{ y: y1 }} className="md:col-span-7 flex flex-col gap-8">
            <EventCard event={events[0]} height="h-[60vh]" />
            <EventCard event={events[3]} height="h-[40vh]" />
          </motion.div>

          {/* Column 2 */}
          <motion.div style={{ y: y2 }} className="md:col-span-5 flex flex-col gap-8 md:mt-32">
            <EventCard event={events[1]} height="h-[40vh]" />
            <EventCard event={events[2]} height="h-[50vh]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function EventCard({ event, height }) {
  return (
    <motion.div 
      className={`group relative w-full ${height} overflow-hidden cursor-pointer rounded-xl`}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
        style={{ backgroundImage: `url(${event.image})` }}
      />
      <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
        <p className="text-accent-gold tracking-widest text-xs uppercase mb-2">
          {event.location}
        </p>
        <h3 className="text-2xl md:text-3xl font-display font-light text-white">
          {event.title}
        </h3>
      </div>
    </motion.div>
  );
}
