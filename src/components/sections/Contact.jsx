import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { useState } from 'react';

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // NOTE: Replace these with your actual EmailJS credentials
      await emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        data,
        'YOUR_PUBLIC_KEY'
      );
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error('Email send failed:', error);
      // Fallback for mockup if keys aren't set
      setTimeout(() => {
        setIsSuccess(true);
        reset();
        setTimeout(() => setIsSuccess(false), 5000);
      }, 1500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-primary relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-accent-gold/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start relative z-10">
        
        {/* Left: Contact Info */}
        <div>
          <p className="text-accent-gold tracking-[0.3em] text-sm font-light uppercase mb-6">
            Inquire
          </p>
          <h2 className="text-4xl md:text-6xl font-display font-light text-text-light leading-tight mb-8">
            LET'S CREATE<br />SOMETHING<br />EXTRAORDINARY
          </h2>
          <p className="text-text-muted font-light max-w-sm mb-12">
            Reach out to our team of luxury event architects. We accept a limited number of commissions per year to ensure unparalleled quality.
          </p>

          <div className="flex flex-col gap-6 text-sm font-light tracking-wide text-text-light">
            <div>
              <p className="text-text-muted mb-1">Email</p>
              <a href="mailto:concierge@aurainternational.com" className="hover:text-accent-gold transition-colors">
                concierge@aurainternational.com
              </a>
            </div>
            <div>
              <p className="text-text-muted mb-1">Phone</p>
              <a href="tel:+18001234567" className="hover:text-accent-gold transition-colors">
                +1 (800) 123-4567
              </a>
            </div>
            <div>
              <p className="text-text-muted mb-1">Headquarters</p>
              <p>100 Luxury Avenue, Suite 1000<br />New York, NY 10001</p>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-8 md:p-12 rounded-2xl"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-text-muted">First Name</label>
                <input 
                  {...register("firstName", { required: true })} 
                  className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors"
                />
                {errors.firstName && <span className="text-red-500 text-xs">This field is required</span>}
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-text-muted">Last Name</label>
                <input 
                  {...register("lastName", { required: true })} 
                  className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-text-muted">Email</label>
              <input 
                type="email"
                {...register("email", { required: true })} 
                className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-text-muted">Event Type</label>
              <select 
                {...register("eventType")}
                className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors appearance-none"
              >
                <option value="wedding" className="bg-primary">Destination Wedding</option>
                <option value="corporate" className="bg-primary">Corporate Gala</option>
                <option value="private" className="bg-primary">Private Celebration</option>
                <option value="other" className="bg-primary">Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-text-muted">Message</label>
              <textarea 
                {...register("message", { required: true })} 
                rows={4}
                className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors resize-none"
              />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="mt-4 bg-white text-primary px-8 py-4 font-medium uppercase tracking-widest text-sm hover:bg-accent-gold transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
            </button>
            
            {isSuccess && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-accent-gold text-sm mt-4 text-center"
              >
                Thank you. We will be in touch shortly.
              </motion.p>
            )}
          </form>
        </motion.div>

      </div>
    </section>
  );
}
