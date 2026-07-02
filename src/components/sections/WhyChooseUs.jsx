import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiStar, FiGlobe, FiAward, FiUsers } from 'react-icons/fi';
import gsap from 'gsap';

const stats = [
  { id: 1, icon: FiStar, count: 500, suffix: '+', label: 'Luxury Events' },
  { id: 2, icon: FiGlobe, count: 25, suffix: '', label: 'Countries' },
  { id: 3, icon: FiAward, count: 50, suffix: '+', label: 'Industry Awards' },
  { id: 4, icon: FiUsers, count: 100, suffix: 'k+', label: 'Happy Guests' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-32 px-6 md:px-12 bg-primary relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-light text-text-light mb-6">
            THE AURA STANDARD
          </h2>
          <p className="text-text-muted font-light max-w-2xl mx-auto">
            Our numbers reflect our relentless pursuit of perfection and global excellence in event design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, index }) {
  const countRef = useRef(null);
  const isInView = useInView(countRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      gsap.to(countRef.current, {
        innerHTML: stat.count,
        duration: 2.5,
        snap: { innerHTML: 1 },
        ease: 'power3.out',
      });
    }
  }, [isInView, stat.count]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="glass-panel p-8 rounded-xl flex flex-col items-center justify-center text-center group hover:border-accent-gold transition-colors duration-500"
    >
      <div className="w-16 h-16 rounded-full bg-secondary border border-charcoal flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent-gold/10 transition-all duration-500">
        <stat.icon className="w-6 h-6 text-accent-gold" />
      </div>
      <div className="flex items-baseline mb-2">
        <span ref={countRef} className="text-5xl font-display font-light text-text-light">
          0
        </span>
        <span className="text-3xl font-display font-light text-accent-gold">{stat.suffix}</span>
      </div>
      <p className="text-text-muted font-light uppercase tracking-widest text-xs">
        {stat.label}
      </p>
    </motion.div>
  );
}
