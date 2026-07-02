import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Services from '../components/sections/Services';
import PageTransition from '../components/layout/PageTransition';

const detailedServices = [
  {
    id: 'weddings',
    title: 'Luxury Weddings',
    description: 'We believe your wedding should be an immersive experience that reflects your unique love story. From intimate destination elopements to grand royal celebrations, our team handles every aspect of design, planning, and execution with uncompromising precision.',
    features: ['Venue Scouting & Selection', 'Bespoke Floral Design', 'World-Class Catering', 'Exclusive Entertainment'],
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: 'corporate',
    title: 'Corporate Galas',
    description: 'Elevate your brand with high-impact corporate events. We design environments that foster connection and inspire awe, transforming standard galas, product launches, and retreats into unforgettable brand experiences.',
    features: ['Brand Immersive Environments', 'VIP Guest Management', 'State-of-the-art AV', 'Curated Gifting'],
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: 'private',
    title: 'Private Celebrations',
    description: 'For milestone birthdays, anniversaries, and exclusive private parties, we create intimate yet spectacular gatherings. Our focus is on surprise, delight, and creating moments that your guests will talk about for years.',
    features: ['Secret Location Sourcing', 'Custom Mixology', 'Celebrity Talent Booking', 'Immersive Themes'],
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop'
  }
];

function StickyService({ service, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className="min-h-screen flex items-center justify-center py-20 px-6 sticky top-0 bg-primary">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          className="order-2 lg:order-1 relative z-10"
          style={{ opacity }}
        >
          <span className="text-accent-gold text-lg font-display tracking-widest uppercase mb-4 block">0{index + 1}</span>
          <h2 className="text-5xl md:text-7xl font-display font-light text-text-light mb-8">{service.title}</h2>
          <p className="text-xl text-text-muted font-light leading-relaxed mb-12 max-w-xl">
            {service.description}
          </p>
          <ul className="space-y-4">
            {service.features.map(feature => (
              <li key={feature} className="flex items-center gap-4 text-text-light">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-gold" />
                <span className="font-light tracking-wide">{feature}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div 
          className="order-1 lg:order-2 h-[50vh] lg:h-[80vh] w-full rounded-2xl overflow-hidden glass-panel p-4"
        >
          <motion.div 
            className="w-full h-[120%] bg-cover bg-center grayscale opacity-80"
            style={{ 
              backgroundImage: `url(${service.image})`,
              y
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <PageTransition>
      <div className="bg-primary min-h-screen pt-32 pb-0">
        <div className="text-center px-6 mb-20">
          <h1 className="text-5xl md:text-7xl font-display font-light text-text-light mb-6">Capabilities</h1>
          <p className="text-accent-gold tracking-widest uppercase text-sm">Beyond the ordinary</p>
        </div>
        
        <div className="relative">
          {detailedServices.map((service, index) => (
            <StickyService key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
