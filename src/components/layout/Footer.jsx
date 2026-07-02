import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiInstagram, FiTwitter, FiLinkedin, FiFacebook } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-secondary pt-24 pb-12 px-6 md:px-12 border-t border-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="text-4xl font-display font-light tracking-widest text-text-light block mb-6">
            AURA
          </Link>
          <p className="text-text-muted max-w-sm mb-8 font-light leading-relaxed">
            Crafting unforgettable luxury experiences. We transform your vision into cinematic reality with impeccable design and seamless execution.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-charcoal flex items-center justify-center hover:border-accent-gold hover:text-accent-gold transition-colors text-text-muted">
              <FiInstagram />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-charcoal flex items-center justify-center hover:border-accent-gold hover:text-accent-gold transition-colors text-text-muted">
              <FiTwitter />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-charcoal flex items-center justify-center hover:border-accent-gold hover:text-accent-gold transition-colors text-text-muted">
              <FiLinkedin />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-charcoal flex items-center justify-center hover:border-accent-gold hover:text-accent-gold transition-colors text-text-muted">
              <FiFacebook />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-display text-text-light mb-6 tracking-wide">Quick Links</h4>
          <ul className="flex flex-col gap-4 text-text-muted font-light">
            <li><a href="#about" className="hover:text-accent-gold transition-colors">About Us</a></li>
            <li><a href="#services" className="hover:text-accent-gold transition-colors">Our Services</a></li>
            <li><a href="#events" className="hover:text-accent-gold transition-colors">Featured Events</a></li>
            <li><a href="#contact" className="hover:text-accent-gold transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-display text-text-light mb-6 tracking-wide">Newsletter</h4>
          <p className="text-sm text-text-muted font-light mb-4">Subscribe for luxury event inspiration.</p>
          <form className="flex">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-primary border border-charcoal px-4 py-2 w-full focus:outline-none focus:border-accent-gold text-text-light font-light text-sm"
            />
            <button type="submit" className="bg-accent-gold text-primary px-4 py-2 font-medium hover:bg-white transition-colors">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-charcoal flex flex-col md:flex-row justify-between items-center text-sm text-text-muted font-light gap-4 relative z-10">
        <p>&copy; {new Date().getFullYear()} Aura Luxury Events. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-accent-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-accent-gold transition-colors">Terms of Service</a>
        </div>
      </div>

      {/* Decorative large text */}
      <div className="absolute bottom-[-10%] left-1/2 transform -translate-x-1/2 text-[15vw] font-display font-bold text-white/[0.02] whitespace-nowrap pointer-events-none select-none z-0">
        EXPERIENCE
      </div>
    </footer>
  );
}
